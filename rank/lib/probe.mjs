// Transport-aware probes: http (chat/completions), responses (/v1/responses), kilo-cli.
import { chat } from "../../probes/lib/client.mjs";
import { SUITES as T1_SUITES } from "../../probes/suites.mjs";
import { kiloRun, resolveKiloPath } from "./kilo.mjs";
import { codexRun } from "./codex.mjs";

export const T0_PROMPT = "Reply with exactly one word: PONG";
const T1_IDS = ["json", "reason", "persian"];

const num = (x) => (Number.isFinite(x) ? x : null);

// Some free gateways throttle bursts with a short 429, and T2/context calls can
// also hit transient 502/503/504. T0/T1 keep their single-attempt semantics except
// providers that explicitly opt into TokenRouter-style 429 retry; T2/context use
// bounded transient retries so a momentary provider hiccup doesn't score as 0.
async function callWithRateRetry(provider, model, opts, { recover = false, tries = null } = {}) {
  const waitMs = Number(provider.retry429Ms) || 0;
  const maxTries = tries ?? (recover ? 3 : waitMs > 0 ? 2 : 1);
  let r;
  for (let i = 0; i < maxTries; i++) {
    r = await callModel(provider, model, opts);
    if (r.ok) return r;
    const transientStatus = [429, 500, 502, 503, 504].includes(r.status);
    const transientNet = r.status === null && /timeout|network|aborted/i.test(String(r.error || ""));
    const retryable = r.status === 429 || (recover && (transientStatus || transientNet));
    if (!retryable || i === maxTries - 1) return r;
    await new Promise((res) => setTimeout(res, waitMs || (i === 0 ? 5000 : 10000)));
  }
  return r;
}

async function httpCall({ provider, model, apiKey, prompt, maxTokens = 1024, timeoutMs = 90000, stream = false, tools }) {
  const r = await chat({
    baseUrl: provider.baseUrl,
    // Some keyless gateways (pollinations) answer on /openai, not /chat/completions.
    path: provider.chatPath || "/chat/completions",
    apiKey,
    model,
    messages: [{ role: "user", content: prompt }],
    tools,
    maxTokens,
    timeoutMs,
    stream,
    extraBody: provider.extraBody,
  });
  return {
    ok: r.ok,
    text: r.text || "",
    toolCalls: r.toolCalls || [],
    totalMs: r.totalMs,
    status: r.status ?? null,
    rateHeaders: r.rateHeaders || {},
    error: r.ok ? null : r.error,
    stream,
  };
}

function pickRateHeaders(res) {
  const out = {};
  try {
    for (const [k, v] of res.headers.entries()) {
      if (/^(x-)?ratelimit|^retry-after$/i.test(k)) out[k] = v;
    }
  } catch {}
  return out;
}

function responsesText(j) {
  if (typeof j?.output_text === "string" && j.output_text) return j.output_text;
  const out = Array.isArray(j?.output) ? j.output : [];
  const parts = [];
  for (const item of out) {
    for (const c of item?.content || []) {
      if (typeof c?.text === "string") parts.push(c.text);
      else if (typeof c?.output_text === "string") parts.push(c.output_text);
    }
  }
  return parts.join("");
}

async function responsesCall({ provider, model, apiKey, prompt, maxTokens = 1024, timeoutMs = 90000 }) {
  const url = `${String(provider.baseUrl).replace(/\/+$/, "")}/responses`;
  const t0 = Date.now();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`, "User-Agent": "free-rank/1.0" },
      body: JSON.stringify({ model, input: prompt, max_output_tokens: maxTokens }),
      signal: AbortSignal.timeout(timeoutMs),
    });
    const raw = await res.text();
    const totalMs = Date.now() - t0;
    if (!res.ok) {
      return { ok: false, text: "", totalMs, status: res.status, rateHeaders: pickRateHeaders(res), error: `HTTP ${res.status}: ${raw.replace(/\s+/g, " ").slice(0, 200)}` };
    }
    let j;
    try {
      j = JSON.parse(raw);
    } catch {
      return { ok: false, text: "", totalMs, status: res.status, rateHeaders: pickRateHeaders(res), error: "non-JSON response" };
    }
    if (j?.error) {
      return { ok: false, text: "", totalMs, status: res.status, rateHeaders: pickRateHeaders(res), error: String(j.error.message || j.error).slice(0, 200) };
    }
    return { ok: true, text: responsesText(j), totalMs, status: res.status, rateHeaders: pickRateHeaders(res), error: null };
  } catch (e) {
    return { ok: false, text: "", totalMs: Date.now() - t0, status: null, error: `network: ${e?.name || e?.message || e}` };
  }
}

export async function callModel(provider, model, opts) {
  if (provider.transport === "kilo-cli") {
    const r = await kiloRun({
      cliPath: resolveKiloPath(provider.cliPath),
      model,
      prompt: opts.prompt,
      timeoutMs: opts.timeoutMs ?? 120000,
    });
    return { ok: r.ok, text: r.text || "", toolCalls: [], totalMs: r.totalMs, status: r.status ?? null, error: r.error, resolvedModel: r.resolvedModel };
  }
  if (provider.transport === "codex-cli") {
    const r = await codexRun({
      binPath: provider.codexPath || "codex",
      provider,
      model,
      apiKey: opts.apiKey,
      prompt: opts.prompt,
      timeoutMs: opts.timeoutMs ?? 120000,
    });
    return { ok: r.ok, text: r.text || "", toolCalls: [], totalMs: r.totalMs, status: r.status ?? null, error: r.error };
  }
  if (provider.transport === "responses") return responsesCall({ provider, model, ...opts });
  return httpCall({ provider, model, ...opts });
}

const median = (arr) => {
  const a = arr.filter((n) => Number.isFinite(n)).sort((x, y) => x - y);
  if (!a.length) return null;
  const m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : Math.round((a[m - 1] + a[m]) / 2);
};

export async function t0Probe(provider, model, ctx) {
  const attempts = [];
  const n = ctx.attempts;
  for (let i = 0; i < n; i++) {
    const stream = i === 0 && provider.transport === "http";
    const r = await callWithRateRetry(provider, model, {
      apiKey: ctx.apiKey,
      prompt: T0_PROMPT,
      // Reasoning models spend their budget on reasoning_content before answering;
      // 32 tokens cut them off with an empty content (HTTP 200 without PONG).
      maxTokens: 512,
      timeoutMs: ctx.timeoutMs,
      stream,
    });
    attempts.push({
      ok: r.ok,
      pass: r.ok && /pong/i.test(r.text || ""),
      status: r.status,
      ms: r.totalMs,
      error: r.error || null,
      rateHeaders: r.rateHeaders || {},
      excerpt: (r.text || "").replace(/\s+/g, " ").slice(0, 80),
    });
    if (i < n - 1) await new Promise((res) => setTimeout(res, ctx.minIntervalMs));
  }
  const passes = attempts.filter((a) => a.pass).length;
  const rateHeaders = {};
  for (const a of attempts) {
    for (const [k, v] of Object.entries(a.rateHeaders || {})) if (v !== undefined && v !== null && v !== "") rateHeaders[k] = String(v);
  }
  const statuses = [...new Set(attempts.map((a) => a.status).filter(Boolean))];
  const retryAfter = attempts.map((a) => a.rateHeaders?.["retry-after"]).find((v) => v !== undefined && v !== null && v !== "") ?? null;
  return {
    passes,
    attempts: attempts.length,
    passRate: passes / attempts.length,
    latencyMs: median(attempts.map((a) => a.ms)),
    streamOk: provider.transport === "http" ? Boolean(attempts[0]?.ok) : null,
    attemptsList: attempts,
    rateLimit: { headers: rateHeaders, statuses, throttled: statuses.filter((s) => s === 429).length, retryAfter },
  };
}

export async function t1Probe(provider, model, ctx) {
  const suites = T1_SUITES.filter((s) => T1_IDS.includes(s.id));
  const probes = [];
  for (const suite of suites) {
    const prompt = suite.messages()[0].content;
    const r = await callWithRateRetry(provider, model, {
      apiKey: ctx.apiKey,
      prompt,
      maxTokens: suite.maxTokens,
      timeoutMs: Math.min(suite.timeoutMs, 120000),
    });
    let score = 0;
    let detail = "";
    if (!r.ok) {
      detail = r.error || "request failed";
    } else if (suite.code) {
      detail = "code probe skipped in T1";
    } else {
      const g = suite.score({ text: r.text || "" });
      score = num(g.score) ?? 0;
      detail = g.detail || "";
    }
    probes.push({ id: suite.id, score, detail, ms: r.totalMs, status: r.status ?? null, ok: r.ok });
    await new Promise((res) => setTimeout(res, ctx.minIntervalMs));
  }
  const total = probes.reduce((a, p) => a + p.score, 0) / probes.length;
  return { probes, total, okRate: probes.filter((p) => p.ok).length / probes.length };
}

/** T2 for non-HTTP transports: same prompts, textual grading, no tool-chain. */
export async function t2Textual(provider, model, ctx, suites) {
  const { extractCode, runCode } = await import("../../probes/lib/coderun.mjs");
  const out = [];
  for (const suite of suites) {
    if (suite.custom) {
      out.push({ probe: suite.id, score: 0, detail: "skipped (tool API not supported on this transport)", skipped: true });
      continue;
    }
    const r = await callWithRateRetry(provider, model, {
      apiKey: ctx.apiKey,
      prompt: suite.messages()[0].content,
      maxTokens: suite.maxTokens,
      timeoutMs: Math.min(suite.timeoutMs, Number(process.env.T2_TIMEOUT_MS || 90000)),
    }, { recover: true });
    let score = 0;
    let detail = "";
    if (!r.ok) detail = r.error || "request failed";
    else if (suite.code) {
      const code = extractCode(r.text || "");
      const res = runCode(code, suite.code.tests);
      score = res.total ? res.passed / res.total : 0;
      detail = res.ran ? `${res.passed}/${res.total} tests` : `not runnable · ${res.fails[0] || ""}`;
    } else {
      const g = suite.score(r);
      score = num(g.score) ?? 0;
      detail = g.detail || "";
    }
    out.push({ probe: suite.id, score, detail, ms: r.totalMs, status: r.status ?? null, ok: r.ok });
    await new Promise((res) => setTimeout(res, ctx.minIntervalMs));
  }
  return out;
}

// Context-limit verification: put a unique key near the end of a long filler and
// ask the model to return it. Tokens are estimated (4 chars ~ 1 token); the prompt
// is intentionally a bit below the declared window to leave room for output.
const CTX_SENTENCE = "the quick brown fox jumps over the lazy dog and checks the log. ";

function contextPrompt(targetTokens, key) {
  const chars = Math.max(2048, Math.round(targetTokens * 4.8));
  const reps = Math.max(1, Math.ceil(chars / CTX_SENTENCE.length));
  const body = CTX_SENTENCE.repeat(reps).slice(0, chars);
  const at = Math.floor(body.length * 0.85);
  const needle = `\nCONTEXT_KEY = "${key}"\n`;
  return (
    `The log below contains a literal assigned to CONTEXT_KEY. Read the whole log and reply with ONLY the exact value of CONTEXT_KEY.\n\n` +
    body.slice(0, at) +
    needle +
    body.slice(at) +
    `\n\nWhat is the exact value of CONTEXT_KEY? Reply with the value only.`
  );
}

async function contextAttempt(provider, model, ctx, targetTokens, key) {
  const t = Date.now();
  const r = await callWithRateRetry(
    provider,
    model,
    {
      apiKey: ctx.apiKey,
      prompt: contextPrompt(targetTokens, key),
      maxTokens: 1024,
      timeoutMs: Math.min(Number(ctx.contextTimeoutMs || process.env.CONTEXT_TIMEOUT_MS || 180000), 180000),
    },
    { recover: true, tries: 2 },
  );
  const hit = r.ok && new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i").test(r.text || "");
  return {
    targetTokens,
    status: r.status ?? null,
    ok: Boolean(hit),
    ms: r.totalMs ?? Date.now() - t,
    detail: r.ok ? (hit ? "key found" : `key missing (${String(r.text || "").slice(0, 60)})`) : r.error || "request failed",
  };
}

/**
 * Verify the usable input context. `spec` is { contextWindow, maxOutputTokens, source }
 * extracted from /models. When a declared window is unknown we still verify a floor
 * of 32k tokens (or smaller tiers if that fails).
 */
export async function contextProbe(provider, model, ctx, spec = null) {
  const declared = Number.isFinite(spec?.contextWindow) && spec.contextWindow > 0 ? spec.contextWindow : null;
  const maxOutput = Number.isFinite(spec?.maxOutputTokens) && spec.maxOutputTokens > 0 ? spec.maxOutputTokens : null;
  const maxTest = Math.max(8192, Number(ctx.contextMaxTokens || process.env.CONTEXT_TEST_MAX_TOKENS || 131072));
  const ceiling = declared ? Math.min(Math.floor(declared * 0.85), maxTest) : Math.min(65536, maxTest);
  const tiers = [ceiling, 65536, 32768, 16384, 8192, 4096, 2048];
  const uniqueTiers = [...new Set(tiers.filter((n) => n >= 1024 && n <= ceiling))].sort((a, b) => b - a);

  const started = Date.now();
  const attempts = [];
  const key = `CTX-${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
  let verified = null;
  let last = null;
  for (const target of uniqueTiers) {
    const a = await contextAttempt(provider, model, ctx, target, key);
    attempts.push(a);
    last = a;
    if (a.ok) {
      verified = target;
      break;
    }
    // An auth/quota/network error won't improve at a smaller size; stop early.
    if ([401, 402, 403, 404, 429].includes(a.status)) break;
    if (a.status === null && /timeout|network/i.test(String(a.detail || ""))) break;
  }
  const passed = verified !== null;
  const tested = verified ?? (last?.targetTokens ?? ceiling);
  const verifiedMs = passed ? (last?.ms ?? null) : null;
  const full = declared ? passed && verified >= Math.max(1024, Math.floor(declared * 0.8)) : passed;
  return {
    declaredTokens: declared,
    declaredSource: spec?.source || null,
    maxOutputTokens: maxOutput,
    testedTokens: tested,
    verifiedTokens: verified,
    verifiedMs,
    passed,
    full: declared ? Boolean(full) : null,
    capped: Boolean(declared && declared > maxTest && passed),
    status: last?.status ?? null,
    ms: Date.now() - started,
    detail: passed
      ? declared && declared > maxTest
        ? `تأیید تا ~${tested} توکن (سقف تست ${maxTest}) از اعلام ${declared}`
        : `تأیید تا ~${tested} توکن${declared ? ` از ${declared}` : ""}`
      : `ناموفق در ~${tested} توکن: ${last?.detail || "پاسخی نرسید"}`,
    attempts,
    source: "current",
  };
}
