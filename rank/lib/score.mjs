// Ranking: speed + stability first, capability second.
import { priorCapability } from "./capability.mjs";

export const W = { stability: 0.55, speed: 0.25, capability: 0.2 };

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
    e.rankScore = Math.round((100 * raw) / wSum);
    e.scoreComplete = capability !== null;
    e.specialized = Boolean(e.specialized);
    // Derived from the raw attempts every time, so reused runs never show a stale reason.
    if (e.status !== "ok") e.blockedReason = classifyBlock(e);
  }

  const rankable = entries.filter((e) => !e.specialized);
  rankable.sort((a, b) => b.rankScore - a.rankScore || b.stability - a.stability || (a.latencyMs ?? 1e9) - (b.latencyMs ?? 1e9));
  rankable.forEach((e, i) => (e.rank = i + 1));
  for (const e of entries.filter((x) => x.specialized)) e.rank = null;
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
