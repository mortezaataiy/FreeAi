// Root RESULT.md: the human-facing "latest answer", rewritten by every run.
// Versioned history stays in rank/versions/vNNN/; this file is a moving pointer.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pct = (n) => (n === null || n === undefined ? "—" : `${Math.round(n * 100)}%`);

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
    "در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.",
  deep:
    "در این حالت قدرت مدل‌ها هم همین‌جا با پروب‌های سخت (T2) اندازه‌گیری شده و جای عدد تحقیقات قبلی را گرفته است.",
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
  const fromPrior = entries.filter((e) => e.capabilitySource === "prior").length;
  const unlimitedProviders = Object.values(PROVIDER_INFO).filter((p) => p.limitUnlimited).map((p) => p.id);

  const capSource =
    mode === "deep"
      ? `اندازه‌گیری T2 همین اجرا (${measured} مدل)` + (fromPrior ? ` + تحقیقات قبلی برای ${fromPrior} مدل` : "")
      : `\`rank/capability.json\` — ${meta.capability?.probeVersion || "hard@"} · ${meta.capability?.measuredAt || "—"} (${fromPrior} مدل)`;

  const line = (e) =>
    `${e.provider}/${e.model} — امتیاز ${e.rankScore}٪، پایداری ${pct(e.stability)}، تأخیر ${e.latencyMs ?? "—"}ms، قدرت ${pct(e.capability)}` +
    (e.capabilitySource === "prior" ? " (تحقیقات قبلی)" : e.capabilitySource === "measured" ? " (همین اجرا)" : "");

  const rows = ranked
    .map(
      (e, i) =>
        `| ${i + 1} | \`${e.provider}/${e.model}\` | ${e.rankScore} | ${pct(e.stability)} | ${e.latencyMs ?? "—"} | ${pct(e.t1?.total ?? null)} | ${pct(e.capability)}${e.capabilitySource === "prior" ? " ٭" : ""} | ${limitCell(e)} | ${siteCell(e.provider)} | ${quotaCell(e.provider)} |`,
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
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
${rows || "| — | — | — | — | — | — | — | — | — | — |"}

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است. «~» یعنی سقف روزانه‌اش اعلام نشده و ضریب ۱ (بدون جریمه؛ ممکن است نامحدود
> باشد) اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
${unlimitedProviders.length ? `>\n> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: ${unlimitedProviders.map((id) => "`" + id + "`").join("، ")}.\n` : ""}
${fromPrior ? `٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (` + "`rank/capability.json`" + `) و در همین اجرا اندازه‌گیری نشده.\n` : ""}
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
