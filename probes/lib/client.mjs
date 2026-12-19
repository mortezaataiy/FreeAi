// Minimal OpenAI-compatible chat client used by the MVP bench.
// Zero dependencies: uses Node 18+ global fetch.
// It streams by default so we can measure Time-To-First-Token (TTFT),
// which non-streaming clients hide inside the total latency.

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * @returns {Promise<{ok:boolean, text:string, reasoning:string, toolCalls:any[],
 *   ttftMs:number, totalMs:number, outTokens:number, tokensPerSec:number,
 *   status?:number, error?:string}>}
 */
export async function chat({
  baseUrl,
  path = "/chat/completions",
  apiKey,
  model,
  messages,
  tools,
  maxTokens = 512,
  temperature = 0.2,
  timeoutMs = 180000,
  stream = true,
  extraBody,
}) {
  const url = `${String(baseUrl).replace(/\/+$/, "")}${path}`;
  const body = { model, messages, max_tokens: maxTokens, temperature, stream };
  if (tools) body.tools = tools;
  if (extraBody && typeof extraBody === "object") Object.assign(body, extraBody);

  const ac = new AbortController();
  const hardTimer = setTimeout(() => ac.abort(), timeoutMs);
  const t0 = Date.now();

  const headers = { "Content-Type": "application/json", "User-Agent": "free-model-rank/1.0" };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;

  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers,
      signal: ac.signal,
      body: JSON.stringify(body),
    });
  } catch (e) {
    clearTimeout(hardTimer);
    return fail(`network: ${e?.cause?.code || e?.name || e?.message || "fetch failed"}`, Date.now() - t0);
  }

  function rateHeaders() {
    const out = {};
    try {
      for (const [k, v] of res.headers.entries()) {
        if (/^(x-)?ratelimit|^retry-after$/i.test(k)) out[k] = v;
      }
    } catch {}
    return out;
  }

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    clearTimeout(hardTimer);
    const r = fail(`HTTP ${res.status}: ${detail.replace(/\s+/g, " ").slice(0, 260)}`, Date.now() - t0, res.status);
    r.rateHeaders = rateHeaders();
    return r;
  }

  let text = "";
  let reasoning = "";
  let ttftMs = null;
  const toolCalls = [];
  let outTokensFromUsage = 0;

  const noteFirst = () => {
    if (ttftMs === null) ttftMs = Date.now() - t0;
  };

  try {
    if (!stream) {
      const json = await res.json();
      clearTimeout(hardTimer);
      const msg = json?.choices?.[0]?.message ?? {};
      text = msg.content ?? "";
      reasoning = msg.reasoning_content ?? msg.reasoning ?? "";
      if (Array.isArray(msg.tool_calls)) toolCalls.push(...msg.tool_calls);
      outTokensFromUsage = json?.usage?.completion_tokens ?? 0;
      const totalMs = Date.now() - t0;
      ttftMs = totalMs;
      return pack();
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    let buf = "";
    let sawUsage = null;

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop() ?? "";

      for (const raw of lines) {
        const line = raw.trim();
        if (!line || line.startsWith(":")) continue;
        if (!line.startsWith("data:")) continue;
        const payload = line.slice(5).trim();
        if (payload === "[DONE]") continue;
        let chunk;
        try {
          chunk = JSON.parse(payload);
        } catch {
          continue;
        }
        if (chunk?.usage) sawUsage = chunk.usage;
        const choice = chunk?.choices?.[0];
        if (!choice) continue;
        const delta = choice.delta ?? choice.message ?? {};
        if (delta.reasoning_content) reasonAppend(delta.reasoning_content);
        if (delta.reasoning) reasonAppend(delta.reasoning);
        if (delta.content) {
          noteFirst();
          text += delta.content;
        }
        if (Array.isArray(delta.tool_calls)) {
          noteFirst();
          for (const tc of delta.tool_calls) mergeToolCall(toolCalls, tc);
        }
      }
    }
    clearTimeout(hardTimer);
    outTokensFromUsage = sawUsage?.completion_tokens ?? 0;

    function reasonAppend(s) {
      noteFirst();
      reasoning += s;
    }
  } catch (e) {
    clearTimeout(hardTimer);
    if (e?.name === "AbortError") return fail(`timeout after ${timeoutMs}ms`, Date.now() - t0);
    return fail(`stream error: ${e?.message || e}`, Date.now() - t0);
  }

  return pack();

  function pack() {
    const totalMs = Date.now() - t0;
    if (ttftMs === null) ttftMs = totalMs;
    const outTokens = outTokensFromUsage || estimateTokens(text + reasoning);
    const genMs = Math.max(totalMs - ttftMs, 1);
    return {
      ok: true,
      status: res.status,
      rateHeaders: rateHeaders(),
      text,
      reasoning,
      toolCalls,
      ttftMs,
      totalMs,
      outTokens,
      tokensPerSec: outTokens / (genMs / 1000),
    };
  }

  function fail(error, totalMs, status) {
    return {
      ok: false,
      text: "",
      reasoning: "",
      toolCalls: [],
      ttftMs: totalMs,
      totalMs,
      outTokens: 0,
      tokensPerSec: 0,
      status,
      error,
    };
  }
}

function mergeToolCall(acc, delta) {
  const idx = delta.index ?? acc.length;
  if (!acc[idx]) acc[idx] = { id: delta.id, type: "function", function: { name: "", arguments: "" } };
  const slot = acc[idx];
  if (delta.id) slot.id = delta.id;
  if (delta.function?.name) slot.function.name += delta.function.name;
  if (delta.function?.arguments) slot.function.arguments += delta.function.arguments;
}

/** Rough token estimate when the gateway does not return usage (≈4 chars/token). */
export function estimateTokens(s) {
  if (!s) return 0;
  return Math.max(1, Math.round(s.length / 4));
}

/** Retry wrapper for 429 / 5xx / transient network failures. */
export async function chatWithRetry(opts, { retries = 2, backoffMs = 6000, label = "" } = {}) {
  let last;
  for (let attempt = 0; attempt <= retries; attempt++) {
    last = await chat(opts);
    if (last.ok && (last.text || last.toolCalls.length)) return last;
    if (last.ok && !last.text && !last.toolCalls.length) {
      last.error = last.error || "empty response";
    }
    const retriable =
      !last.ok && (last.status === 429 || last.status === 408 || (last.status ?? 0) >= 500 || /timeout|network|empty response/.test(last.error || ""));
    if (!retriable || attempt === retries) return last;
    if (label) process.stderr.write(`    retry ${attempt + 1}/${retries} ${label}: ${last.error}\n`);
    await sleep(backoffMs * (attempt + 1));
  }
  return last;
}

export { sleep };
