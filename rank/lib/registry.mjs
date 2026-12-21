// Builds the versioned registry array: models + the agents that can consume them.
// Non-headless agents are excluded by design (see AGENTS.md).
import { readFileSync } from "node:fs";

const AGENTS = JSON.parse(readFileSync(new URL("../agents.json", import.meta.url), "utf8"));

const TRANSPORT_ACCEPTS = {
  http: "openai-chat",
  responses: "openai-responses",
  "codex-cli": "openai-responses",
  "kilo-cli": "kilo-cli",
};

const AGENT_BY_ACCEPT = (token) => AGENTS.agents.filter((a) => (a.accepts || []).includes(token));

const AUTH = (e) => {
  if (e.transport === "kilo-cli") return { type: "none", envVar: null };
  const envVar = e.keySource && !String(e.keySource).includes(":") ? e.keySource : null;
  return { type: "api-key", envVar };
};

const HOW = (e) => {
  if (e.transport === "kilo-cli") return `kilo run --format json -m kilo/${e.model} "<prompt>"`;
  if (e.transport === "codex-cli") return `codex exec -m ${e.model} "<prompt>" (CODEX_HOME با model_provider=${e.provider}, wire_api=responses)`;
  if (e.transport === "responses") return `POST ${e.baseUrl}/responses (model=${e.model})`;
  return `POST ${e.baseUrl}/chat/completions (model=${e.model}, OpenAI-compatible)`;
};

function usableBy(e) {
  const token = TRANSPORT_ACCEPTS[e.transport];
  const ok = AGENT_BY_ACCEPT(token).filter((a) => a.headless && a.scriptable);
  const no = AGENTS.agents
    .filter((a) => !(a.accepts || []).includes(token))
    .filter((a) => a.headless && a.scriptable)
    .map((a) => ({ agent: a.id, reason: `این مدل با ${token} کار می‌کند؛ ${a.name} ${(a.accepts || []).join("/") || "هیچ"} را می‌پذیرد` }));
  return {
    usableBy: ok.map((a) => ({
      agent: a.id,
      how: HOW(e),
      runCommand: a.runCommand,
      scriptable: true,
      verified: false,
    })),
    notUsableBy: no,
  };
}

export function modelItem(e, meta) {
  const { usableBy: ok, notUsableBy } = usableBy(e);
  const blocked = e.status !== "ok";
  return {
    kind: "model",
    id: `${e.provider}/${e.model}`,
    name: e.model,
    provider: e.provider,
    headless: true,
    scriptable: true,
    transport: e.transport,
    access: {
      baseUrl: e.baseUrl || null,
      endpoint: e.transport === "responses" || e.transport === "codex-cli" ? "/responses" : e.transport === "http" ? "/chat/completions" : null,
      cliPath: e.cliPath || null,
      auth: AUTH(e),
    },
    usableBy: ok,
    notUsableBy,
    capabilities: {
      stream: e.t0?.streamOk ?? null,
      tools: e.t2?.probes?.some((p) => p.probe === "tool-chain" && p.score > 0) ?? null,
      json: e.t1?.probes?.find((p) => p.id === "json")?.score > 0 || null,
      contextWindow: e.contextDeclared ?? e.context?.verifiedTokens ?? e.context?.testedTokens ?? null,
      contextVerifiedTokens: e.context?.verifiedTokens ?? null,
      contextPassed: e.context?.passed ?? null,
    },
    scores: {
      rank: e.rank ?? null,
      rankScore: e.rankScore ?? null,
      performance: e.performance ?? null,
      stability: e.stability ?? null,
      stabilityScore: e.stabilityScore ?? null,
      speedScore: e.speedScore ?? null,
      capability: e.capability ?? null,
      capabilityScore: e.capabilityScore ?? null,
      capabilitySource: e.capabilitySource ?? null,
      limitFactor: e.limitFactor ?? null,
      limitScore: e.limitScore ?? null,
      latencyMs: e.latencyMs ?? null,
      t0: e.t0 ? `${e.t0.passes}/${e.t0.attempts}` : null,
      t1: e.t1?.total ?? null,
      t2: e.t2?.total ?? null,
      complete: Boolean(e.scoreComplete),
    },
    available: e.status === "ok",
    status: e.status,
    blocked: blocked
      ? { code: String(e.blockedReason || "").slice(0, 80), reason: (e.error || e.blockedReason || "").slice(0, 300) }
      : null,
    notes: "",
    probeVersion: meta.probeVersion,
    runId: meta.runId,
    verifiedAt: meta.generatedAt,
  };
}

export function agentItem(a, meta) {
  const probe = meta.agents?.[a.id];
  return {
    kind: "agent",
    id: `agent:${a.id}`,
    name: a.name,
    headless: a.headless,
    scriptable: a.scriptable,
    available: probe ? probe.available : null,
    version: probe ? probe.version : null,
    accepts: a.accepts || [],
    runCommand: a.runCommand || null,
    binary: a.binary || null,
    configPath: a.configPath || null,
    notes: a.notes || "",
    probeVersion: meta.probeVersion,
    runId: meta.runId,
    verifiedAt: meta.generatedAt,
  };
}

/** Models (ranked, then blocked) followed by the headless agents. */
export function buildRegistry(entries, meta) {
  const models = entries
    .slice()
    .sort((a, b) => (a.status === "ok" ? 0 : 1) - (b.status === "ok" ? 0 : 1) || (a.rank ?? 1e9) - (b.rank ?? 1e9))
    .map((e) => modelItem(e, meta));
  const agents = AGENTS.agents.filter((a) => a.headless && a.scriptable && !a.excluded).map((a) => agentItem(a, meta));
  return [...models, ...agents];
}
