#!/usr/bin/env node
// Exports a single file with everything the user needs to actually use the models:
// availability from the latest quick run + how to use each one + which agents exist.
//   node rank/export-available.mjs [--from=<runId>] [--out=rank/available.json]
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { loadEnv, loadChains, resolveKey } from "./lib/env.mjs";
import { buildRegistry } from "./lib/registry.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const arg = (n) => {
  const hit = process.argv.find((a) => a.startsWith(`--${n}=`));
  return hit ? hit.slice(n.length + 3) : null;
};

const runsDir = join(HERE, "runs");
const withRun = existsSync(runsDir)
  ? readdirSync(runsDir).filter((d) => existsSync(join(runsDir, d, "run.json")))
  : [];
const runId = arg("from") || withRun.sort().reverse()[0];
if (!runId) {
  console.error(
    "no finished run found in rank/runs/.\n" +
      "Run the bench first:  node rank/run.mjs --mode=quick --emit\n" +
      "or point at a specific run:  node rank/export-available.mjs --from=<runId>",
  );
  process.exit(1);
}
const run = JSON.parse(readFileSync(join(runsDir, runId, "run.json"), "utf8"));
const outPath = resolve(ROOT, arg("out") || "rank/available.json");

// Fresh agent availability (installs change between runs).
const catalog = JSON.parse(readFileSync(join(HERE, "agents.json"), "utf8"));
const agentStatus = {};
for (const a of catalog.agents) {
  if (a.excluded || !a.binary) {
    agentStatus[a.id] = { available: null, version: null };
    continue;
  }
  const r = spawnSync(a.binary, ["--version"], { encoding: "utf8", timeout: 8000, windowsHide: true, shell: true });
  const text = ((r.stdout || "") + (r.stderr || "")).trim();
  agentStatus[a.id] = { available: r.status === 0, version: text.split(/\r?\n/)[0].slice(0, 60) || null };
}

const registry = buildRegistry(run.entries, {
  probeVersion: run.probeVersion,
  runId,
  generatedAt: new Date().toISOString(),
  agents: agentStatus,
});

const models = registry.filter((x) => x.kind === "model");
const agents = registry.filter((x) => x.kind === "agent");

// Only offer agents that are actually installed on this machine.
const installed = (id) => agentStatus[id]?.available !== false;
for (const m of models) {
  const keep = [];
  const drop = [];
  for (const u of m.usableBy) (installed(u.agent) ? keep : drop).push(u);
  m.usableBy = keep;
  m.notUsableBy = [...m.notUsableBy, ...drop.map((u) => ({ agent: u.agent, reason: "روی این سیستم نصب نیست" }))];
}
const tier = (m) => (m.status !== "ok" ? "blocked" : (m.scores.t0 || "").startsWith("2/") && m.scores.rankScore >= 50 ? "stable" : "partial");

const compact = (m) => ({
  id: m.id,
  available: m.available,
  tier: tier(m),
  latencyMs: m.scores.latencyMs,
  t0: m.scores.t0,
  t1: m.scores.t1,
  rankScore: m.scores.rankScore,
  blocked: m.blocked,
  usage: {
    transport: m.transport,
    endpoint: m.access.baseUrl ? `${m.access.baseUrl}${m.access.endpoint || ""}` : null,
    apiKeyEnv: m.access.auth.envVar,
    usableBy: m.usableBy.map((u) => ({ agent: u.agent, runCommand: u.runCommand, how: u.how })),
    notUsableBy: m.notUsableBy,
  },
});

const payload = {
  generatedAt: new Date().toISOString(),
  sourceRun: runId,
  probeVersion: run.probeVersion,
  note: "خروجی تست سریع دسترس‌پذیری. کلیدها فقط نام env var هستند، نه مقدار.",
  counts: {
    models: models.length,
    stable: models.filter((m) => tier(m) === "stable").length,
    partial: models.filter((m) => tier(m) === "partial").length,
    blocked: models.filter((m) => tier(m) === "blocked").length,
    agentsAvailable: agents.filter((a) => a.available).length,
    agentsTotal: agents.length,
  },
  models: models.map(compact),
  agents,
  howToUse: {
    opencode: 'opencode run -m <provider>/<model> "<prompt>"  (پرووایدر OpenAI-compatible با baseUrl و apiKey در opencode.json)',
    kilo: 'kilo run --format json -m kilo/<model> "<prompt>"',
    codex: 'CODEX_HOME=<dir> codex exec --skip-git-repo-check -m <model> "<prompt>"  (model_providers با wire_api="responses")',
    claude: 'ANTHROPIC_BASE_URL=<baseUrl> ANTHROPIC_AUTH_TOKEN=<key> claude -p "<prompt>" --model <model>',
  },
};

writeFileSync(outPath, JSON.stringify(payload, null, 2), "utf8");
console.log(`wrote ${outPath}`);
console.log(JSON.stringify(payload.counts, null, 2));
for (const m of payload.models) {
  console.log(`${m.tier === "stable" ? "🟢" : m.tier === "partial" ? "🟡" : "🔴"} ${m.id} · ${m.latencyMs ?? "-"}ms · ${m.t0 ?? "-"} · ${(m.usage.usableBy || []).map((u) => u.agent).join("/") || "—"}`);
}
for (const a of payload.agents) console.log(`${a.available ? "✓" : "✗"} ${a.id} ${a.version || ""}`);
