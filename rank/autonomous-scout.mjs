#!/usr/bin/env node
// Autonomous scout: summarizes newly discovered free models, providers needing
// API keys (env var names only, never values), and recent health/context issues.
// Safe by design: only writes rank/state/scout-report.{md,json} and never
// modifies code or prints secrets.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const stateDir = join(HERE, "state");
mkdirSync(stateDir, { recursive: true });

const readJson = (p, fallback = null) => {
  try {
    return existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : fallback;
  } catch {
    return fallback;
  }
};

const latest = readJson(join(stateDir, "latest.json"), {});
const version = latest?.version || null;
const versionDir = version ? join(HERE, "versions", version) : null;
const modelsData = versionDir ? readJson(join(versionDir, "models.json"), { entries: [] }) : { entries: [] };
const radarData = versionDir ? readJson(join(versionDir, "radar.json"), {}) : {};
const providersCfg = readJson(join(HERE, "providers.json"), { providers: [] });

const entries = Array.isArray(modelsData.entries) ? modelsData.entries : [];
const okEntries = entries.filter((e) => e.status === "ok" && !e.specialized);
const blockedEntries = entries.filter((e) => e.status === "blocked");

const missingKeyProviders = (providersCfg.providers || [])
  .filter((p) => p.keyEnv && !process.env[p.keyEnv] && !process.env[p.keyEnv.toUpperCase()])
  .map((p) => ({
    id: p.id,
    name: p.name || p.id,
    keyEnv: p.keyEnv,
    baseUrl: p.baseUrl || null,
  }));

const newModels = [];
const radarSources = Array.isArray(radarData?.sources) ? radarData.sources : [];
for (const s of radarSources) {
  for (const m of s.newModels || []) {
    newModels.push({
      source: s.id || s.name || "radar",
      model: typeof m === "string" ? m : m.id || m.model || JSON.stringify(m),
      needsKey: Boolean(s.keyEnv),
      keyEnv: s.keyEnv || null,
    });
  }
}

const topContext = okEntries
  .filter((e) => e.context?.passed)
  .sort((a, b) => (b.context.verifiedTokens || 0) - (a.context.verifiedTokens || 0))
  .slice(0, 10)
  .map((e) => ({
    id: `${e.provider}/${e.model}`,
    declaredTokens: e.context.declaredTokens ?? e.contextDeclared ?? null,
    verifiedTokens: e.context.verifiedTokens ?? e.context.testedTokens ?? null,
    verifiedMs: e.context.verifiedMs ?? null,
  }));

async function fetchJson(url, timeoutMs = 15000) {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const r = await fetch(url, {
      headers: {
        "User-Agent": "FreeAi-Autonomous-Scout/1.0",
        Accept: "application/json",
      },
      signal: ac.signal,
    });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  } finally {
    clearTimeout(t);
  }
}

async function searchInternet() {
  const webFindings = {
    openrouterFree: [],
    githubRepos: [],
  };

  // 1) OpenRouter public catalog (:free models)
  const orData = await fetchJson("https://openrouter.ai/api/v1/models");
  if (Array.isArray(orData?.data)) {
    webFindings.openrouterFree = orData.data
      .filter((m) => String(m?.id || "").endsWith(":free"))
      .map((m) => ({
        id: m.id,
        contextLength: m.context_length ?? null,
        name: m.name || m.id,
      }))
      .slice(0, 40);
  }

  // 2) GitHub public search for recently updated free LLM API / gateway repos
  const ghUrl =
    "https://api.github.com/search/repositories?q=" +
    encodeURIComponent('"free llm api" OR "free openai api" OR "free ai gateway"') +
    "&sort=updated&order=desc&per_page=10";
  const ghData = await fetchJson(ghUrl);
  if (Array.isArray(ghData?.items)) {
    webFindings.githubRepos = ghData.items.map((r) => ({
      fullName: r.full_name,
      url: r.html_url,
      stars: r.stargazers_count ?? 0,
      updatedAt: r.updated_at || null,
      description: String(r.description || "").slice(0, 120),
    }));
  }

  return webFindings;
}

const webFindings = await searchInternet();

const report = {
  generatedAt: new Date().toISOString(),
  version,
  summary: {
    healthyModels: okEntries.length,
    blockedModels: blockedEntries.length,
    newModelsCount: newModels.length,
    missingKeyProvidersCount: missingKeyProviders.length,
    webOpenRouterFreeCount: webFindings.openrouterFree.length,
    webGithubReposCount: webFindings.githubRepos.length,
  },
  topModels: okEntries.slice(0, 5).map((e) => ({
    id: `${e.provider}/${e.model}`,
    rankScore: e.rankScore,
    limitFactor: e.limitFactor,
  })),
  newModels,
  missingKeyProviders,
  topContext,
  webFindings,
};

writeFileSync(join(stateDir, "scout-report.json"), JSON.stringify(report, null, 2) + "\n", "utf8");

const lines = [
  `# گزارش خودکار رادار و مدل‌های جدید`,
  ``,
  `- **نسخه:** \`${version || "—"}\``,
  `- **زمان تولید:** \`${report.generatedAt}\``,
  `- **مدل‌های سالم:** ${report.summary.healthyModels} | **مسدود/بدون کلید:** ${report.summary.blockedModels}`,
  ``,
  `## ۱) مدل‌های تازه کشف‌شده (${newModels.length})`,
  newModels.length
    ? newModels.slice(0, 40).map((m) => `- \`${m.source}/${m.model}\` — ${m.needsKey ? `نیاز به کلید: \`${m.keyEnv}\`` : "بدون کلید (رایگان)"}`).join("\n")
    : `- در این اجرا مدل تازه‌ای نسبت به نسخهٔ قبل ثبت نشد.`,
  ``,
  `## ۲) منابعی که با اضافه کردن API Key خودکار تست می‌شوند (${missingKeyProviders.length})`,
  missingKeyProviders.length
    ? missingKeyProviders.map((p) => `- **${p.name}** (\`${p.id}\`) → نام متغیر Secret: \`${p.keyEnv}\``).join("\n")
    : `- همهٔ منابع فعال دارای کلید هستند.`,
  ``,
  `## ۳) برترین مدل‌ها از نظر کانتکست تأییدشده`,
  topContext.length
    ? [
        `| مدل | اعلامی | تأییدشده | زمان پاسخ |`,
        `|---|---|---|---|`,
        ...topContext.map(
          (c) => `| \`${c.id}\` | ${c.declaredTokens ?? "—"} | ${c.verifiedTokens ?? "—"} | ${c.verifiedMs != null ? `${Math.round(c.verifiedMs)} ms` : "—"} |`
        ),
      ].join("\n")
    : `- هنوز تست کانتکست تأییدشده‌ای ثبت نشده است.`,
  ``,
  `## ۴) کشفیات تازه از اینترنت — OpenRouter رایگان (${webFindings.openrouterFree.length})`,
  webFindings.openrouterFree.length
    ? webFindings.openrouterFree
        .slice(0, 25)
        .map((m) => `- \`${m.id}\` — کانتکست: ${m.contextLength ?? "—"}`)
        .join("\n")
    : `- پاسخی از OpenRouter دریافت نشد.`,
  ``,
  `## ۵) مخازن تازهٔ گیت‌هاب دربارهٔ API/Gateway رایگان (${webFindings.githubRepos.length})`,
  webFindings.githubRepos.length
    ? webFindings.githubRepos
        .map((r) => `- [${r.fullName}](${r.url}) (⭐ ${r.stars}) — ${r.description || "بدون توضیح"}`)
        .join("\n")
    : `- پاسخی از GitHub Search API دریافت نشد.`,
  ``,
];

writeFileSync(join(stateDir, "scout-report.md"), lines.join("\n"), "utf8");
console.log(
  `scout → version=${version || "none"} · ok=${okEntries.length} · new=${newModels.length} · missingKeys=${missingKeyProviders.length} · webOR=${webFindings.openrouterFree.length} · webGH=${webFindings.githubRepos.length}`
);
