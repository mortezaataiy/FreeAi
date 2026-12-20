// Ranking: speed + stability first, capability second, free-tier ceiling as a multiplier.
import { readFileSync } from "node:fs";
import { priorCapability } from "./capability.mjs";

export const W = { stability: 0.55, speed: 0.25, capability: 0.2 };

/**
 * The free-tier ceiling is part of the score. A model that answers well but allows
 * only 100 requests a day is not usable as a daily driver, so its score is multiplied
 * by a step factor. Documented in AGENTS.md §5 — change the table and the doc together.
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
 * A quota that nobody published is not unlimited. Assume a generous but finite cap
 * and score it like any other: 1,000 requests a day. It clears the 500 step, so the
 * factor is 0.85 — the table still says the real quota is not announced, and the
 * factor carries `~` to show it is an assumption, not a published number.
 */
export const ASSUMED_UNKNOWN_PER_DAY = 1000;

/**
 * Requests per day that a provider/model really gives for free.
 * `modelLimits` (per model) wins over `limitPerDay` (per provider).
 * `limitKnown: false` means the number is the assumption above, not a document.
 * `limitUnlimited: true` on a provider is an explicit exception (TokenRouter):
 * the quota column still says "نامشخص", but the score gets no penalty (factor 1).
 */
export function freeLimit(providerId, model) {
  const p = PROVIDERS[providerId];
  if (p?.limitUnlimited === true) {
    return { perDay: null, limitFactor: 1, limitKnown: false, unlimited: true };
  }
  const documented = p?.modelLimits?.[model] ?? p?.limitPerDay ?? null;
  const limitKnown = Number.isFinite(documented);
  const perDay = limitKnown ? documented : ASSUMED_UNKNOWN_PER_DAY;
  const limitFactor = LIMIT_STEPS.find(([min]) => perDay >= min)[1];
  return { perDay, limitFactor, limitKnown, unlimited: false };
}

/**
 * capability = T2 measured in this run, else the prior-research table (quick mode).
 * `capabilitySource` says which one was used, so the output never lies about it.
 */
export function rankEntries(entries, { priorModels = null } = {}) {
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
    const prior = measured === null ? priorCapability(priorModels, e) : null;
    const capability = measured ?? prior;

    const wSum = capability === null ? W.stability + W.speed : W.stability + W.speed + W.capability;
    const raw = W.stability * stability + W.speed * speedNorm + (capability === null ? 0 : W.capability * capability);
    e.stability = round(stability);
    e.speedNorm = round(speedNorm);
    e.capability = capability === null ? null : round(capability);
    e.capabilitySource = measured !== null ? "measured" : prior !== null ? "prior" : null;
    const { perDay, limitFactor, limitKnown, unlimited } = freeLimit(e.provider, e.model);
    e.limitPerDay = perDay;
    e.limitFactor = limitFactor;
    e.limitUnlimited = unlimited;
    e.limitAssumed = !limitKnown && !unlimited;
    e.rankScoreBase = Math.round((100 * raw) / wSum);
    e.rankScore = Math.round(((100 * raw) / wSum) * limitFactor);
    e.scoreComplete = capability !== null;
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
