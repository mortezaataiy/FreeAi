// Discovery: GET /models, keep free ids, fall back to the registry's seed list.
const AUDIO_IMG = /embed|whisper|tts|lyria|dall|image|rerank|moderation|audio|video|ocr|pixtral/i;
const PRIORITY = [/free/i, /coder/i, /deepseek/i, /qwen/i, /flash/i, /gpt/i, /claude/i, /mimo/i, /glm/i, /nemotron/i, /kimi/i];

function isFree(m, provider) {
  if (provider.allFree) return true;
  if (m.isFree === true || m.free === true) return true;
  const p = m.pricing || {};
  if (p.prompt !== undefined && Number(p.prompt) === 0 && Number(p.completion) === 0) return true;
  if (m.input_price !== undefined && m.output_price !== undefined && Number(m.input_price) === 0 && Number(m.output_price) === 0) return true;
  return /(:free|-free|\/free)$/i.test(String(m.id || ""));
}

function priority(id) {
  let s = 0;
  for (const re of PRIORITY) if (re.test(id)) s++;
  return s * 100 - id.length / 100;
}

const CTX_FIELDS = [
  "context_window",
  "contextWindow",
  "context_length",
  "contextLength",
  "max_context_length",
  "maxContextLength",
  "max_model_len",
  "maxModelLen",
  "max_input_tokens",
  "maxInputTokens",
  "input_token_limit",
  "inputTokenLimit",
  "max_context_tokens",
  "maxContextTokens",
  "context_size",
  "contextSize",
];
const OUT_FIELDS = [
  "max_output_tokens",
  "maxOutputTokens",
  "max_output_length",
  "maxOutputLength",
  "output_token_limit",
  "outputTokenLimit",
  "max_completion_tokens",
  "maxCompletionTokens",
];

const toTokens = (value) => {
  if (typeof value === "number") return Number.isFinite(value) && value > 0 ? Math.round(value) : null;
  if (typeof value !== "string") return null;
  const m = value.trim().match(/^([\d][\d,_.]*)\s*([kKmM])?$/);
  if (!m) return null;
  const n = Number(m[1].replace(/[,_]/g, ""));
  if (!Number.isFinite(n)) return null;
  const mult = m[2] ? (m[2].toLowerCase() === "m" ? 1e6 : 1e3) : 1;
  const out = Math.round(n * mult);
  return out > 0 ? out : null;
};

const pickField = (m, names) => {
  const sources = [m, m?.top_provider, m?.limits, m?.architecture, m?.model_info].filter((x) => x && typeof x === "object");
  for (const src of sources) {
    for (const name of names) {
      const n = toTokens(src[name]);
      if (n) return n;
    }
  }
  return null;
};

function parseContextFromText(text) {
  const out = {};
  if (!text) return out;
  const clean = String(text).replace(/\r/g, " ");
  const ctxRe = [
    /([\d][\d,_.]*)\s*([kKmM])?[- ]?token[s]?\s+(?:context|window)/i,
    /context\s+(?:window|length)\s*(?:of|is|:)?\s*([\d][\d,_.]*)\s*([kKmM])?/i,
    /([\d][\d,_.]*)\s*([kKmM])?\s*token[s]?\s+context\b/i,
    /([\d][\d,_.]*)\s*([kKmM])?\s+context\s+(?:window|length)\b/i,
  ];
  for (const re of ctxRe) {
    const m = clean.match(re);
    if (m) {
      const n = toTokens(`${m[1]}${m[2] || ""}`);
      if (n && n >= 1024) {
        out.contextWindow = n;
        break;
      }
    }
  }
  const outMatch = clean.match(/(?:up to\s+)?([\d][\d,_.]*)\s*([kKmM])?\s*(?:output|completion)\s+tokens/i);
  if (outMatch) {
    const n = toTokens(`${outMatch[1]}${outMatch[2] || ""}`);
    if (n) out.maxOutputTokens = n;
  }
  return out;
}

function extractSpec(row, provider, id) {
  if (!row) return provider?.modelSpecs?.[id] || null;
  let contextWindow = pickField(row, CTX_FIELDS);
  let maxOutputTokens = pickField(row, OUT_FIELDS);
  let source = contextWindow || maxOutputTokens ? "field" : null;
  if (!contextWindow || !maxOutputTokens) {
    const textual = parseContextFromText(`${row.name || ""} ${row.description || ""}`);
    if (!contextWindow && textual.contextWindow) {
      contextWindow = textual.contextWindow;
      source = "description";
    }
    if (!maxOutputTokens && textual.maxOutputTokens) maxOutputTokens = textual.maxOutputTokens;
  }
  const fallback = provider?.modelSpecs?.[id];
  if (!contextWindow && fallback?.contextWindow) {
    contextWindow = toTokens(fallback.contextWindow);
    source = "provider-spec";
  }
  if (!maxOutputTokens && fallback?.maxOutputTokens) maxOutputTokens = toTokens(fallback.maxOutputTokens);
  return contextWindow || maxOutputTokens ? { contextWindow, maxOutputTokens, source } : null;
}

export async function discover(provider, { apiKey, timeoutMs = 45000, known = null } = {}) {
  let listed = [];
  let status = null;
  let error = null;
  let source = "seed";
  const knownSet = known instanceof Set ? known : null;

  if (provider.discover !== "seed") {
    const url = provider.modelsUrl || `${String(provider.baseUrl).replace(/\/+$/, "")}/models`;
    const headers = { "User-Agent": "free-rank/1.0" };
    if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const res = await fetch(url, { headers, signal: AbortSignal.timeout(timeoutMs) });
        status = res.status;
        if (res.ok) {
          const j = await res.json();
          const rows = j?.data ?? j?.models ?? (Array.isArray(j) ? j : []);
          listed = rows
            .map((m) => (typeof m === "string" ? { id: m } : m))
            .filter((m) => m && typeof m.id === "string" && !AUDIO_IMG.test(m.id));
          source = "api";
          error = null;
        } else {
          error = `HTTP ${res.status}: ${(await res.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 180)}`;
        }
        break;
      } catch (e) {
        error = `network: ${e?.cause?.code || e?.name || e?.message || e}`;
        if (attempt < 2) await new Promise((r) => setTimeout(r, 1500));
      }
    }
  }

  const freeRe = provider.freeIdPattern ? new RegExp(provider.freeIdPattern, "i") : null;
  const apiFree = [...new Set(listed.filter((m) => isFree(m, provider) && (!freeRe || freeRe.test(m.id))).map((m) => m.id))];
  let chosen = apiFree;
  if (!chosen.length && Array.isArray(provider.seedModels) && provider.seedModels.length) {
    chosen = [...provider.seedModels];
    source = listed.length ? "api+seed" : "seed";
  }

  const newIds = knownSet ? apiFree.filter((id) => !knownSet.has(id)) : [];
  const isNew = new Set(newIds);
  const max = provider.maxModels ?? 8;
  chosen = [...new Set(chosen)]
    .sort((a, b) => Number(isNew.has(b)) - Number(isNew.has(a)) || priority(b) - priority(a))
    .slice(0, max);

  const rowById = new Map(listed.map((m) => [m.id, m]));
  const specs = {};
  for (const id of chosen) {
    const spec = extractSpec(rowById.get(id), provider, id);
    if (spec) specs[id] = spec;
  }

  return {
    models: chosen,
    specs,
    source,
    status,
    error,
    listed: listed.length,
    freeIds: apiFree.length ? apiFree : [...new Set(chosen)],
    freeFromApi: apiFree.length > 0,
    newIds,
  };
}
