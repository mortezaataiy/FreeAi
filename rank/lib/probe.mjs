// Transport-aware probes: http (chat/completions), responses (/v1/responses), kilo-cli.
import { chat } from "../../probes/lib/client.mjs";
import { SUITES as T1_SUITES } from "../../probes/suites.mjs";
import { kiloRun, resolveKiloPath } from "./kilo.mjs";
import { codexRun } from "./codex.mjs";

export const T0_PROMPT = "Reply with exactly one word: PONG";
const T1_IDS = ["json", "reason", "persian"];

const num = (x) => (Number.isFinite(x) ? x : null);

// Some free gateways (e.g. TokenRouter) throttle rapid bursts with a short 429
// even though the next request works. A provider can opt into one delayed retry.
async function callWithRateRetry(provider, model, opts) {
  const r = await callModel(provider, model, opts);
  const waitMs = Number(provider.retry429Ms) || 0;
  if (r.ok || r.status !== 429 || waitMs <= 0) return r;
  await new Promise((res) => setTimeout(res, waitMs));
  return callModel(provider, model, opts);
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
    });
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
