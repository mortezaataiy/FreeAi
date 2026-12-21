// Ranking: three factors with equal importance — (speed+stability) as one,
// capability, and the free-tier ceiling. Unknown capability gets a low default
// (UNKNOWN_CAPABILITY) instead of a free pass; unknown quota is not penalized.
import { readFileSync } from "node:fs";
import { priorCapability, priorMeasured } from "./capability.mjs";

export const W = { performance: 1 / 3, capability: 1 / 3, limit: 1 / 3 };
// Stability and speed form the single performance factor; they keep the old 0.55 : 0.25 ratio.
export const PERF_SPLIT = { stability: 0.55 / 0.8, speed: 0.25 / 0.8 };
// Unknown capability is not "excluded" (which would inflate the average): it earns a
// middling-ish/lower score of 0.4 until T2 or a prior record exists (scoreComplete=false).
export const UNKNOWN_CAPABILITY = 0.4;

/**
 * The free-tier ceiling is part of the score. A model that answers well but allows
 * only 100 requests a day is not usable as a daily driver, so its score gets a step
 * factor. Documented in AGENTS.md §5 — change the table and the doc together.
 */
export const LIMIT_STEPS = [
  [2000, 1],
  [500, 0.85],
  [100, 0.5],
  [20, 0.35],
  [0, 0.2],
];

const REG = JSON.parse(readFileSync(new URL("../providers.json", import.meta.url), "utf8"));
const PROVIDERS = Object.fromEntries((REG.providers || []).map((p) => [p.id, p]));

/**
 * Requests per day that a provider/model really gives for free.
 * `modelLimits` (per model) wins over `limitPerDay` (per provider).
 * Unknown quota is NOT penalized: it may mean unlimited, so the factor stays 1
 * (the table still shows the quota as not announced; `~` marks the assumption).
 * `limitUnlimited: true` on a provider is an explicit exception (TokenRouter).
 */
export function freeLimit(providerId, model) {
  const p = PROVIDERS[providerId];
  if (p?.limitUnlimited === true) {
    return { perDay: null, limitFactor: 1, limitKnown: false, unlimited: true };
  }
  const documented = p?.modelLimits?.[model] ?? p?.limitPerDay ?? null;
  if (!Number.isFinite(documented)) {
    return { perDay: null, limitFactor: 1, limitKnown: false, unlimited: false };
  }
  const limitFactor = LIMIT_STEPS.find(([min]) => documented >= min)[1];
  return { perDay: documented, limitFactor, limitKnown: true, unlimited: false };
}

/**
 * capability = T2 measured in this run, else the prior-research table (quick mode).
 * `capabilitySource` says which one was used, so the output never lies about it.
 */
export function rankEntries(entries, { priorModels = null, measuredModels = null } = {}) {
  // Only models that actually answered set the speed baseline; a fast 429/refusal
  // must not flatten every real latency towards zero.
  const lat = entries.filter((e) => e.status === "ok").map((e) => e.latencyMs).filter((n) => Number.isFinite(n) && n > 0);
  const fastest = lat.length ? Math.min(...lat) : null;

  for (const e of entries) {
    const t0Rate = e.t0?.passRate ?? 0;
    const t1Rate = e.t1?.okRate ?? 0;
    const stability = e.t1 ? (t0Rate + t1Rate) / 2 : t0Rate;

    const speedNorm = fastest && e.latencyMs ? Math.min(1, fastest / e.latencyMs) : 0;
    const measured = Number.isFinite(e.t2?.total) ? e.t2.total : null;
    let knownCapability = measured;
    let capSource = measured !== null ? "measured" : null;
    let capRef = null;
    if (knownCapability === null) {
      const prev = priorMeasured(measuredModels, e);
      if (prev && Number.isFinite(prev.value)) {
        knownCapability = prev.value;
        capSource = "previous";
        capRef = { version: prev.version || null, at: prev.at || null, probeVersion: prev.probeVersion || null };
      }
    }
    if (knownCapability === null) {
      const prior = priorCapability(priorModels, e);
      if (prior !== null) {
        knownCapability = prior;
        capSource = "prior";
      }
    }
    // Unknown capability is scored at UNKNOWN_CAPABILITY, not dropped from the average.
    const capability = knownCapability === null ? UNKNOWN_CAPABILITY : knownCapability;
    const { perDay, limitFactor, limitKnown, unlimited } = freeLimit(e.provider, e.model);

    // Three equally-weighted factors: performance (stability+speed), capability, limit.
    const performance = PERF_SPLIT.stability * stability + PERF_SPLIT.speed * speedNorm;
    const raw = (performance + capability + limitFactor) / 3;
    // "Base" is the same average with a perfect limit factor (1) — score before the ceiling.
    const baseRaw = (performance + capability + 1) / 3;

    e.stability = round(stability);
    e.speedNorm = round(speedNorm);
    e.capability = knownCapability === null ? null : round(knownCapability);
    e.capabilityUsed = round(capability);
    e.capabilitySource = capSource;
    e.capabilityRef = capRef;
    e.performance = round(performance);
    e.stabilityScore = round(stability);
    e.speedScore = round(speedNorm);
    e.capabilityScore = round(capability);
    e.limitScore = round(limitFactor);
    e.limitPerDay = perDay;
    e.limitFactor = limitFactor;
    e.limitUnlimited = unlimited;
    e.limitAssumed = !limitKnown && !unlimited;
    e.rankScoreBase = Math.round(100 * baseRaw);
    e.rankScore = Math.round(100 * raw);
    e.scoreComplete = knownCapability !== null;
    e.specialized = Boolean(e.specialized);
    // Derived from the raw attempts every time, so reused runs never show a stale reason.
    if (e.status !== "ok") e.blockedReason = classifyBlock(e);
  }

  const rankable = entries.filter((e) => !e.specialized && e.status === "ok");
  rankable.sort((a, b) => b.rankScore - a.rankScore || b.stability - a.stability || (a.latencyMs ?? 1e9) - (b.latencyMs ?? 1e9));
  rankable.forEach((e, i) => (e.rank = i + 1));
  for (const e of entries.filter((x) => x.specialized || x.status !== "ok")) e.rank = null;
  return entries;
}

const round = (n) => Math.round(n * 1000) / 1000;

export function classifyBlock(entry) {
  const attempts = entry.t0?.attemptsList || [];
  // Nothing was probed (no key, no discovered models): keep the earlier, specific reason.
  if (!attempts.length) return entry.blockedReason || entry.error || "تست نشد";
  const statuses = attempts.map((a) => a.status).filter(Boolean);
  const errs = (entry.t0?.attemptsList || []).map((a) => a.error || "").join(" ");
  if (/client_not_allowed/i.test(errs)) return "403 — فقط کلاینت‌های برنامه‌نویسی مجازند (client-gated)";
  if (statuses.includes(401)) return "401 — کلید نامعتبر/غیرمجاز";
  if (statuses.includes(402)) return "402 — نیاز به اعتبار/پرداخت";
  if (statuses.includes(403)) return "403 — دسترسی ممنوع";
  if (statuses.includes(429)) return "429 — محدودیت ظرفیت/نرخ";
  if (/timeout|aborted|network|hang/i.test(errs)) return "timeout/شبکه";
  // CLI transports report their exit code in `status`; that is not an HTTP code.
  const cliExit = statuses.find((s) => s < 100);
  if (cliExit !== undefined) {
    const msg = errs.replace(/\s+/g, " ").trim().slice(0, 140);
    return msg ? `CLI exit ${cliExit} — ${msg}` : `CLI exit ${cliExit}`;
  }
  if (statuses.length) return `HTTP ${statuses[0]}`;
  return "پاسخ نداد";
}
