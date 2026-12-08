// Prior-research capability table (used by --mode=quick).
// Numbers are 0..1, measured earlier with the same hard probe suite. Never invented here.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function loadCapability(root) {
  const p = join(root, "rank", "capability.json");
  const empty = { models: {}, measuredAt: null, probeVersion: null, path: p, error: null };
  if (!existsSync(p)) return empty;
  try {
    const raw = JSON.parse(readFileSync(p, "utf8"));
    const models = {};
    for (const [key, value] of Object.entries(raw.models || {})) {
      const n = typeof value === "number" ? value : Number(value?.capability);
      if (Number.isFinite(n)) models[key] = Math.max(0, Math.min(1, n));
    }
    return { models, measuredAt: raw.measuredAt || null, probeVersion: raw.probeVersion || null, path: p, error: null };
  } catch (err) {
    return { ...empty, error: err.message };
  }
}

/** `provider/model` wins over a bare model id. */
export function priorCapability(models, entry) {
  if (!models) return null;
  for (const key of [`${entry.provider}/${entry.model}`, entry.model]) {
    const v = models[key];
    if (Number.isFinite(v)) return v;
  }
  return null;
}
