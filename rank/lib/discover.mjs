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

  return {
    models: chosen,
    source,
    status,
    error,
    listed: listed.length,
    freeIds: apiFree.length ? apiFree : [...new Set(chosen)],
    freeFromApi: apiFree.length > 0,
    newIds,
  };
}
