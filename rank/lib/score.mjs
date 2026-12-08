// Ranking: speed + stability first, capability second.
export const W = { stability: 0.55, speed: 0.25, capability: 0.2 };

export function rankEntries(entries) {
  const lat = entries.map((e) => e.latencyMs).filter((n) => Number.isFinite(n) && n > 0);
  const fastest = lat.length ? Math.min(...lat) : null;

  for (const e of entries) {
    const t0Rate = e.t0?.passRate ?? 0;
    const t1Rate = e.t1?.okRate ?? 0;
    const stability = e.t1 ? (t0Rate + t1Rate) / 2 : t0Rate;

    const speedNorm = fastest && e.latencyMs ? Math.min(1, fastest / e.latencyMs) : 0;
    const t2 = e.t2?.total ?? null;

    const wSum = t2 === null ? W.stability + W.speed : W.stability + W.speed + W.capability;
    const raw = W.stability * stability + W.speed * speedNorm + (t2 === null ? 0 : W.capability * t2);
    e.stability = round(stability);
    e.speedNorm = round(speedNorm);
    e.rankScore = Math.round((100 * raw) / wSum);
    e.scoreComplete = t2 !== null;
    e.specialized = Boolean(e.specialized);
  }

  const rankable = entries.filter((e) => !e.specialized);
  rankable.sort((a, b) => b.rankScore - a.rankScore || b.stability - a.stability || (a.latencyMs ?? 1e9) - (b.latencyMs ?? 1e9));
  rankable.forEach((e, i) => (e.rank = i + 1));
  for (const e of entries.filter((x) => x.specialized)) e.rank = null;
  return entries;
}

const round = (n) => Math.round(n * 1000) / 1000;

export function classifyBlock(entry) {
  const statuses = (entry.t0?.attemptsList || []).map((a) => a.status).filter(Boolean);
  const errs = (entry.t0?.attemptsList || []).map((a) => a.error || "").join(" ");
  if (/client_not_allowed/i.test(errs)) return "403 — فقط کلاینت‌های برنامه‌نویسی مجازند (client-gated)";
  if (statuses.includes(401)) return "401 — کلید نامعتبر/غیرمجاز";
  if (statuses.includes(402)) return "402 — نیاز به اعتبار/پرداخت";
  if (statuses.includes(403)) return "403 — دسترسی ممنوع";
  if (statuses.includes(429)) return "429 — محدودیت ظرفیت/نرخ";
  if (/timeout|aborted|network|hang/i.test(errs)) return "timeout/شبکه";
  if (statuses.length) return `HTTP ${statuses[0]}`;
  return "پاسخ نداد";
}
