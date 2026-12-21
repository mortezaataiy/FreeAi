// Prior capability table (used by --mode=quick).
// Original research numbers live in rank/capability.json; measured T2 results from
// earlier versions are overlaid newest-first so quick runs never fall back to the
// 0.4 default for a model that was already measured.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const clamp = (n) => Math.max(0, Math.min(1, n));

export function loadCapability(root) {
  const p = join(root, "rank", "capability.json");
  const empty = { models: {}, measured: {}, context: {}, measuredAt: null, probeVersion: null, path: p, error: null };
  let base = { ...empty };
  if (existsSync(p)) {
    try {
      const raw = JSON.parse(readFileSync(p, "utf8"));
      const models = {};
      for (const [key, value] of Object.entries(raw.models || {})) {
        const n = typeof value === "number" ? value : Number(value?.capability);
        if (Number.isFinite(n)) models[key] = clamp(n);
      }
      base = { ...empty, models, measuredAt: raw.measuredAt || null, probeVersion: raw.probeVersion || null };
    } catch (err) {
      base.error = err.message;
    }
  }

  const measured = {};
  const context = {};
  try {
    const versionsDir = join(root, "rank", "versions");
    if (existsSync(versionsDir)) {
      const versions = readdirSync(versionsDir)
        .filter((d) => /^v(\d{3,})$/.test(d))
        .sort((a, b) => Number(b.slice(1)) - Number(a.slice(1)));
      for (const v of versions) {
        const file = join(versionsDir, v, "models.json");
        if (!existsSync(file)) continue;
        let doc;
        try {
          doc = JSON.parse(readFileSync(file, "utf8"));
        } catch {
          continue;
        }
        const pv = doc.probeVersion || null;
        if (base.probeVersion && pv && pv !== base.probeVersion) continue;
        for (const e of doc.entries || []) {
          if (e.status !== "ok" || !e.model) continue;
          const key = `${e.provider}/${e.model}`;
          // Ignore a "measured" 0 that came only from HTTP errors (e.g. all probes 429):
          // it is a rate-limit snapshot, not a capability measurement.
          const answered = Number.isFinite(e.t2?.answered) ? e.t2.answered > 0 : (e.t2?.probes || []).some((p) => p.ok === true);
          if (!measured[key] && Number.isFinite(e.t2?.total) && e.capabilitySource === "measured" && answered) {
            measured[key] = { value: clamp(e.t2.total), at: doc.generatedAt || null, version: v, probeVersion: pv };
          }
          const c = e.context;
          if (!context[key] && c && (c.source === "current" || c.testedTokens || c.verifiedTokens !== undefined)) {
            context[key] = { ...c, source: "previous", at: doc.generatedAt || null, version: v };
          }
        }
      }
    }
  } catch {}

  return { ...base, measured, context };
}

/** `provider/model` wins over a bare model id. */
export function priorCapability(models, entry) {
  if (!models) return null;
  for (const key of [`${entry.provider}/${entry.model}`, entry.model]) {
    const v = models[key];
    if (Number.isFinite(v)) return v;
    if (v && Number.isFinite(v.value)) return v.value;
  }
  return null;
}

export function priorMeasured(measured, entry) {
  if (!measured) return null;
  for (const key of [`${entry.provider}/${entry.model}`, entry.model]) {
    const v = measured[key];
    if (Number.isFinite(v)) return { value: v };
    if (v && Number.isFinite(v.value)) return v;
  }
  return null;
}

export function priorContext(context, entry) {
  if (!context) return null;
  for (const key of [`${entry.provider}/${entry.model}`, entry.model]) {
    if (context[key]) return context[key];
  }
  return null;
}
