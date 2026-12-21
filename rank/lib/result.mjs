// Root RESULT.md: the human-facing "latest answer", rewritten by every run.
// Versioned history stays in rank/versions/vNNN/; this file is a moving pointer.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pct = (n) => (n === null || n === undefined ? "—" : `${Math.round(n * 100)}%`);
const tok = (n) => {
  if (!Number.isFinite(n) || n <= 0) return "—";
  if (n >= 1000000) return `${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
  if (n >= 1000) return `${Math.round(n / 1000)}k`;
  return String(Math.round(n));
};
const contextCell = (e) => {
  const c = e.context;
  const decl = c?.declaredTokens ?? e.contextDeclared ?? null;
  if (!c) return decl ? `${tok(decl)} (تست‌نشده)` : "—";
  if (c.passed) {
    const ver = c.verifiedTokens ?? c.testedTokens;
    if (decl && ver && decl > ver * 1.15) return `${tok(decl)} → تأیید ${tok(ver)}`;
    if (decl && c.full === false) return `${tok(decl)} → ${tok(ver)} (ناقص)`;
    return `${tok(decl || ver)} ✓`;
  }
  return `${decl ? tok(decl) + " · " : ""}✗ در ${tok(c.testedTokens)}`;
};
const capSourceLabel = (e) =>
  e.capabilitySource === "measured"
    ? "همین اجرا"
    : e.capabilitySource === "previous"
      ? `اندازه‌گیری ${e.capabilityRef?.version || "نسخهٔ قبل"}`
      : e.capabilitySource === "prior"
        ? "تحقیقات قبلی"
        : "فرض ۰٫۴";

// Provider-level site + free-tier limit come from rank/providers.json.
const PROVIDERS = JSON.parse(readFileSync(new URL("../providers.json", import.meta.url), "utf8"));
const PROVIDER_INFO = Object.fromEntries((PROVIDERS.providers || []).map((p) => [p.id, p]));

function siteCell(providerId) {
  const site = PROVIDER_INFO[providerId]?.site;
  if (!site) return "—";
  try {
    const host = new URL(site).host.replace(/^www\./, "");
    return `[${host}](${site})`;
  } catch {
    return site;
  }
}

function quotaCell(providerId) {
  const q = PROVIDER_INFO[providerId]?.quota;
  return q ? String(q).replace(/\|/g, "\\|") : "—";
}

// `~` means the ceiling is not published, so the factor comes from the assumed cap.
function limitCell(e) {
  if (e.limitFactor === null || e.limitFactor === undefined) return "—";
  return `${e.limitAssumed ? "~" : ""}${e.limitFactor}`;
}

const MODE_LABEL = {
  quick: "بررسی کن (سریع)",
  deep: "بررسی عمیق",
};

const MODE_NOTE = {
  quick:
    "در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.",
  deep:
    "در این حالت قدرت همهٔ مدل‌های سالم با پروب‌های سخت (T2) و محدودیت کانتکست آن‌ها هم در همین اجرا تست و اندازه‌گیری شده است.",
};

export function renderRootResult({ mode, runId, at, entries, meta }) {
  const ranked = entries
    .filter((e) => e.status === "ok" && e.rank !== null && e.rank !== undefined)
    .sort((a, b) => a.rank - b.rank);
  const best = ranked[0];
  const backups = ranked.slice(1, 4);
  const blocked = entries.filter((e) => e.status !== "ok");
  const specialized = entries.filter((e) => e.specialized && e.status === "ok");
  const measured = entries.filter((e) => e.capabilitySource === "measured").length;
  const previous = entries.filter((e) => e.capabilitySource === "previous").length;
  const fromPrior = entries.filter((e) => e.capabilitySource === "prior").length;
  const unlimitedProviders = Object.values(PROVIDER_INFO).filter((p) => p.limitUnlimited).map((p) => p.id);

  const capSource =
    mode === "deep"
      ? `اندازه‌گیری T2 همین اجرا (${measured} مدل)` +
        (previous ? ` + اندازه‌گیری نسخه‌های قبل (${previous} مدل)` : "") +
        (fromPrior ? ` + تحقیقات قبلی (${fromPrior} مدل)` : "")
      : `آخرین اندازه‌گیری T2 (${previous} مدل) + \`rank/capability.json\` (${fromPrior} مدل)`;

  const line = (e) =>
    `${e.provider}/${e.model} — امتیاز ${e.rankScore}٪ = سرعت+پایداری ${Math.round((e.performance ?? 0) * 100)} (پایداری ${pct(e.stability)}، سرعت ${Math.round((e.speedScore ?? e.speedNorm ?? 0) * 100)}) · قدرت ${pct(e.capability)} (${capSourceLabel(e)}) · محدودیت ${Math.round((e.limitScore ?? e.limitFactor ?? 0) * 100)} (ضریب ${limitCell(e)}) · کانتکست ${contextCell(e)} · تأخیر ${e.latencyMs ?? "—"}ms`;

  const rows = ranked
    .map(
      (e, i) =>
        `| ${i + 1} | \`${e.provider}/${e.model}\` | **${e.rankScore}** | ${Math.round((e.performance ?? 0) * 100)} (پایداری ${pct(e.stability)} · سرعت ${Math.round((e.speedScore ?? e.speedNorm ?? 0) * 100)}) | ${pct(e.capability)}${e.capabilitySource === "measured" ? "" : " ٭"} | ${Math.round((e.limitScore ?? e.limitFactor ?? 0) * 100)} (${limitCell(e)}) | ${contextCell(e)} | ${pct(e.t1?.total ?? null)} | ${e.latencyMs ?? "—"} | ${siteCell(e.provider)} | ${quotaCell(e.provider)} |`,
    )
    .join("\n");

  const noCap = ranked.filter((e) => e.capabilitySource === null);

  return `# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در \`rank/versions/vNNN/\` می‌مانند.

- حالت: **${MODE_LABEL[mode] || mode}**
- زمان: ${at}
- runId: \`${runId}\`${meta.sourceRunId && meta.sourceRunId !== runId ? ` (دادهٔ تست از اجرای \`${meta.sourceRunId}\`)` : ""}
- نسخهٔ پروب: \`${meta.probeVersion}\`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: ${capSource}
- checksum \`config.json\`: ${meta.configPresent ? (meta.configUnchanged ? "بدون تغییر ✅" : "تغییر کرد ⚠️") : "فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅"}

${MODE_NOTE[mode] || ""}

## ۱. بهترین
${best ? line(best) : "هیچ مدلی در این اجرا سالم نبود؛ بخش ۴ را ببین."}

## ۲. سه پشتیبان
${backups.length ? backups.map((e, i) => `${i + 1}. ${line(e)}`).join("\n") : "—"}

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
${rows || "| — | — | — | — | — | — | — | — | — | — | — |"}

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
${unlimitedProviders.length ? `>\n> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: ${unlimitedProviders.map((id) => "`" + id + "`").join("، ")}.\n` : ""}
${previous ? `٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: ${ranked.filter((e) => e.capabilitySource === "previous").map((e) => `\`${e.provider}/${e.model}\``).join("، ")}\n` : ""}
${fromPrior ? `٭ قدرت این مدل‌ها از تحقیقات قبلی آمده (` + "`rank/capability.json`" + `): ${ranked.filter((e) => e.capabilitySource === "prior").map((e) => `\`${e.provider}/${e.model}\``).join("، ")}\n` : ""}
${noCap.length ? `> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: ${noCap
    .map((e) => `\`${e.provider}/${e.model}\``)
    .join("، ")}\n` : ""}
${specialized.length ? `> فقط-ابزار (\`specialized\`، برای چت آزاد مناسب نیست): ${specialized.map((e) => `\`${e.provider}/${e.model}\``).join("، ")}\n` : ""}
## ۴. مسدود / تست‌نشده
${blocked.length ? blocked.map((e) => `- \`${e.provider}/${e.model}\` — ${e.blockedReason || e.error || "نامشخص"}`).join("\n") : "- موردی نیست."}
${renderRadar(meta.radar)}
---

اگر بررسی عمیق خواستی: \`node rank/run.mjs --mode=deep --emit\` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
`;
}

function renderRadar(radar) {
  if (!radar) return "";
  const newModels = radar.newModels || [];
  const sources = radar.sources || [];
  const lines = ["", "## ۵. رادار مدل‌های رایگان", ""];
  lines.push(
    `- مدل رایگان تازه در این اجرا: ${newModels.length ? newModels.map((n) => `\`${n.provider || n.sourceId}/${n.id}\``).join("، ") : "موردی نیست"}`,
  );
  if (sources.length) {
    lines.push(
      "- کاتالوگ‌های بیرونی: " +
        sources
          .map((s) => `${s.label}: ${s.freeCount} رایگان از ${s.listed}${s.error ? ` (${s.error.slice(0, 60)})` : ""}`)
          .join(" · "),
    );
  }
  return lines.join("\n") + "\n";
}

export function writeRootResult({ root, ...rest }) {
  const path = join(root, "RESULT.md");
  writeFileSync(path, renderRootResult(rest), "utf8");
  return path;
}
