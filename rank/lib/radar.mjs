// External radar: checks public model catalogues without needing a key, so new
// free models show up even on gateways whose token is not configured yet.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { envValue } from "./env.mjs";

const AUDIO_IMG = /embed|whisper|tts|lyria|dall|image|rerank|moderation|audio|video|ocr|pixtral/i;

export function loadRadarSources(root) {
  const p = join(root, "rank", "radar-sources.json");
  if (!existsSync(p)) return [];
  try {
    const raw = JSON.parse(readFileSync(p, "utf8"));
    return Array.isArray(raw.sources) ? raw.sources.filter((s) => s && s.id && s.url) : [];
  } catch {
    return [];
  }
}

function isFreeSource(m, src) {
  if (src.type === "openrouter") {
    const p = m.pricing || {};
    return /:free$/i.test(String(m.id)) || (Number(p.prompt) === 0 && Number(p.completion) === 0);
  }
  if (m.isFree === true) return true;
  const p = m.pricing || {};
  if (p.prompt !== undefined && Number(p.prompt) === 0 && Number(p.completion) === 0) return true;
  if (m.tier && /^(free|basic)$/i.test(String(m.tier))) return true;
  return /(:free|-free|\/free)$/i.test(String(m.id || ""));
}

export async function scanRadarSources(sources, { env = {}, previous = null, timeoutMs = 25000 } = {}) {
  const previousSources = Array.isArray(previous?.sources) ? previous.sources : [];
  const out = [];
  for (const src of sources) {
    const key = src.keyEnv ? envValue(env, src.keyEnv) : "";
    let status = null;
    let error = null;
    let listed = 0;
    let free = [];
    try {
      const headers = { "User-Agent": "free-model-radar/1.0" };
      if (key) headers.Authorization = `Bearer ${key}`;
      let res = null;
      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          res = await fetch(src.url, { headers, signal: AbortSignal.timeout(timeoutMs) });
          break;
        } catch (e) {
          if (attempt === 2) throw e;
          await new Promise((r) => setTimeout(r, 1500));
        }
      }
      status = res.status;
      if (!res.ok) {
        error = `HTTP ${res.status}: ${(await res.text().catch(() => "")).replace(/\s+/g, " ").slice(0, 180)}`;
      } else {
        const j = await res.json();
        const rows = Array.isArray(j) ? j : (j.data ?? j.models ?? []);
        const mapped = rows
          .map((m) => (typeof m === "string" ? { id: m } : m))
          .filter((m) => m && typeof m.id === "string" && !AUDIO_IMG.test(m.id));
        listed = mapped.length;
        free = mapped.filter((m) => isFreeSource(m, src)).map((m) => m.id);
      }
    } catch (e) {
      error = `network: ${e?.cause?.code || e?.name || e?.message || e}`;
    }
    free = [...new Set(free)].slice(0, 500);
    const prev = previousSources.find((s) => s && s.id === src.id);
    const prevSet = Array.isArray(prev?.freeIds) ? new Set(prev.freeIds) : null;
    const newIds = prevSet ? free.filter((id) => !prevSet.has(id)) : [];
    out.push({
      id: src.id,
      label: src.label || src.id,
      url: src.url,
      site: src.site || null,
      type: src.type || "openai",
      keyEnv: src.keyEnv || null,
      keyUrl: src.keyUrl || null,
      hasKey: !src.keyEnv || Boolean(key),
      listed,
      freeCount: free.length,
      freeIds: free,
      newIds,
      baseline: !prevSet,
      status,
      error,
      scannedAt: new Date().toISOString(),
    });
  }
  return out;
}
