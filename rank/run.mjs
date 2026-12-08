#!/usr/bin/env node
// rank/run.mjs — discover free models, probe them, rank by speed/stability/capability,
// and emit a NEW version under rank/versions/vNNN/. The root config.json is read-only.
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import crypto from "node:crypto";
import dns from "node:dns";

// Some free gateways resolve to IPv6 first and the connect hangs until undici's 10s cap.
dns.setDefaultResultOrder("ipv4first");
import { SUITES as T2_SUITES } from "../probes/hard.mjs";
import { loadEnv, loadChains, resolveKey } from "./lib/env.mjs";
import { discover } from "./lib/discover.mjs";
import { t0Probe, t1Probe, t2Textual } from "./lib/probe.mjs";
import { rankEntries, classifyBlock, W } from "./lib/score.mjs";
import { emitVersion } from "./lib/emit.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const REG = JSON.parse(readFileSync(join(HERE, "providers.json"), "utf8"));

const argv = process.argv.slice(2);
const flag = (name) => {
  const hit = argv.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return null;
  const eq = hit.indexOf("=");
  return eq === -1 ? true : hit.slice(eq + 1);
};
const tierFlag = String(flag("tier") || "t0,t1");
const tiers = new Set(tierFlag === "all" ? ["t0", "t1", "t2"] : tierFlag.split(",").map((s) => s.trim()));
const onlyProviders = String(flag("provider") || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const onlyModels = String(flag("models") || "")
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
const chain = loadChains(ROOT, configPaths);
const sha = (p) => (existsSync(p) ? crypto.createHash("sha256").update(readFileSync(p)).digest("hex") : null);
const CONFIG_PATH = join(ROOT, "config.json");
const configHashBefore = sha(CONFIG_PATH);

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

const providers = REG.providers.filter((p) => !onlyProviders.length || onlyProviders.includes(p.id));
const t2Only = Boolean(flag("t2-only"));
const emitOnly = Boolean(flag("emit-only"));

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

console.log(`▶ run ${runId} · tiers=${[...tiers].join(",")} · ${providers.length} providers`);
console.log(`  config.json sha256 = ${configHashBefore ? configHashBefore.slice(0, 12) : "missing"}`);

// --t2-only: reuse the latest run's T0/T1 results and add the hard tier.
// --emit-only: re-emit the latest run's results without touching the network.
if (t2Only || emitOnly) {
  if (emitOnly) tiers.delete("t2");
  const runsDir = join(HERE, "runs");
  const latestRun =
    flag("reuse") ||
    (existsSync(runsDir) ? readdirSync(runsDir) : [])
      .filter((d) => d !== runId && existsSync(join(runsDir, d, "run.json")))
      .sort()
      .reverse()[0];
  if (!latestRun) {
    console.error(
      "--t2-only/--emit-only need an earlier run, but rank/runs/ has none.\n" +
        "Run a normal pass first:  node rank/run.mjs --tier=t0,t1 --emit",
    );
    process.exit(1);
  }
  const prev = JSON.parse(readFileSync(join(HERE, "runs", latestRun, "run.json"), "utf8"));
  for (const e of prev.entries) entries.push(e);
  for (const d of prev.discovered || []) discovered.push(d);
  for (const e of prev.entries) if (e.keySource && e.status === "ok") keys[e.provider] = resolveKey(providers.find((p) => p.id === e.provider) || {}, { env, chain }).key;
  console.log(`  reused run ${latestRun}: ${entries.length} entries`);
  if (t2Only) tiers.add("t2");
}

// ---- 1) discovery + T0/T1 -------------------------------------------------
for (const provider of t2Only || emitOnly ? [] : providers) {
  const { key, source } = resolveKey(provider, { env, chain });
  keys[provider.id] = key;

  if (provider.transport !== "kilo-cli" && !key) {
    discovered.push({ provider: provider.id, keySource: null, models: [], source: "none", error: "کلید تنظیم نشده" });
    entries.push({
      provider: provider.id,
      model: "(none)",
      transport: provider.transport,
      status: "blocked",
      blockedReason: "کلید تنظیم نشده (در .env یا config.json نیست)",
      latencyMs: null,
    });
    console.log(`  ✗ ${provider.id}: no key`);
    continue;
  }

  const disc = await discover(provider, { apiKey: key });
  discovered.push({ provider: provider.id, keySource: source, ...disc });
  console.log(
    `  ${disc.models.length ? "▶" : "✗"} ${provider.id}: ${disc.models.length} free model(s) · source=${disc.source}` +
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

if (discoverOnly) {
  console.log(`\ndiscovery only → ${join(runDir, "discovered.json")}`);
  process.exit(0);
}

// ---- 2) T2 for the strongest verified models ------------------------------
if (tiers.has("t2")) {
  const limit = Number(flag("t2-limit") ?? defaults.t2Limit);
  const cands = entries
    .filter((e) => e.status === "ok" && (e.t1?.total ?? 0) >= Number(flag("t2-gate") ?? 0.3) && !e.specialized)
    .sort((a, b) => (b.t1?.total ?? 0) - (a.t1?.total ?? 0))
    .slice(0, limit);

  for (const e of cands) {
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
    e.t2 = { probes: recs, total: avg(recs.filter((r) => !r.skipped).map((r) => r.score)) };
  }
}

// ---- 3) rank + write ------------------------------------------------------
rankEntries(entries);
entries.sort((a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9));
const configHashAfter = sha(CONFIG_PATH);

const summary = {
  runId,
  at: new Date().toISOString(),
  probeVersion: "hard@3",
  tiers: [...tiers],
  weights: W,
  configHashBefore,
  configHashAfter,
  configUnchanged: configHashBefore === configHashAfter && configHashBefore !== null,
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
    meta: {
      probeVersion: "hard@3",
      weights: W,
      configHashBefore,
      configHashAfter,
      agents: agentStatus,
    },
    inline,
    secrets: keys,
  });
  console.log(`\nversion ${out.version} → ${out.dir}`);
  console.log(`config.json unchanged: ${configHashBefore === configHashAfter ? "yes ✅" : "NO ⚠️"}`);
}
