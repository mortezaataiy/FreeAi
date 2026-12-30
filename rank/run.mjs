#!/usr/bin/env node
// rank/run.mjs — discover free models, probe them, rank by speed/stability/capability,
// rewrite RESULT.md at the root and emit a NEW version under rank/versions/vNNN/.
// Two modes: --mode=quick (speed/availability, capability from rank/capability.json)
// and --mode=deep (hard probes measured here). No config file is ever written.
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import dns from "node:dns";

// Some free gateways resolve to IPv6 first and the connect hangs until undici's 10s cap.
dns.setDefaultResultOrder("ipv4first");
import { SUITES as T2_SUITES } from "../probes/hard.mjs";
import { loadEnv, loadChains, resolveKey, envValue } from "./lib/env.mjs";
import { loadCapability, priorContext } from "./lib/capability.mjs";
import { discover } from "./lib/discover.mjs";
import { loadRadarSources, scanRadarSources } from "./lib/radar.mjs";
import { t0Probe, t1Probe, t2Textual, contextProbe } from "./lib/probe.mjs";
import { rankEntries, classifyBlock, W } from "./lib/score.mjs";
import { emitVersion } from "./lib/emit.mjs";
import { writeRootResult } from "./lib/result.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const REG = JSON.parse(readFileSync(join(HERE, "providers.json"), "utf8"));

const argv = process.argv.slice(2);
const flag = (name) => {
  const hit = argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return null;
  const eq = hit.indexOf("=");
  if (eq !== -1) return hit.slice(eq + 1);
  // `--flag value` is accepted too, as long as the next word is not another flag.
  const next = argv[argv.indexOf(hit) + 1];
  return next && !next.startsWith("--") ? next : true;
};
const modeFlag = String(flag("mode") || "").toLowerCase();
if (modeFlag && modeFlag !== "quick" && modeFlag !== "deep") {
  console.error(`--mode فقط «quick» یا «deep» است (دریافت: ${modeFlag})`);
  process.exit(2);
}
const tierFlag = String(flag("tier") || (modeFlag === "deep" ? "all" : "t0,t1"));
const tiers = new Set(tierFlag === "all" ? ["t0", "t1", "t2"] : tierFlag.split(",").map((s) => s.trim()));
// deep = the hard tier really runs here, so capability is measured instead of borrowed.
// Resolved below, after we know whether this is a reuse-only pass.
let MODE = "quick";
const onlyProviders = String(flag("provider") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const onlyModels = String(flag("models") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const skipProviders = String(flag("skip-providers") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const wantEmit = Boolean(flag("emit"));
const inline = Boolean(flag("inline"));
const discoverOnly = Boolean(flag("discover"));
const configPaths = String(flag("config") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const env = loadEnv(ROOT);
// Providers that need an account id in the URL can use ${ENV:NAME} in baseUrl.
const fillEnv = (value) =>
  String(value || "").replace(/\$\{ENV:([A-Za-z0-9_]+)\}/g, (_, name) => envValue(env, name));
for (const p of REG.providers) if (typeof p.baseUrl === "string") p.baseUrl = fillEnv(p.baseUrl);
const chain = loadChains(ROOT, configPaths);
const sha = (p) => (existsSync(p) ? crypto.createHash("sha256").update(readFileSync(p)).digest("hex") : null);
const CONFIG_PATH = join(ROOT, "config.json");
const configPresent = existsSync(CONFIG_PATH);
const configHashBefore = sha(CONFIG_PATH);
const capability = loadCapability(ROOT);
if (capability.error) console.error(`  rank/capability.json خوانده نشد (قدرت از تحقیقات قبلی در دسترس نیست): ${capability.error}`);

// One run at a time: concurrent runs would race on state/latest.json.
const LOCK = join(HERE, "state", "lock");
if (existsSync(LOCK)) {
  const pid = readFileSync(LOCK, "utf8").trim();
  console.error(`another run is active (lock pid=${pid}). Remove rank/state/lock if that process is gone.`);
  process.exit(2);
}
mkdirSync(join(HERE, "state"), { recursive: true });
writeFileSync(LOCK, String(process.pid), "utf8");
const releaseLock = () => {
  try {
    if (existsSync(LOCK) && readFileSync(LOCK, "utf8").trim() === String(process.pid)) unlinkSync(LOCK);
  } catch {}
};
process.on("exit", releaseLock);

const runId = new Date().toISOString().replace(/\.\d+Z$/, "Z").replace(/[:]/g, "-");
const runDir = join(HERE, "runs", runId);
mkdirSync(join(runDir, "probes"), { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

const providers = REG.providers.filter(
  (p) => (!onlyProviders.length || onlyProviders.includes(p.id)) && !skipProviders.includes(p.id),
);
const t2Only = Boolean(flag("t2-only"));
const emitOnly = Boolean(flag("emit-only"));

// Radar baseline: remember what the previous version already knew so newly
// appearing free models can be highlighted and tested first.
const versionsDir = join(HERE, "versions");
const prevVersionName = existsSync(versionsDir)
  ? readdirSync(versionsDir)
      .filter((d) => /^v(\d{3,})$/.test(d))
      .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
      .pop() || null
  : null;
let previousRadar = null;
const knownByProvider = new Map();
for (const p of REG.providers) knownByProvider.set(p.id, new Set(p.seedModels || []));
if (prevVersionName) {
  try {
    const prevDir = join(versionsDir, prevVersionName);
    const prevModels = existsSync(join(prevDir, "models.json"))
      ? JSON.parse(readFileSync(join(prevDir, "models.json"), "utf8"))
      : null;
    for (const e of prevModels?.entries || []) {
      if (!knownByProvider.has(e.provider)) knownByProvider.set(e.provider, new Set());
      knownByProvider.get(e.provider).add(e.model);
    }
    if (existsSync(join(prevDir, "radar.json"))) {
      previousRadar = JSON.parse(readFileSync(join(prevDir, "radar.json"), "utf8"));
      for (const pr of previousRadar?.providers || []) {
        if (!knownByProvider.has(pr.provider)) knownByProvider.set(pr.provider, new Set());
        for (const id of pr.freeIds || []) knownByProvider.get(pr.provider).add(id);
      }
    }
  } catch {}
}
let radar = null;
const providerRadar = [];
let externalRadar = [];

// Global overrides used by quick availability runs.
const maxModelsOverride = Number(flag("max-models") || 0);
if (maxModelsOverride) for (const p of REG.providers) p.maxModels = maxModelsOverride;
const t0AttemptsOverride = Number(flag("t0-attempts") || 0);
if (t0AttemptsOverride) for (const p of REG.providers) p.t0Attempts = t0AttemptsOverride;
const defaults = REG.defaults;
const t2Ids = REG.t2Probes;

const discovered = [];
const entries = [];
const keys = {};

function tokenRef(source) {
  if (!source) return "";
  if (source.includes(":")) return `\${CONFIG:${source.split(":")[1]}}`;
  return `\${ENV:${source}}`;
}

console.log(`▶ run ${runId} · ${providers.length} providers`);

// --t2-only: reuse the latest run's T0/T1 results and add the hard tier.
// --emit-only: re-emit the latest run's results without touching the network.
let reusedRun = null;
if (t2Only || emitOnly) {
  const runsDir = join(HERE, "runs");
  const reuseFlag = flag("reuse");
  const latestRun =
    (typeof reuseFlag === "string" && reuseFlag.trim() ? reuseFlag.trim() : null) ||
    (existsSync(runsDir) ? readdirSync(runsDir) : [])
      .filter((d) => d !== runId && existsSync(join(runsDir, d, "run.json")))
      .sort()
      .reverse()[0];
  if (!latestRun) {
    console.error(
      "--t2-only/--emit-only need an earlier run, but rank/runs/ has none.\n" +
        "Run a normal pass first:  node rank/run.mjs --mode=quick --emit",
    );
    process.exit(1);
  }
  const prev = JSON.parse(readFileSync(join(HERE, "runs", latestRun, "run.json"), "utf8"));
  for (const e of prev.entries) entries.push(e);
  for (const d of prev.discovered || []) discovered.push(d);
  for (const e of prev.entries) if (e.keySource && e.status === "ok") keys[e.provider] = resolveKey(providers.find((p) => p.id === e.provider) || {}, { env, chain }).key;
  reusedRun = latestRun;
  radar = previousRadar ? { ...previousRadar, carriedFrom: prevVersionName } : null;
  console.log(`  reused run ${latestRun}: ${entries.length} entries`);
  if (t2Only) tiers.add("t2");
  // emit-only measures nothing, so deep only if the reused run really has T2 data.
  if (emitOnly) MODE = entries.some((e) => Number.isFinite(e.t2?.total)) ? "deep" : "quick";
}
if (!emitOnly) MODE = tiers.has("t2") ? "deep" : "quick";

// ---- 0) external radar: public free-model catalogues ----------------------
if (!t2Only && !emitOnly) {
  const sources = loadRadarSources(ROOT);
  if (sources.length) {
    externalRadar = await scanRadarSources(sources, { env, previous: previousRadar });
    for (const s of externalRadar) {
      console.log(
        `  radar ${s.id}: ${s.freeCount} free / ${s.listed} listed` +
          (s.error ? ` · ${s.error.slice(0, 80)}` : "") +
          (s.newIds?.length ? ` · NEW: ${s.newIds.slice(0, 5).join(", ")}` : ""),
      );
    }
  }
}
console.log(`  radar previous version: ${prevVersionName || "none"}`);

console.log(`  mode=${MODE} · tiers=${[...tiers].join(",")}`);
console.log(
  `  capability = ${
    MODE === "deep"
      ? "T2 در همین اجرا اندازه‌گیری می‌شود"
      : `rank/capability.json · ${Object.keys(capability.models).length} مدل · ${capability.measuredAt || "—"}`
  }`,
);
console.log(
  configPresent
    ? `  config.json sha256 = ${configHashBefore.slice(0, 12)} (فقط خوانده می‌شود)`
    : "  config.json وجود ندارد — کلیدها فقط از .env و RANK_CONFIGS خوانده می‌شوند",
);

// ---- 1) discovery + T0/T1 -------------------------------------------------
for (const provider of t2Only || emitOnly ? [] : providers) {
  const { key, source } = resolveKey(provider, { env, chain });
  keys[provider.id] = key;

  // keyless gateways (kilo http, pollinations, local omniroute) need no token at all.
  const missingEnv = [];
  if (!provider.keyless && provider.transport !== "kilo-cli" && !key) missingEnv.push(provider.keyEnv || "API_KEY");
  for (const extra of provider.extraEnv || []) {
    const name = typeof extra === "string" ? extra : extra?.name;
    if (name && !envValue(env, name)) missingEnv.push(name);
  }
  if (missingEnv.length) {
    const reason =
      missingEnv.length === 1 && missingEnv[0] === provider.keyEnv
        ? "کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)"
        : `متغیر تنظیم نشده: ${missingEnv.join(", ")}`;
    discovered.push({ provider: provider.id, keySource: null, models: [], source: "none", error: "کلید تنظیم نشده" });
    providerRadar.push({
      provider: provider.id,
      keySource: null,
      source: "none",
      status: null,
      listed: 0,
      freeCount: 0,
      freeIds: [],
      newIds: [],
      tested: [],
      error: "کلید تنظیم نشده",
    });
    entries.push({
      provider: provider.id,
      model: "(none)",
      transport: provider.transport,
      status: "blocked",
      blockedReason: reason,
      latencyMs: null,
    });
    console.log(`  ✗ ${provider.id}: ${missingEnv.join(",")}`);
    continue;
  }

  const disc = await discover(provider, { apiKey: key, known: knownByProvider.get(provider.id) || null });
  discovered.push({ provider: provider.id, keySource: source, ...disc });
  providerRadar.push({
    provider: provider.id,
    keySource: source,
    source: disc.source,
    status: disc.status,
    listed: disc.listed,
    freeCount: disc.freeIds?.length ?? 0,
    freeIds: disc.freeIds || [],
    newIds: disc.newIds || [],
    tested: disc.models,
    error: disc.error || null,
  });
  console.log(
    `  ${disc.models.length ? "▶" : "✗"} ${provider.id}: ${disc.models.length} free model(s) · source=${disc.source}` +
      (disc.freeIds?.length ? ` · ${disc.freeIds.length} in catalogue` : "") +
      (disc.newIds?.length ? ` · NEW: ${disc.newIds.slice(0, 5).join(", ")}` : "") +
      (disc.status ? ` · /models ${disc.status}` : "") +
      (disc.error ? ` · ${disc.error.slice(0, 80)}` : ""),
  );

  for (const model of disc.models) {
    if (onlyModels.length && !onlyModels.includes(model) && !onlyModels.includes(`${provider.id}/${model}`)) continue;
    if (discoverOnly) continue;
    const e = {
      provider: provider.id,
      model,
      transport: provider.transport,
      baseUrl: provider.baseUrl,
      cliPath: provider.cliPath,
      keySource: source,
      tokenRef: tokenRef(source),
      specialized: (provider.requireTools || []).includes(model),
      contextDeclared: disc.specs?.[model]?.contextWindow ?? null,
      maxOutputDeclared: disc.specs?.[model]?.maxOutputTokens ?? null,
      specSource: disc.specs?.[model]?.source ?? null,
      context: priorContext(capability.context, { provider: provider.id, model }) || null,
      status: "pending",
    };
    const ctx = {
      apiKey: key,
      attempts: provider.t0Attempts ?? defaults.t0Attempts,
      timeoutMs: provider.timeoutMs ?? defaults.timeoutMs,
      minIntervalMs: provider.minIntervalMs ?? defaults.minIntervalMs,
    };
    e.t0 = await t0Probe(provider, model, ctx);
    if (e.t0.passes === 0) {
      e.status = "blocked";
      e.blockedReason = classifyBlock(e);
      e.error = e.t0.attemptsList.map((a) => a.error).filter(Boolean).slice(0, 2).join(" | ");
    } else {
      e.status = "ok";
      if (tiers.has("t1") && !discoverOnly) {
        e.t1 = await t1Probe(provider, model, ctx);
        if (e.t1.total <= 0) e.error = e.t1.probes.map((p) => p.detail).filter(Boolean).slice(0, 1).join("");
      }
    }
    e.latencyMs = e.t0.latencyMs;
    entries.push(e);
    writeFileSync(join(runDir, "probes", `${provider.id}__${model.replace(/[^\w.-]+/g, "-")}.json`), JSON.stringify(e, null, 2), "utf8");
    const mark = e.status === "ok" ? (e.t1 ? `${Math.round(e.t1.total * 100)}% T1` : "T0 ok") : `blocked (${e.blockedReason})`;
    console.log(`     ${e.t0.passes}/${e.t0.attempts} T0 · ${e.latencyMs}ms · ${mark} · ${provider.id}/${model}`);
  }
}

writeFileSync(join(runDir, "discovered.json"), JSON.stringify({ runId, at: new Date().toISOString(), discovered }, null, 2), "utf8");

if (!t2Only && !emitOnly) {
  radar = {
    generatedAt: new Date().toISOString(),
    previousVersion: prevVersionName,
    providers: providerRadar,
    sources: externalRadar,
    newModels: [
      ...providerRadar.flatMap((p) =>
        (p.newIds || []).map((id) => ({
          origin: "provider",
          provider: p.provider,
          id,
          tested: (p.tested || []).includes(id),
          keyEnv: null,
        })),
      ),
      ...externalRadar.flatMap((s) =>
        (s.newIds || []).map((id) => ({
          origin: "catalog",
          sourceId: s.id,
          sourceLabel: s.label,
          id,
          keyEnv: s.keyEnv || null,
          hasKey: s.hasKey,
        })),
      ),
    ],
  };
  if (radar.newModels.length) {
    console.log(`  radar new free models: ${radar.newModels.length}${radar.newModels.slice(0, 6).map((n) => `\n     ★ ${n.provider || n.sourceId}/${n.id}`).join("")}`);
  } else {
    console.log("  radar new free models: 0");
  }
}

if (discoverOnly) {
  console.log(`\ndiscovery only → ${join(runDir, "discovered.json")}`);
  process.exit(0);
}

// ---- 2) T2 for the strongest verified models ------------------------------
if (tiers.has("t2")) {
  const limitFlag = flag("t2-limit");
  const limit = Number(limitFlag ?? defaults.t2Limit);
  const all = limitFlag === "all" || limitFlag === true || limit === 0 || !Number.isFinite(limit);
  const wantModel = (e) =>
    !onlyModels.length || onlyModels.includes(e.model) || onlyModels.includes(`${e.provider}/${e.model}`);
  const cands = entries
    .filter((e) => e.status === "ok" && (e.t1?.total ?? 0) >= Number(flag("t2-gate") ?? 0.3) && !e.specialized && wantModel(e))
    .sort((a, b) => (b.t1?.total ?? 0) - (a.t1?.total ?? 0));
  const picked = all ? cands : cands.slice(0, limit);

  for (const e of picked) {
    const provider = providers.find((p) => p.id === e.provider);
    const ctx = {
      apiKey: keys[e.provider],
      timeoutMs: 180000,
      minIntervalMs: provider.minIntervalMs ?? defaults.minIntervalMs,
    };
    const suites = T2_SUITES.filter((s) => t2Ids.includes(s.id));
    console.log(`▶ T2 ${e.provider}/${e.model}`);
    // Same grading everywhere; single attempts with a hard per-probe cap (T2_TIMEOUT_MS).
    const recs = await t2Textual(provider, e.model, ctx, suites);
    for (const r of recs) console.log(`   ${r.probe}: ${Math.round(r.score * 100)}% ${String(r.detail).slice(0, 70)}`);
    // Capability is measured only on probes the model actually answered; HTTP/network
    // failures (429/503/timeout) are already penalized in stability, not double-counted here.
    const answered = recs.filter((r) => !r.skipped && r.ok);
    e.t2 = {
      probes: recs,
      answered: answered.length,
      requested: recs.filter((r) => !r.skipped).length,
      total: answered.length ? avg(answered.map((r) => r.score)) : null,
    };
  }

  // Context-limit verification for every healthy model (not limited to T2 picks).
  if (!emitOnly) {
    const ctxMax = Number(flag("context-max") || 0) || undefined;
    const ctxCands = entries.filter((e) => e.status === "ok" && !e.specialized && (e.t1?.total ?? 1) > 0 && wantModel(e));
    for (const e of ctxCands) {
      const provider = providers.find((p) => p.id === e.provider);
      const res = await contextProbe(
        provider,
        e.model,
        {
          apiKey: keys[e.provider],
          contextMaxTokens: ctxMax,
          minIntervalMs: provider.minIntervalMs ?? defaults.minIntervalMs,
        },
        { contextWindow: e.contextDeclared, maxOutputTokens: e.maxOutputDeclared, source: e.specSource },
      );
      e.context = res;
      console.log(`   context ${e.provider}/${e.model}: ${res.passed ? "PASS" : "FAIL"} · ${res.detail}`);
    }
  }
}

// ---- 3) rank + write ------------------------------------------------------
for (const e of entries) {
  if (!e.t0 && !e.t1 && !e.t2) {
    if (e.rateLimit === undefined) e.rateLimit = null;
    continue;
  }
  const t0rl = e.t0?.rateLimit || {};
  const statuses = [
    ...new Set([
      ...(t0rl.statuses || []),
      ...(e.t1?.probes || []).map((p) => p.status).filter(Boolean),
      ...(e.t2?.probes || []).map((p) => p.status).filter(Boolean),
    ]),
  ];
  e.rateLimit = {
    headers: t0rl.headers || {},
    statuses,
    throttled: statuses.filter((s) => s === 429).length,
    retryAfter: t0rl.retryAfter ?? null,
  };
}
rankEntries(entries, { priorModels: capability.models, measuredModels: capability.measured });
entries.sort((a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9));
const configHashAfter = configPresent ? sha(CONFIG_PATH) : null;

const meta = {
  probeVersion: "hard@3",
  mode: MODE,
  sourceRunId: reusedRun,
  weights: W,
  configHashBefore,
  configHashAfter,
  configPresent,
  configUnchanged: configPresent && configHashBefore === configHashAfter,
  capability: { measuredAt: capability.measuredAt, probeVersion: capability.probeVersion, models: capability.models },
  radar: radar || null,
};

const summary = {
  runId,
  at: new Date().toISOString(),
  ...meta,
  tiers: [...tiers],
  entries,
  discovered,
};
writeFileSync(join(runDir, "run.json"), JSON.stringify(summary, null, 2), "utf8");

console.log(`\n${"#".padEnd(3)} ${"score".padEnd(6)} ${"stab".padEnd(6)} ${"ms".padEnd(7)} model`);
for (const e of entries) {
  if (e.status !== "ok") continue;
  console.log(
    `${String(e.rank ?? "-").padEnd(3)} ${String(e.rankScore).padEnd(6)} ${String(Math.round(e.stability * 100) + "%").padEnd(6)} ${String(e.latencyMs ?? "-").padEnd(7)} ${e.provider}/${e.model}`,
  );
}
for (const e of entries.filter((x) => x.status !== "ok")) console.log(`  ✗ ${e.provider}/${e.model} — ${e.blockedReason}`);

// Root summary: always rewritten, so `RESULT.md` is the current answer.
const rootResultPath = writeRootResult({ root: ROOT, mode: MODE, runId, at: summary.at, entries, meta });
console.log(`\nRESULT.md → ${rootResultPath} (بازنویسی شد)`);

// ---- 4) agent binaries on this machine -----------------------------------
function probeAgents() {
  const catalog = JSON.parse(readFileSync(join(HERE, "agents.json"), "utf8"));
  const out = {};
  for (const a of catalog.agents) {
    if (a.excluded || !a.binary) {
      out[a.id] = { available: null, version: null };
      continue;
    }
    const r = spawnSync(a.binary, ["--version"], { encoding: "utf8", timeout: 8000, windowsHide: true, shell: true });
    const text = ((r.stdout || "") + (r.stderr || "")).trim();
    out[a.id] = { available: r.status === 0, version: text.split(/\r?\n/)[0].slice(0, 60) || null };
  }
  return out;
}
const agentStatus = probeAgents();
for (const [id, s] of Object.entries(agentStatus)) {
  if (s.available === null) continue;
  console.log(`${s.available ? "✓" : "✗"} agent ${id}: ${s.version || "not found"}`);
}

if (wantEmit) {
  const out = emitVersion({
    root: ROOT,
    runId,
    entries,
    meta: { ...meta, agents: agentStatus },
    inline,
    secrets: keys,
  });
  console.log(`\nversion ${out.version} → ${out.dir}`);
  console.log(
    configPresent
      ? `config.json unchanged: ${configHashBefore === configHashAfter ? "yes ✅" : "NO ⚠️"}`
      : "config.json: not present, nothing was written ✅",
  );
}
