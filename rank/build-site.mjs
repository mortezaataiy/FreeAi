#!/usr/bin/env node
// Builds the static GitHub Pages site:
//   index.html      public live dashboard (ranking, radar, rate limits, history)
//   admin/index.html token checklist + exact instructions (never prints values)
//   data/*.json     machine-readable copies of the same data
// Reads the newest rank/versions/vNNN (or --version=), with automatic fallback
// to the newest parseable version when a run failed halfway.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv, envValue } from "./lib/env.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "..");
const args = process.argv.slice(2);
const arg = (name, def = null) => {
  const hit = args.find((a) => a === `--${name}` || a.startsWith(`--${name}=`));
  if (!hit) return def;
  const eq = hit.indexOf("=");
  return eq === -1 ? true : hit.slice(eq + 1);
};
const outDir = resolve(ROOT, String(arg("out", "site")));
const requestedVersion = typeof arg("version") === "string" ? arg("version") : null;
const env = loadEnv(ROOT);

const providersCfg = JSON.parse(readFileSync(join(HERE, "providers.json"), "utf8"));
const activeProviders = providersCfg.providers || [];
const disabledProviders = providersCfg.disabled || [];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pct = (n) => (n === null || n === undefined || !Number.isFinite(Number(n)) ? "—" : `${Math.round(Number(n) * 100)}%`);
const fmtMs = (n) => (n === null || n === undefined || !Number.isFinite(Number(n)) ? "—" : `${Math.round(Number(n))} ms`);
const fmtNum = (n, d = 0) => {
  if (n === null || n === undefined || !Number.isFinite(Number(n))) return "—";
  try {
    return Number(n).toLocaleString("fa-IR", { maximumFractionDigits: d });
  } catch {
    return String(Math.round(Number(n) * 10 ** d) / 10 ** d);
  }
};
const fmtTime = (iso) => {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Tehran" }).format(new Date(iso));
  } catch {
    return String(iso);
  }
};
const repoBase = process.env.GITHUB_REPOSITORY
  ? `https://github.com/${process.env.GITHUB_REPOSITORY}`
  : "https://github.com/mortezaataiy/FreeAi";
const secretsUrl = `${repoBase}/settings/secrets/actions`;
const runUrl =
  process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
    ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
    : null;
const benchStatus = process.env.BENCH_STATUS;
const benchOk = benchStatus === undefined || benchStatus === null || benchStatus === "" || String(benchStatus) === "0";

// ---- load the newest valid version (fallback across broken/old versions) ----
const versionsDir = join(HERE, "versions");
const versionDirs = existsSync(versionsDir)
  ? readdirSync(versionsDir)
      .filter((d) => /^v\d{3,}$/.test(d))
      .sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)))
  : [];
const loadVersion = (name) => {
  const dir = join(versionsDir, name);
  const mp = join(dir, "models.json");
  if (!existsSync(mp)) return null;
  try {
    const models = JSON.parse(readFileSync(mp, "utf8"));
    if (!Array.isArray(models.entries)) return null;
    let config = null;
    let radar = null;
    try {
      if (existsSync(join(dir, "config.json"))) config = JSON.parse(readFileSync(join(dir, "config.json"), "utf8"));
    } catch {}
    try {
      if (existsSync(join(dir, "radar.json"))) radar = JSON.parse(readFileSync(join(dir, "radar.json"), "utf8"));
    } catch {}
    return { name, models, config, radar };
  } catch {
    return null;
  }
};

let chosen = null;
if (requestedVersion) {
  chosen = loadVersion(requestedVersion);
} else {
  const candidates = [];
  try {
    const latest = JSON.parse(readFileSync(join(HERE, "state", "latest.json"), "utf8"));
    if (latest?.version) candidates.push(latest.version);
  } catch {}
  for (const v of [...versionDirs].reverse()) if (!candidates.includes(v)) candidates.push(v);
  for (const v of candidates) {
    chosen = loadVersion(v);
    if (chosen) break;
  }
}
const versionName = chosen?.name || null;
const data = chosen?.models || { entries: [] };
const entries = Array.isArray(data.entries) ? data.entries : [];
const latestRadar =
  chosen?.radar ||
  (() => {
    for (const v of [...versionDirs].reverse()) {
      try {
        const p = join(versionsDir, v, "radar.json");
        if (existsSync(p)) return { ...JSON.parse(readFileSync(p, "utf8")), carriedFrom: v };
      } catch {}
    }
    return null;
  })();

const builtAt = new Date().toISOString();
const ranked = entries
  .filter((e) => e.status === "ok" && e.rank !== null && e.rank !== undefined)
  .sort((a, b) => a.rank - b.rank);
const blocked = entries.filter((e) => e.status !== "ok");
const specialized = entries.filter((e) => e.specialized && e.status === "ok");
const providerById = Object.fromEntries(activeProviders.map((p) => [p.id, p]));

// ---- history from committed versions ----------------------------------------
const historyAll = [];
for (const v of versionDirs.slice(-80)) {
  const x = loadVersion(v);
  if (!x) continue;
  const es = x.models.entries || [];
  const ok = es.filter((e) => e.status === "ok" && Number.isFinite(Number(e.rankScore))).sort((a, b) => (a.rank ?? 1e9) - (b.rank ?? 1e9));
  const top = ok[0];
  historyAll.push({
    version: v,
    runId: x.models.runId || null,
    generatedAt: x.models.generatedAt || null,
    mode: x.models.mode || null,
    total: es.length,
    ok: ok.length,
    blocked: es.length - ok.length,
    topModel: top ? `${top.provider}/${top.model}` : null,
    topScore: top ? top.rankScore : null,
    topLatencyMs: top ? top.latencyMs ?? null : null,
    topCapability: top ? top.capability ?? null : null,
  });
}
const historyAsc = historyAll.slice().sort((a, b) => Number(a.version.slice(1)) - Number(b.version.slice(1)));
const historyNewest = historyAll.slice().reverse();

// ---- rate limit observations -----------------------------------------------
function observedForProvider(id) {
  const rows = entries.filter((e) => e.provider === id);
  const headers = {};
  const statuses = new Set();
  const retryAfter = new Set();
  let throttled = 0;
  for (const e of rows) {
    const rl = e.rateLimit;
    if (!rl) continue;
    for (const [k, v] of Object.entries(rl.headers || {})) if (v !== undefined && v !== null && v !== "") headers[k] = String(v);
    for (const s of rl.statuses || []) statuses.add(s);
    if (rl.throttled) throttled += Number(rl.throttled) || 0;
    if (rl.retryAfter !== null && rl.retryAfter !== undefined && rl.retryAfter !== "") retryAfter.add(String(rl.retryAfter));
  }
  return { headers, statuses: [...statuses], throttled, retryAfter: [...retryAfter] };
}

function observedSummary(e) {
  const rl = e.rateLimit;
  if (!rl) return { short: "—", title: "" };
  const h = rl.headers || {};
  const pairs = Object.entries(h).filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "");
  const limPair = pairs.find(([k]) => /limit/i.test(k) && /request/i.test(k)) || pairs.find(([k]) => /^x-ratelimit-limit$|^ratelimit-limit$/i.test(k)) || pairs.find(([k]) => /limit/i.test(k));
  const remPair = pairs.find(([k]) => /remaining/i.test(k) && /request/i.test(k)) || pairs.find(([k]) => /remaining/i.test(k));
  const retry = rl.retryAfter ?? h["retry-after"] ?? null;
  const bits = [];
  if (limPair) bits.push(`limit ${limPair[1]}`);
  if (remPair) bits.push(`remaining ${remPair[1]}`);
  if (rl.throttled) bits.push(`429×${rl.throttled}`);
  if (retry !== null && retry !== undefined && retry !== "") bits.push(`retry-after ${retry}s`);
  if (!bits.length && pairs.length) bits.push(pairs[0][0].replace(/^x-/i, "") + " " + pairs[0][1]);
  return {
    short: bits.length ? bits.join(" · ") : "—",
    title: pairs.map(([k, v]) => `${k}: ${v}`).join("\n") + (rl.statuses?.length ? `\nstatuses: ${rl.statuses.join(",")}` : ""),
  };
}

const providerLimits = activeProviders.map((p) => {
  const obs = observedForProvider(p.id);
  return {
    id: p.id,
    label: p.label || p.id,
    site: p.site || null,
    quota: p.quota || null,
    limitPerDay: p.limitPerDay ?? null,
    modelLimits: p.modelLimits || null,
    limitUnlimited: Boolean(p.limitUnlimited),
    observed: obs,
  };
});

// ---- admin token checklist (names and booleans only, never values) ----------
const keyPresent = (name) => (name ? Boolean(envValue(env, name)) : true);
const secretNameFor = (keyEnv) => (keyEnv === "tokenharbor_API_KEY" ? "TOKENHARBOR_API_KEY" : keyEnv);
const providerState = (id) => {
  const rows = entries.filter((e) => e.provider === id);
  const okRows = rows.filter((e) => e.status === "ok");
  if (okRows.length) return { state: "ok", text: `سالم — ${okRows.length} مدل پاسخ داد`, detail: "" };
  if (rows.length) {
    const b = rows.find((e) => e.blockedReason || e.error);
    return { state: "blocked", text: "مسدود / خطا", detail: b?.blockedReason || b?.error || "بدون پاسخ" };
  }
  return { state: "untested", text: "در این اجرا تست نشد", detail: "" };
};
const isLocalProvider = (p) => /^https?:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/i.test(String(p.baseUrl || ""));
const activeAdminRows = activeProviders.map((p) => {
  const keyless = Boolean(p.keyless) || !p.keyEnv;
  const localOnly = isLocalProvider(p);
  const keyOk = keyless || keyPresent(p.keyEnv);
  const extraEnv = (p.extraEnv || [])
    .map((e) => (typeof e === "string" ? { name: e } : e || {}))
    .filter((e) => e.name)
    .map((e) => ({
      name: e.name,
      secretName: secretNameFor(e.name),
      present: keyPresent(e.name),
      url: e.url || null,
      note: e.note || null,
    }));
  const missingEnvs = [];
  if (!keyless && !keyPresent(p.keyEnv)) {
    missingEnvs.push({ name: p.keyEnv, secretName: secretNameFor(p.keyEnv), url: p.keyUrl || p.site || null, note: null });
  }
  for (const e of extraEnv) if (!e.present) missingEnvs.push(e);
  const present = keyOk && missingEnvs.length === 0;
  const st = providerState(p.id);
  return {
    id: p.id,
    label: p.label || p.id,
    keyless,
    localOnly,
    keyEnv: p.keyEnv || null,
    secretName: p.keyEnv ? secretNameFor(p.keyEnv) : null,
    aliasNote:
      p.keyEnv === "tokenharbor_API_KEY"
        ? "در GitHub Actions نام secret باید TOKENHARBOR_API_KEY (حروف بزرگ) باشد؛ workflow آن را به tokenharbor_API_KEY نگاشت می‌کند."
        : null,
    keyOk: Boolean(keyOk),
    extraEnv,
    missingEnvs,
    present: Boolean(present),
    state: st.state,
    stateText: st.text,
    stateDetail: st.detail,
    keyUrl: p.keyUrl || p.site || null,
    site: p.site || null,
    quota: p.quota || null,
  };
});
const disabledAdminRows = disabledProviders.map((d) => {
  const keyEnv = d.keyEnv || null;
  return {
    id: d.id,
    keyEnv,
    secretName: keyEnv ? secretNameFor(keyEnv) : null,
    present: keyEnv ? keyPresent(keyEnv) : false,
    reason: d.reason || null,
    keyUrl: d.keyUrl || null,
  };
});
const extraKeys = [
  {
    name: "LITELLM_MASTER_KEY",
    present: keyPresent("LITELLM_MASTER_KEY"),
    note: "در Actions secrets هست ولی هیچ منبعی در rank/providers.json از آن استفاده نمی‌کند (فعلاً غیرلازم).",
  },
];
const missingActive = activeAdminRows.filter((r) => !r.present);
const missingOptional = disabledAdminRows.filter((r) => r.keyEnv && !r.present);
const adminData = {
  generatedAt: builtAt,
  sourceVersion: versionName,
  benchOk,
  benchStatus: benchStatus ?? null,
  runUrl,
  counts: {
    activeProviders: activeAdminRows.length,
    activeKeyed: activeAdminRows.filter((r) => !r.keyless).length,
    activePresent: activeAdminRows.filter((r) => !r.keyless && r.present).length,
    missingActive: missingActive.length,
    disabledPresent: disabledAdminRows.filter((r) => r.present).length,
  },
  active: activeAdminRows,
  disabled: disabledAdminRows,
  extras: extraKeys,
  notes: [
    "وضعیت کلیدها فقط از روی متغیرهای محیطی اجرای جاری محاسبه می‌شود (در Actions: Secrets؛ در اجرای محلی: فایل .env). مقدار هیچ کلیدی ذخیره یا نمایش داده نمی‌شود.",
    "برای GitHub Actions: Settings → Secrets and variables → Actions → New repository secret؛ نام را دقیقاً از ستون «Secret در Actions» بگذار.",
    "برای اجرای محلی: نام متغیر ستون «کلید در .env» را در فایل .env ریشهٔ ریپو بگذار؛ فایل .env هرگز کامیت نمی‌شود.",
    "منابع فعالِ کلیددار به‌محض وجود کلید در .env یا Secrets، در اجرای بعدی خودکار تست می‌شوند؛ نیازی به ویرایش providers.json نیست.",
    "پراوایدرهای محلی (مثل omniroute با آدرس 127.0.0.1) در GitHub Actions قابل تست نیستند.",
  ],
};

// ---- provider metadata helpers ---------------------------------------------
const siteCell = (providerId) => {
  const site = providerById[providerId]?.site;
  if (!site) return "—";
  try {
    const host = new URL(site).host.replace(/^www\./, "");
    return `<a class="site-link" href="${esc(site)}" target="_blank" rel="noopener">${esc(host)}</a>`;
  } catch {
    return esc(site);
  }
};
const limitCell = (e) => {
  if (e.limitFactor === null || e.limitFactor === undefined) return "—";
  return `${e.limitAssumed ? "~" : ""}${e.limitFactor}`;
};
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
const contextMaxMs = (c) => {
  if (!c) return null;
  if (Number.isFinite(c.verifiedMs)) return c.verifiedMs;
  if (c.passed && Array.isArray(c.attempts)) {
    const hit = [...c.attempts].reverse().find((a) => a && a.ok && Number.isFinite(a.ms));
    if (hit) return hit.ms;
  }
  return null;
};
const contextTitle = (e) => {
  const c = e.context;
  if (!c) return e.contextDeclared ? `declared ${e.contextDeclared} (not tested)` : "";
  const bits = [];
  if (c.declaredTokens) bits.push(`declared ${c.declaredTokens} (${c.declaredSource || "spec"})`);
  if (c.verifiedTokens) bits.push(`verified ~${c.verifiedTokens}`);
  const cms = contextMaxMs(c);
  if (Number.isFinite(cms)) bits.push(`response ${Math.round(cms)} ms`);
  if (c.testedTokens && !c.verifiedTokens) bits.push(`tested ~${c.testedTokens}`);
  if (c.at) bits.push(`at ${c.at}`);
  bits.push(c.detail || "");
  return bits.filter(Boolean).join(" · ");
};
const scorePct = (v) => (v === null || v === undefined ? "—" : `${Math.round(Number(v) * 100)}`);
const capSourceLabel = (e) =>
  e.capabilitySource === "measured"
    ? "اندازه‌گیری همین اجرا"
    : e.capabilitySource === "previous"
      ? `اندازه‌گیری ${e.capabilityRef?.version || "نسخهٔ قبل"}`
      : e.capabilitySource === "prior"
        ? "تحقیقات قبلی"
        : "نامعلوم · فرض ۰٫۴";
const quotaCell = (providerId) => {
  const q = providerById[providerId]?.quota;
  return q ? esc(String(q)).replace(/\n/g, " ") : "—";
};

// ---- build HTML -------------------------------------------------------------
const CSS = `
:root{
  --bg:#11120f;--bg2:#151611;--card:#181a14;--card2:#1d1f18;--line:#2b2d24;--line2:#3a3d31;
  --ink:#f2f0e8;--muted:#a3a498;--dim:#77786c;
  --accent:#e8a574;--accent-ink:#1b130c;--teal:#8fd3c1;--yellow:#e7c66b;--lav:#b9a8e8;--blue:#7fb2e5;--pink:#ef9db3;
  --good:#7ed6a5;--warn:#f0bf7a;--bad:#ef8f8f;--soft:#22241c;--radius:18px;--radius-sm:12px;
  --shadow:0 18px 50px rgba(0,0,0,.35);
}
html[data-theme="light"]{
  --bg:#f7f5ef;--bg2:#efede1;--card:#ffffff;--card2:#faf8f1;--line:#e3ded0;--line2:#d2ccb9;
  --ink:#1c1d17;--muted:#5e5f56;--dim:#88897c;
  --accent:#c56a2e;--accent-ink:#fff8f0;--teal:#1f8f7a;--yellow:#a97912;--lav:#6f5bb5;--blue:#2e73b8;--pink:#b84c73;
  --good:#177a4c;--warn:#9a5b08;--bad:#b42318;--soft:#f0ede2;--shadow:0 14px 40px rgba(40,32,10,.08);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
html,body{margin:0;padding:0}
body{
  font-family:Vazirmatn,"Segoe UI",Tahoma,Arial,sans-serif;background:var(--bg);color:var(--ink);
  line-height:1.75;direction:rtl;-webkit-font-smoothing:antialiased;
  background-image:radial-gradient(900px 420px at 85% -10%, rgba(232,165,116,.09), transparent 60%),radial-gradient(700px 380px at 5% 0%, rgba(143,211,193,.06), transparent 60%);
  background-attachment:fixed;
}
a{color:inherit;text-decoration:none}
a:hover{color:var(--accent)}
button{font:inherit}
.num{font-variant-numeric:tabular-nums}
.model{font-family:ui-monospace,SFMono-Regular,"Cascadia Code",Consolas,monospace;direction:ltr;unicode-bidi:isolate;display:inline-block;font-size:.86rem;letter-spacing:-.01em}
.mono{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;direction:ltr;unicode-bidi:isolate;font-variant-numeric:tabular-nums}
.wrap{max-width:1300px;margin:0 auto;padding:0 26px 70px}
.shell{max-width:1300px;margin:0 auto;padding:0 26px}

/* top bar */
.topbar{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--bg) 82%,transparent);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.topbar-in{max-width:1300px;margin:0 auto;padding:0 26px;height:68px;display:flex;align-items:center;gap:18px}
.brand{display:flex;align-items:center;gap:11px;min-width:0}
.logo{width:38px;height:38px;border-radius:12px;background:var(--accent);color:var(--accent-ink);display:grid;place-items:center;flex:0 0 auto}
.logo svg{width:22px;height:22px}
.brand-txt{display:flex;flex-direction:column;line-height:1.25;min-width:0}
.brand-txt b{font-size:.98rem;font-weight:800;white-space:nowrap}
.brand-txt span{font-size:.68rem;color:var(--dim);letter-spacing:.02em}
nav.nav{display:flex;align-items:center;gap:4px;margin-inline-start:14px;flex:1;min-width:0;overflow-x:auto;scrollbar-width:none}
nav.nav::-webkit-scrollbar{display:none}
nav.nav a{padding:7px 11px;border-radius:999px;font-size:.82rem;color:var(--muted);white-space:nowrap}
nav.nav a:hover{color:var(--ink);background:var(--soft)}
.top-actions{display:flex;align-items:center;gap:9px;margin-inline-start:auto}
.icon-btn{width:38px;height:38px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--muted);display:grid;place-items:center;cursor:pointer}
.icon-btn:hover{color:var(--ink);border-color:var(--line2)}
.cta{display:inline-flex;align-items:center;gap:7px;padding:9px 16px;border-radius:999px;background:var(--accent);color:var(--accent-ink);font-weight:700;font-size:.83rem;border:1px solid transparent;transition:transform .15s ease,filter .15s ease}
.cta:hover{color:var(--accent-ink);filter:brightness(1.06);transform:translateY(-1px)}
.ghost{display:inline-flex;align-items:center;gap:6px;padding:9px 16px;border-radius:999px;border:1px solid var(--line2);color:var(--ink);font-weight:600;font-size:.83rem;background:transparent}
.ghost:hover{border-color:var(--accent);color:var(--accent)}

/* legacy header used by admin */
.top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin:22px 0 18px}
.top .brand-txt b,.top h1{font-size:1.25rem;margin:0}
.top nav{display:flex;flex-wrap:wrap;gap:8px}
.top nav a{padding:7px 13px;border:1px solid var(--line);border-radius:999px;font-size:.83rem;color:var(--muted)}
.top nav a:hover{border-color:var(--accent);color:var(--accent)}
.sub{color:var(--muted);font-size:.83rem}

/* hero */
.hero{display:grid;grid-template-columns:1.15fr .85fr;gap:30px;align-items:start;padding:40px 0 30px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 13px;border:1px solid var(--line);border-radius:999px;font-size:.74rem;color:var(--muted);background:var(--card)}
.eyebrow .live{width:7px;height:7px;border-radius:50%;background:var(--good);box-shadow:0 0 0 4px color-mix(in srgb,var(--good) 18%,transparent)}
.hero h1{font-size:clamp(2.05rem,4vw,3.15rem);line-height:1.3;margin:14px 0 12px;font-weight:900;letter-spacing:-.02em}
.hero h1 em{font-style:normal;color:var(--accent)}
.hero .lead{color:var(--muted);font-size:.98rem;max-width:54ch;margin:0 0 18px}
.hero-stats{display:flex;align-items:flex-end;gap:26px;flex-wrap:wrap;margin:18px 0 20px}
.big-stat .v{font-size:clamp(2.7rem,5vw,4.1rem);font-weight:900;line-height:1;letter-spacing:-.03em}
.big-stat .v small{font-size:1rem;font-weight:600;color:var(--dim);letter-spacing:0}
.big-stat .k{font-size:.78rem;color:var(--muted);margin-top:6px}
.mini-stat .v{font-size:1.55rem;font-weight:800;line-height:1.1}
.mini-stat .k{font-size:.74rem;color:var(--dim);margin-top:4px}
.hero-cta{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.hero-meta{margin-top:16px;font-size:.75rem;color:var(--dim)}

.panel{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:22px 22px 18px;box-shadow:var(--shadow)}
.panel-head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px}
.panel-head b{font-size:.95rem}
.panel-head span{font-size:.74rem;color:var(--dim)}
.stack{display:flex;height:12px;border-radius:999px;overflow:hidden;background:var(--soft);gap:2px}
.stack i{display:block;height:100%}
.seg-good{background:var(--teal)}.seg-mid{background:var(--yellow)}.seg-low{background:var(--lav)}.seg-bad{background:var(--bad)}
.legend{list-style:none;margin:16px 0 0;padding:0;display:flex;flex-direction:column;gap:11px}
.legend li{display:grid;grid-template-columns:14px 1fr auto;align-items:center;gap:9px;font-size:.82rem}
.legend .dot{width:9px;height:9px;border-radius:3px}
.legend .bar{grid-column:2 / 4;height:4px;border-radius:999px;background:var(--soft);overflow:hidden;margin-top:-4px}
.legend .bar i{display:block;height:100%;border-radius:999px}
.legend b{font-weight:700}
.legend .c{color:var(--muted);font-variant-numeric:tabular-nums}
.panel-foot{border-top:1px solid var(--line);margin-top:16px;padding-top:12px;font-size:.72rem;color:var(--dim);display:flex;flex-wrap:wrap;gap:4px 12px}

/* sections */
section{margin-top:46px;scroll-margin-top:88px}
.sec-head{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex-wrap:wrap;margin-bottom:14px}
h2.sec{font-size:1.35rem;margin:0;display:flex;align-items:center;gap:10px;font-weight:800;letter-spacing:-.01em}
h2.sec .dot{width:8px;height:8px;border-radius:50%;background:var(--accent);display:inline-block}
.sec-desc{color:var(--muted);font-size:.84rem;margin:0;max-width:78ch}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px 20px}
.card p{margin:.3rem 0}
.soft-card{background:var(--card2)}

/* banners */
.banner{border-radius:var(--radius-sm);padding:12px 16px;margin:12px 0;border:1px solid color-mix(in srgb,var(--warn) 45%,var(--line));background:color-mix(in srgb,var(--warn) 10%,var(--card));color:var(--warn);font-size:.85rem}
.banner.ok{border-color:color-mix(in srgb,var(--good) 40%,var(--line));background:color-mix(in srgb,var(--good) 9%,var(--card));color:var(--good)}
.banner.bad{border-color:color-mix(in srgb,var(--bad) 45%,var(--line));background:color-mix(in srgb,var(--bad) 10%,var(--card));color:var(--bad)}
.alert-card{border-radius:var(--radius);padding:16px 18px;border:1px solid color-mix(in srgb,var(--bad) 40%,var(--line));background:color-mix(in srgb,var(--bad) 8%,var(--card))}
.alert-card.warn{border-color:color-mix(in srgb,var(--warn) 40%,var(--line));background:color-mix(in srgb,var(--warn) 8%,var(--card))}

/* podium */
.podium{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.pcard{position:relative;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px 18px 16px;display:flex;flex-direction:column;gap:8px;overflow:hidden}
.pcard.first{border-color:color-mix(in srgb,var(--accent) 55%,var(--line));background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 9%,var(--card)),var(--card))}
.pcard .rk{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:.72rem;color:var(--dim)}
.rk-badge{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:10px;background:var(--soft);color:var(--muted);font-weight:800;font-size:.8rem}
.pcard.first .rk-badge{background:var(--accent);color:var(--accent-ink)}
.pcard .pmodel{font-weight:800;font-size:.95rem;line-height:1.45}
.pcard .pname{color:var(--muted);font-size:.76rem}
.pcard .pscore{display:flex;align-items:baseline;gap:5px;margin-top:2px}
.pcard .pscore b{font-size:2rem;font-weight:900;line-height:1;letter-spacing:-.02em}
.pcard .pscore span{font-size:.72rem;color:var(--dim)}
.metrics{display:grid;grid-template-columns:1fr 1fr;gap:8px 12px;margin-top:6px}
.metric .k{font-size:.68rem;color:var(--dim)}
.metric .v{font-size:.84rem;font-weight:700;font-variant-numeric:tabular-nums}
.mbar{height:4px;border-radius:999px;background:var(--soft);overflow:hidden;margin-top:4px}
.mbar i{display:block;height:100%;border-radius:999px;background:var(--accent)}
.pcard .foot{margin-top:auto;padding-top:10px;border-top:1px solid var(--line);font-size:.72rem;color:var(--muted)}

/* pills & badges */
.pill{display:inline-flex;align-items:center;gap:4px;padding:3px 9px;border-radius:999px;background:var(--soft);font-size:.7rem;font-weight:600;color:var(--muted);border:1px solid transparent;white-space:nowrap}
.pill.ok{background:color-mix(in srgb,var(--good) 14%,transparent);color:var(--good);border-color:color-mix(in srgb,var(--good) 30%,transparent)}
.pill.warn{background:color-mix(in srgb,var(--warn) 14%,transparent);color:var(--warn);border-color:color-mix(in srgb,var(--warn) 30%,transparent)}
.pill.bad{background:color-mix(in srgb,var(--bad) 14%,transparent);color:var(--bad);border-color:color-mix(in srgb,var(--bad) 30%,transparent)}
.pill.new{background:color-mix(in srgb,var(--lav) 16%,transparent);color:var(--lav);border-color:color-mix(in srgb,var(--lav) 32%,transparent)}
.pbadge{display:inline-grid;place-items:center;width:28px;height:28px;border-radius:9px;font-weight:800;font-size:.74rem;flex:0 0 auto;border:1px solid color-mix(in srgb,var(--pc,var(--accent)) 38%,transparent);background:color-mix(in srgb,var(--pc,var(--accent)) 16%,transparent);color:color-mix(in srgb,var(--pc,var(--accent)) 72%,var(--ink))}
.pwrap{display:flex;align-items:center;gap:10px;min-width:0}
.ptxt{display:flex;flex-direction:column;line-height:1.45;min-width:0}
.ptxt .prov{font-size:.7rem;color:var(--dim)}
.ptxt .mid{font-weight:700;font-size:.86rem}

/* controls + tables */
.controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:12px}
.search{position:relative}
.search svg{position:absolute;inset-inline-start:12px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--dim)}
input[type=search]{padding:10px 36px 10px 14px;border:1px solid var(--line);border-radius:999px;min-width:280px;font:inherit;font-size:.84rem;background:var(--card);color:var(--ink);outline:none}
input[type=search]:focus{border-color:var(--accent)}
input[type=search]::placeholder{color:var(--dim)}
.tablewrap{overflow:auto;border:1px solid var(--line);border-radius:var(--radius);background:var(--card)}
table{border-collapse:collapse;width:100%;font-size:.83rem}
th,td{padding:12px 12px;border-bottom:1px solid var(--line);text-align:right;vertical-align:middle;white-space:nowrap}
th{background:var(--card2);color:var(--dim);font-weight:600;font-size:.72rem;position:sticky;top:0;z-index:2;letter-spacing:.01em}
tr:last-child td{border-bottom:0}
tbody tr{transition:background .12s ease}
tbody tr:hover{background:color-mix(in srgb,var(--ink) 3%,transparent)}
td.wrapcell{white-space:normal;min-width:190px}
.rank-n{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:9px;background:var(--soft);font-weight:800;font-size:.78rem;color:var(--muted);font-variant-numeric:tabular-nums}
tr.r1 .rank-n{background:var(--accent);color:var(--accent-ink)}
tr.r2 .rank-n{background:color-mix(in srgb,var(--ink) 16%,transparent);color:var(--ink)}
tr.r3 .rank-n{background:color-mix(in srgb,var(--accent) 26%,transparent);color:var(--accent)}
.score-cell{display:flex;flex-direction:column;gap:5px;min-width:74px}
.score-cell b{font-size:1.05rem;font-weight:800;line-height:1}
.score-cell .raw{font-size:.66rem;color:var(--dim)}
.score-bar{height:4px;border-radius:999px;background:var(--soft);overflow:hidden}
.score-bar i{display:block;height:100%;border-radius:999px;background:var(--accent)}
.cell-main{font-weight:700;font-variant-numeric:tabular-nums}
.cell-sub{font-size:.68rem;color:var(--dim);font-weight:400;white-space:normal;line-height:1.55;max-width:230px}
.muted{color:var(--muted)}
.dim{color:var(--dim)}
.small{font-size:.78rem}
.tiny{font-size:.7rem}
.code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;direction:ltr;background:var(--soft);padding:2px 7px;border-radius:7px;font-size:.78rem;display:inline-block;border:1px solid var(--line)}
pre{background:#0d0e0b;color:#e8e6dc;padding:14px;border-radius:12px;overflow:auto;direction:ltr;text-align:left;font-size:.8rem;line-height:1.65;border:1px solid var(--line)}
.list{margin:6px 0 0;padding:0;list-style:none}
.list li{padding:9px 0;border-bottom:1px dashed var(--line);font-size:.84rem}
.list li:last-child{border-bottom:0}
.ok-t{color:var(--good);font-weight:700}
.bad-t{color:var(--bad);font-weight:700}
.warn-t{color:var(--warn);font-weight:700}
.grid{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin:14px 0}
.stat .k{color:var(--muted);font-size:.76rem}
.stat .v{font-size:1.45rem;font-weight:800;margin-top:2px;font-variant-numeric:tabular-nums}
.sep{height:1px;background:var(--line);margin:34px 0 0}
.footer{margin-top:42px;color:var(--muted);font-size:.78rem;border-top:1px solid var(--line);padding-top:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:14px}
.footer a{margin-inline-end:12px;color:var(--muted)}
.footer a:hover{color:var(--accent)}
.chart{width:100%;height:auto;background:var(--card);border:1px solid var(--line);border-radius:var(--radius);margin:4px 0 16px;display:block}
details summary{cursor:pointer;color:var(--accent);font-size:.82rem;margin-top:6px}
.two-col{display:grid;grid-template-columns:1.15fr .85fr;gap:16px;align-items:start}
.radar-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:14px}
.site-link{font-size:.78rem;color:var(--muted);border-bottom:1px dashed var(--line)}
.site-link:hover{color:var(--accent);border-color:var(--accent)}
.new-item{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.footer-note{color:var(--dim);font-size:.72rem;margin-top:8px}

@media (max-width:1050px){
  .hero{grid-template-columns:1fr;padding-top:36px}
  .podium{grid-template-columns:repeat(2,1fr)}
  .two-col{grid-template-columns:1fr}
}
@media (max-width:680px){
  .wrap,.shell,.topbar-in{padding-inline:15px}
  .topbar-in{height:60px;gap:8px}
  .brand-txt span{display:none}
  nav.nav{display:none}
  .hero{padding:26px 0 22px}
  .podium{grid-template-columns:1fr}
  th,td{padding:9px 9px}
  input[type=search]{min-width:0;width:100%}
  .search{flex:1}
  .footer{flex-direction:column}
}
`;

const filterScript = `
(function(){
  var root=document.documentElement;
  try{var t=localStorage.getItem('fradar-theme');if(t)root.setAttribute('data-theme',t);}catch(e){}
  var btn=document.getElementById('theme-toggle');
  if(btn)btn.addEventListener('click',function(){
    var next=root.getAttribute('data-theme')==='light'?'dark':'light';
    root.setAttribute('data-theme',next);
    try{localStorage.setItem('fradar-theme',next);}catch(e){}
  });
  var input=document.getElementById('model-filter');
  if(!input) return;
  var rows=Array.prototype.slice.call(document.querySelectorAll('tr[data-search]'));
  var count=document.getElementById('filter-count');
  input.addEventListener('input',function(){
    var q=input.value.trim().toLowerCase();
    var shown=0;
    rows.forEach(function(r){
      var hit=!q||r.getAttribute('data-search').toLowerCase().indexOf(q)!==-1;
      r.style.display=hit?'':'none';
      if(hit) shown++;
    });
    if(count) count.textContent=shown+' / '+rows.length;
  });
})();
`;

function historyChart() {
  const pts = historyAsc.filter((h) => Number.isFinite(Number(h.topScore))).slice(-40);
  if (pts.length < 2) return "";
  const W = 1000;
  const H = 190;
  const padL = 44;
  const padR = 34;
  const padT = 18;
  const padB = 28;
  const minS = Math.max(0, Math.floor(Math.min(...pts.map((p) => Number(p.topScore))) / 10) * 10 - 5);
  const maxS = Math.min(100, Math.ceil(Math.max(...pts.map((p) => Number(p.topScore))) / 10) * 10 + 5);
  const span = Math.max(1, maxS - minS);
  // RTL page: the oldest version sits on the right and time moves leftwards.
  const x = (i) => padR + ((pts.length - 1 - i) * (W - padL - padR)) / (pts.length - 1);
  const y = (s) => padT + ((maxS - s) * (H - padT - padB)) / span;
  const line = pts.map((p, i) => `${x(i).toFixed(1)},${y(Number(p.topScore)).toFixed(1)}`).join(" ");
  const area = `${x(0).toFixed(1)},${(H - padB).toFixed(1)} ${line} ${x(pts.length - 1).toFixed(1)},${(H - padB).toFixed(1)}`;
  const dots = pts
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(Number(p.topScore)).toFixed(1)}" r="3" style="fill:var(--card);stroke:var(--accent)" stroke-width="2"><title>${esc(p.version)} — ${esc(p.topModel || "")} — ${esc(p.topScore)}</title></circle>`,
    )
    .join("");
  const grid = [minS, Math.round((minS + maxS) / 2), maxS]
    .map(
      (s) =>
        `<line x1="${padL}" y1="${y(s).toFixed(1)}" x2="${W - padR}" y2="${y(s).toFixed(1)}" style="stroke:var(--line)" stroke-width="1" stroke-dasharray="3 5"/><text x="${padL - 8}" y="${(y(s) + 4).toFixed(1)}" text-anchor="end" font-size="11" style="fill:var(--dim)">${esc(s)}</text>`,
    )
    .join("");
  const last = pts[pts.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="نمودار امتیاز بهترین مدل در نسخه‌ها">
    <defs><linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" style="stop-color:var(--accent);stop-opacity:.22"/><stop offset="100%" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient></defs>
    ${grid}
    <polygon points="${area}" fill="url(#areaFill)"/>
    <polyline points="${line}" fill="none" style="stroke:var(--accent)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
    <circle cx="${x(pts.length - 1).toFixed(1)}" cy="${y(Number(last.topScore)).toFixed(1)}" r="6" style="fill:var(--accent)" opacity=".22"/>
    <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="11" style="fill:var(--dim)">${esc(pts[0].version)}</text>
    <text x="${padL}" y="${H - 8}" text-anchor="start" font-size="11" style="fill:var(--dim)">${esc(last.version)}</text>
  </svg>`;
}

const PALETTE = ["#e8a574", "#8fd3c1", "#b9a8e8", "#7fb2e5", "#e7c66b", "#ef9db3", "#9ad18b"];
function pcolor(id) {
  let h = 0;
  for (const c of String(id || "?")) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
}
function pbadge(id) {
  const c = pcolor(id);
  const ch = (String(id || "?").trim()[0] || "?").toUpperCase();
  return `<span class="pbadge" style="--pc:${c}">${esc(ch)}</span>`;
}
const mbar = (frac, color) =>
  `<div class="mbar"><i style="width:${Math.max(0, Math.min(100, Math.round((Number(frac) || 0) * 100)))}%;${color ? `background:${color}` : ""}"></i></div>`;
const providerLabel = (id) => {
  const raw = providerById[id]?.label || id;
  return String(raw).replace(/\s*\(.*?\)\s*/g, "").trim() || id;
};

const top = ranked[0];
const backups = ranked.slice(1, 4);
const podium = ranked.slice(0, 4);
const newModels = latestRadar?.newModels || [];
const radarSources = latestRadar?.sources || [];
const radarProviders = latestRadar?.providers || [];

const stabilityBuckets = {
  stable: ranked.filter((e) => Number(e.stability) >= 0.9).length,
  mid: ranked.filter((e) => Number(e.stability) >= 0.6 && Number(e.stability) < 0.9).length,
  low: ranked.filter((e) => Number(e.stability) < 0.6).length,
  blocked: blocked.length,
};
const distTotal = Math.max(1, stabilityBuckets.stable + stabilityBuckets.mid + stabilityBuckets.low + stabilityBuckets.blocked);
const segPct = (n) => `${((n / distTotal) * 100).toFixed(2)}%`;
const legendRows = [
  { label: "پایدار (≥ ۹۰٪)", n: stabilityBuckets.stable, color: "var(--teal)", cls: "seg-good" },
  { label: "نسبتاً پایدار (۶۰–۹۰٪)", n: stabilityBuckets.mid, color: "var(--yellow)", cls: "seg-mid" },
  { label: "ناپایدار (< ۶۰٪)", n: stabilityBuckets.low, color: "var(--lav)", cls: "seg-low" },
  { label: "مسدود / خطا", n: stabilityBuckets.blocked, color: "var(--bad)", cls: "seg-bad" },
];
const distBar = legendRows
  .filter((r) => r.n > 0)
  .map((r) => `<i class="${r.cls}" style="width:${segPct(r.n)}"></i>`)
  .join("");
const legendHtml = legendRows
  .map(
    (r) => `<li>
      <span class="dot" style="background:${r.color}"></span>
      <span>${esc(r.label)}</span>
      <span class="c">${esc(fmtNum(r.n, 0))}</span>
      <span class="bar"><i style="width:${segPct(r.n)};background:${r.color}"></i></span>
    </li>`,
  )
  .join("");

const podiumHtml = podium
  .map((e, i) => {
    const capSrc = capSourceLabel(e);
    return `<article class="pcard${i === 0 ? " first" : ""}">
      <div class="rk">
        <span class="rk-badge">${esc(e.rank)}</span>
        <span>${i === 0 ? "بهترین انتخاب امروز" : `پشتیبان ${esc(fmtNum(i, 0))}`}</span>
      </div>
      <div class="pwrap">${pbadge(e.provider)}<div class="ptxt"><span class="prov">${esc(providerLabel(e.provider))}${e.specialized ? " · فقط‌ابزار" : ""}</span><span class="model mid">${esc(e.model)}</span></div></div>
      <div class="pscore"><b>${esc(e.rankScore)}</b><span>از ۱۰۰</span><span style="margin-inline-start:auto" class="tiny dim">خام ${esc(e.rankScoreBase ?? "—")}</span></div>
      <div class="metrics">
        <div class="metric"><div class="k">سرعت + پایداری</div><div class="v">${esc(scorePct(e.performance))}</div><div class="tiny dim">پایداری ${esc(pct(e.stability))} · سرعت ${esc(scorePct(e.speedScore ?? e.speedNorm))}</div>${mbar(e.performance ?? 0)}</div>
        <div class="metric"><div class="k">قدرت</div><div class="v">${e.capability === null || e.capability === undefined ? "—" : esc(pct(e.capability))}</div><div class="tiny dim">${esc(capSrc)}</div>${mbar(e.capabilityUsed ?? e.capability ?? 0)}</div>
        <div class="metric"><div class="k">محدودیت</div><div class="v">${esc(scorePct(e.limitScore ?? e.limitFactor))}</div><div class="tiny dim">ضریب ${esc(limitCell(e))}</div>${mbar(e.limitFactor ?? 0)}</div>
        <div class="metric"><div class="k">کانتکست</div><div class="v" style="font-size:1rem">${esc(contextCell(e))}</div><div class="tiny dim">${esc(fmtMs(e.latencyMs))} · T1 ${esc(pct(e.t1?.total))}</div></div>
      </div>
      <div class="foot">سایت منبع: ${siteCell(e.provider)}</div>
    </article>`;
  })
  .join("");

const rankingRows = ranked
  .map((e) => {
    const obs = observedSummary(e);
    const search = `${e.provider}/${e.model} ${providerById[e.provider]?.label || ""}`.toLowerCase();
    const capSrc = capSourceLabel(e);
    return `<tr class="${e.rank <= 3 ? `r${e.rank}` : ""}" data-search="${esc(search)}">
      <td><span class="rank-n">${esc(e.rank)}</span></td>
      <td class="wrapcell"><div class="pwrap">${pbadge(e.provider)}<div class="ptxt"><span class="prov">${esc(providerLabel(e.provider))}${e.specialized ? ' <span class="pill warn">فقط‌ابزار</span>' : ""}</span><span class="model mid">${esc(e.model)}</span><span class="tiny">${siteCell(e.provider)}</span></div></div></td>
      <td><div class="score-cell"><b>${esc(e.rankScore)}</b><div class="score-bar"><i style="width:${Math.max(0, Math.min(100, Number(e.rankScore) || 0))}%"></i></div><span class="raw">خام ${esc(e.rankScoreBase ?? "—")}</span></div></td>
      <td><div class="cell-main">${esc(scorePct(e.performance))}</div><div class="cell-sub">پایداری ${esc(pct(e.stability))} · سرعت ${esc(scorePct(e.speedScore ?? e.speedNorm))}</div>${mbar(e.performance ?? 0)}</td>
      <td><div class="cell-main">${e.capability === null || e.capability === undefined ? "—" : esc(pct(e.capability))}</div><div class="cell-sub">${esc(capSrc)}</div>${mbar(e.capabilityUsed ?? e.capability ?? 0)}</td>
      <td><div class="cell-main">${esc(scorePct(e.limitScore ?? e.limitFactor))}</div><div class="cell-sub">ضریب ${esc(limitCell(e))} · ${esc(obs.short)}</div>${mbar(e.limitFactor ?? 0)}</td>
      <td><div class="cell-main">${esc(contextCell(e))}</div><div class="cell-sub" title="${esc(contextTitle(e))}">${e.context?.passed === false ? "ناموفق" : e.context?.passed ? (e.context?.full === false ? "جزئی" : "تأییدشده") : e.contextDeclared ? "تست‌نشده" : "—"}</div></td>
      <td><div class="cell-main">${esc(pct(e.t1?.total))}</div><div class="cell-sub">T1 · ${esc(fmtMs(e.latencyMs))}</div></td>
      <td>${e.rateLimit?.statuses?.includes(429) ? '<span class="pill warn">429</span>' : '<span class="pill ok">سالم</span>'}</td>
    </tr>`;
  })
  .join("");

const isTransientRate = (e) => /^429\b/.test(String(e.blockedReason || ""));
const blockedRows = blocked
  .map(
    (e) => `<tr>
      <td class="wrapcell"><div class="pwrap">${pbadge(e.provider)}<div class="ptxt"><span class="prov">${esc(providerLabel(e.provider))}</span><span class="model mid">${esc(e.model)}</span></div></div></td>
      <td class="wrapcell"><span class="pill ${isTransientRate(e) ? "warn" : "bad"}">${isTransientRate(e) ? "محدودیت موقت" : "مسدود"}</span> <span class="small">${esc(e.blockedReason || e.error || "نامشخص")}</span></td>
      <td><span class="mono">${esc(e.t0 ? `${e.t0.passes}/${e.t0.attempts}` : "—")}</span></td>
      <td><span class="mono">${esc(fmtMs(e.latencyMs))}</span></td>
    </tr>`,
  )
  .join("");

const radarProviderRows = radarProviders
  .map(
    (p) => `<tr>
      <td><span class="model">${esc(p.provider)}</span></td>
      <td>${esc(p.source || "—")}</td>
      <td>${esc(fmtNum(p.listed, 0))}</td>
      <td>${esc(fmtNum(p.freeCount, 0))}</td>
      <td>${esc(fmtNum((p.tested || []).length, 0))}</td>
      <td>${(p.newIds || []).length ? `<span class="pill new">${esc(fmtNum(p.newIds.length, 0))} تازه</span> <span class="small muted">${esc((p.newIds || []).slice(0, 6).join(", "))}${(p.newIds || []).length > 6 ? "…" : ""}</span>` : "—"}</td>
      <td class="wrapcell muted small">${esc(p.error || "—")}</td>
    </tr>`,
  )
  .join("");

const radarSourceCards = radarSources
  .map(
    (s) => `<div class="card">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:center">
        <b>${esc(s.label || s.id)}</b>
        ${s.error ? '<span class="pill bad">خطا</span>' : `<span class="pill ok">${esc(fmtNum(s.freeCount, 0))} رایگان</span>`}
      </div>
      <p class="small muted">${esc(fmtNum(s.listed, 0))} مدل در کاتالوگ · ${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">کاتالوگ</a>` : ""}</p>
      ${(s.newIds || []).length ? `<p class="small"><span class="pill new">${esc(fmtNum(s.newIds.length, 0))} مدل تازه</span> <span class="model">${esc((s.newIds || []).slice(0, 5).join(", "))}</span></p>` : ""}
      ${s.baseline ? '<p class="small muted">خط پایهٔ اولین اسکن؛ تازه‌ها از اجرای بعد مشخص می‌شوند.</p>' : ""}
      <p class="small">${s.keyEnv ? (s.hasKey ? `<span class="ok-t">کلید ${esc(s.keyEnv)} موجود است</span>` : `<span class="warn-t">برای تست مدل‌ها کلید ${esc(s.keyEnv)} لازم است</span>${s.keyUrl ? ` — <a href="${esc(s.keyUrl)}" target="_blank" rel="noopener">دریافت کلید</a>` : ""}`) : "بدون کلید"}</p>
      ${s.error ? `<p class="small muted">${esc(s.error)}</p>` : ""}
    </div>`,
  )
  .join("");

const newModelsHtml = newModels.length
  ? `<div class="list">${newModels
      .map(
        (n) => `<li>
          <span class="pill new">تازه</span>
          <span class="model">${esc(n.provider || n.sourceId)}/${esc(n.id)}</span>
          ${n.origin === "provider" ? (n.tested ? '<span class="pill ok">در این اجرا تست شد</span>' : '<span class="pill warn">در این اجرا تست نشد</span>') : `<span class="pill warn">کاتالوگ بیرونی${n.keyEnv ? ` · برای تست ${esc(n.keyEnv)}` : ""}</span>`}
        </li>`,
      )
      .join("")}</div>`
  : `<p class="muted small">نسبت به نسخهٔ قبل، مدل رایگان تازه‌ای در کاتالوگ منابع دیده نشد.</p>`;

const limitRows = providerLimits
  .map((p) => {
    const obs = p.observed;
    const headerText = Object.entries(obs.headers)
      .map(([k, v]) => `${k}: ${v}`)
      .join(" · ");
    const bits = [];
    if (obs.throttled) bits.push(`429 ×${fmtNum(obs.throttled, 0)}`);
    if (obs.retryAfter.length) bits.push(`retry-after ${obs.retryAfter.join(", ")}s`);
    if (headerText) bits.push(headerText);
    const limitNote = p.limitUnlimited
      ? "نامحدود فرض شده (استثنا)"
      : p.limitPerDay !== null && p.limitPerDay !== undefined
        ? `${fmtNum(p.limitPerDay, 0)} درخواست/روز`
        : p.modelLimits
          ? Object.entries(p.modelLimits).map(([m, v]) => `${m}: ${fmtNum(v, 0)}`).join(" · ")
          : "اعلام نشده";
    return `<tr>
      <td>${esc(p.label)} ${siteCell(p.id) === "—" ? "" : `<span class="small">· ${siteCell(p.id)}</span>`}</td>
      <td class="wrapcell">${quotaCell(p.id)}</td>
      <td class="wrapcell small">${esc(limitNote)}</td>
      <td class="wrapcell small" title="${esc(headerText)}">${bits.length ? esc(bits.join(" · ").slice(0, 220)) : "—"}</td>
    </tr>`;
  })
  .join("");

const historyRows = historyNewest
  .slice(0, 15)
  .map(
    (h) => `<tr>
      <td><a href="${repoBase}/blob/main/rank/versions/${esc(h.version)}/REPORT.md" target="_blank" rel="noopener">${esc(h.version)}</a></td>
      <td>${esc(fmtTime(h.generatedAt))}</td>
      <td>${esc(h.mode || "—")}</td>
      <td class="wrapcell">${h.topModel ? `<span class="model">${esc(h.topModel)}</span>` : "—"}</td>
      <td>${h.topScore === null ? "—" : esc(h.topScore)}</td>
      <td>${esc(fmtNum(h.ok, 0))} / ${esc(fmtNum(h.total, 0))}</td>
    </tr>`,
  )
  .join("");

const statusBanner = benchOk
  ? ""
  : `<div class="banner bad">اجرای آخر تست کامل نشد (کد خروج <span class="code">${esc(benchStatus)}</span>)؛ این صفحه با آخرین نسخهٔ سالم موجود ساخته شده است.${runUrl ? ` <a href="${esc(runUrl)}" target="_blank" rel="noopener">مشاهدهٔ اجرا</a>` : ""}</div>`;

const bestHtml = top
  ? `<div class="card best" style="display:none">
      <h2>بهترین مدل بر اساس تست واقعی</h2>
      <p><span class="model" style="font-size:1.05rem">${esc(top.provider)}/${esc(top.model)}</span></p>
      <p><b>امتیاز ${esc(top.rankScore)}</b> · پایداری ${esc(pct(top.stability))} · تأخیر ${esc(fmtMs(top.latencyMs))} · قدرت ${top.capability === null || top.capability === undefined ? "—" : esc(pct(top.capability))} · سقف ${esc(limitCell(top))}</p>
      <p class="small muted">${esc(providerById[top.provider]?.label || top.provider)}${top.capabilitySource === "prior" ? " · قدرت از تحقیقات قبلی" : top.capabilitySource === "measured" ? " · قدرت اندازه‌گیری همین اجرا" : ""}</p>
      ${backups.length ? `<p class="small" style="margin-top:8px"><b>پشتیبان‌ها:</b> ${backups.map((b, i) => `${i + 1}) <span class="model">${esc(b.provider)}/${esc(b.model)}</span> (${esc(b.rankScore)})`).join(" · ")}</p>` : ""}
      ${!benchOk && runUrl ? `<p class="small"><a href="${esc(runUrl)}" target="_blank" rel="noopener">لاگ اجرای Actions</a></p>` : ""}
    </div>`
  : `<div class="banner bad">هیچ مدل سالمی در آخرین نسخه وجود ندارد. ${runUrl ? `<a href="${esc(runUrl)}" target="_blank" rel="noopener">لاگ اجرا</a> · ` : ""}<a href="admin/">پنل ادمین و وضعیت کلیدها</a></div>`;

const indexHtml = `<!doctype html>
<html lang="fa" dir="rtl" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="رتبه‌بندی زندهٔ مدل‌های رایگان بر اساس تست واقعی سرعت، پایداری و توانایی — به‌روزرسانی خودکار">
<meta name="theme-color" content="#11120f">
<title>رادار مدل‌های رایگان — کدام مدل رایگان امروز بهتر است؟</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script>try{var t=localStorage.getItem('fradar-theme');if(t)document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
<style>${CSS}</style>
</head>
<body>
<header class="topbar">
  <div class="topbar-in">
    <a class="brand" href="#">
      <span class="logo"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.6" opacity=".7"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><path d="M12 12 19 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></span>
      <span class="brand-txt"><b>رادار مدل‌های رایگان</b><span>Free LLM Radar</span></span>
    </a>
    <nav class="nav">
      <a href="#ranking">رتبه‌بندی</a>
      <a href="#radar">رادار</a>
      <a href="#limits">محدودیت‌ها</a>
      <a href="#history">تاریخچه</a>
      <a href="#blocked">مسدودها</a>
      <a href="admin/">پنل ادمین</a>
    </nav>
    <div class="top-actions">
      <button id="theme-toggle" class="icon-btn" type="button" title="تغییر تم روشن/تاریک" aria-label="تغییر تم روشن یا تاریک">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.6 6.6 0 0 0 9.8 9.8Z"/></svg>
      </button>
      <a class="cta" href="${repoBase}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z"/></svg>
        GitHub
      </a>
    </div>
  </div>
</header>

<main class="shell">
  <section class="hero">
    <div>
      <span class="eyebrow"><span class="live"></span> به‌روزرسانی خودکار هر ۶ ساعت · نسخهٔ <span class="mono">${esc(versionName || "—")}</span></span>
      <h1>کدام مدل رایگان<br>امروز <em>واقعاً بهتر</em> است؟</h1>
      <p class="lead">همهٔ اعداد از تست واقعی روی همین مخزن می‌آید: سرعت، پایداری، توانایی پایه و پروب‌های سخت — بدون داوری انسانی، بدون تبلیغ، و بدون چاپ هیچ کلیدی.</p>
      <div class="hero-stats">
        ${top ? `<div class="big-stat"><div class="v">${esc(top.rankScore)}<small> / ۱۰۰</small></div><div class="k">امتیاز بهترین مدل · <span class="model">${esc(top.provider)}/${esc(top.model)}</span></div></div>` : ""}
        <div class="mini-stat"><div class="v">${esc(fmtNum(ranked.length, 0))}</div><div class="k">مدل سالم</div></div>
        <div class="mini-stat"><div class="v">${esc(fmtNum(activeProviders.length, 0))}</div><div class="k">منبع فعال</div></div>
        <div class="mini-stat"><div class="v">${esc(fmtNum(historyAll.length, 0))}</div><div class="k">نسخهٔ ثبت‌شده</div></div>
      </div>
      <div class="hero-cta">
        <a class="cta" href="#ranking">دیدن جدول رتبه‌بندی ↓</a>
        <a class="ghost" href="admin/">پنل ادمین و کلیدها</a>
        <a class="ghost" href="${repoBase}" target="_blank" rel="noopener">مخزن GitHub</a>
      </div>
      <div class="hero-meta">آخرین اجرا: ${esc(fmtTime(data.generatedAt))} (تهران) · حالت ${esc(data.mode || "—")} · پروتکل ${esc(data.probeVersion || "hard@3")}</div>
    </div>
    <aside class="panel">
      <div class="panel-head"><b>وضعیت مدل‌ها در آخرین اجرا</b><span>${esc(fmtNum(distTotal, 0))} ردیف</span></div>
      <div class="stack">${distBar}</div>
      <ul class="legend">${legendHtml}</ul>
      <div class="panel-foot">
        <span>${esc(fmtNum(activeProviders.length, 0))} منبع پیکربندی‌شده</span>
        <span>${esc(fmtNum(newModels.length, 0))} مدل تازه</span>
        <span>${esc(fmtNum(specialized.length, 0))} فقط‌ابزار</span>
      </div>
    </aside>
  </section>

  ${statusBanner}

  ${podium.length ? `<section id="podium" style="margin-top:6px">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>سکوی برترین‌ها</h2>
        <p class="sec-desc">بر اساس امتیاز واقعی: میانگین مساوی سه امتیاز «سرعت+پایداری»، «قدرت» و «محدودیت»؛ به‌علاوه نتیجهٔ تست واقعی «کانتکست». عدد «خام» همان امتیاز بدون جریمهٔ سقف است.</p>
      </div>
    </div>
    <div class="podium">${podiumHtml}</div>
    ${!benchOk && runUrl ? `<p class="small" style="margin-top:10px"><a href="${esc(runUrl)}" target="_blank" rel="noopener">لاگ اجرای Actions</a></p>` : ""}
  </section>` : bestHtml}

  <section id="ranking">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>رتبه‌بندی کامل</h2>
        <p class="sec-desc">امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (درون آن پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵)، «قدرت» (میانگین پروب‌های T2) و «محدودیت» (ضریب سقف × ۱۰۰). اگر مدلی در این اجرا T2 نداده باشد از آخرین اندازه‌گیری معتبر همان مدل استفاده می‌شود؛ فقط اگر هیچ سابقه‌ای نباشد ۰٫۴ فرض می‌شود. «کانتکست» هم سقف اعلامی از Metadata اتصال و نتیجهٔ تست واقعی است.</p>
      </div>
      <div class="controls" style="margin:0">
        <span class="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>
          <input type="search" id="model-filter" placeholder="فیلتر بر اساس نام مدل یا منبع…">
        </span>
        <span class="small muted num" id="filter-count">${esc(fmtNum(ranked.length, 0))} / ${esc(fmtNum(ranked.length, 0))}</span>
      </div>
    </div>
    <div class="tablewrap">
      <table>
        <thead><tr>
          <th>#</th><th>مدل و منبع</th><th>امتیاز نهایی</th><th>سرعت + پایداری</th><th>قدرت</th><th>محدودیت</th><th>کانتکست (اعلامی/تست)</th><th>T1 / تأخیر</th><th>وضعیت</th>
        </tr></thead>
        <tbody>${rankingRows || '<tr><td colspan="9" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
    <p class="footer-note">T1 میانگین سه پروب سادهٔ json / استدلال / فارسی است؛ T0 تست PONG و سرعت است و T2 پروب‌های سخت (قدرت). ستون «محدودیت» = ضریب سقف روزانه × ۱۰۰؛ «~» یعنی سقف اعلام نشده و ضریب ۱ (بدون جریمه). کانتکست: سقف اعلامی از Metadata مدل هنگام اتصال و تست واقعی با کلید پنهان در انتهای متن؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست عملی بوده.</p>
    ${specialized.length ? `<p class="small muted">فقط‌ابزار (برای چت آزاد مناسب نیست، از رتبه‌بندی خارج است): ${specialized.map((e) => `<span class="model">${esc(e.provider)}/${esc(e.model)}</span>`).join("، ")}</p>` : ""}
  </section>

  <section id="context-tests">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>تست واقعی کانتکست و زمان پاسخ</h2>
        <p class="sec-desc">این جدول در هر اجرای عمیق (deep) به‌صورت خودکار با ارسال متن واقعی و کلید پنهان در انتهای کانتکست به‌روز می‌شود. ستون «زمان پاسخ» مربوط به پاسخ موفق در بیشترین کانتکست ورودی تأییدشده است.</p>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>مدل</th>
          <th>اعلامی</th>
          <th>بیشترین کانتکست تأییدشده</th>
          <th>زمان پاسخ (بیشترین کانتکست)</th>
          <th>نتیجه</th>
        </tr></thead>
        <tbody>${
          (() => {
            const ctxEntries = ranked
              .filter((e) => e.context || e.contextDeclared)
              .sort((a, b) => {
                const av = a.context?.passed ? (a.context.verifiedTokens ?? a.context.testedTokens ?? 0) : -1;
                const bv = b.context?.passed ? (b.context.verifiedTokens ?? b.context.testedTokens ?? 0) : -1;
                if (bv !== av) return bv - av;
                const am = contextMaxMs(a.context) ?? Number.MAX_SAFE_INTEGER;
                const bm = contextMaxMs(b.context) ?? Number.MAX_SAFE_INTEGER;
                return am - bm;
              });
            if (!ctxEntries.length) return '<tr><td colspan="5" class="muted">هنوز تست کانتکستی ثبت نشده است.</td></tr>';
            return ctxEntries
              .map((e) => {
                const c = e.context;
                const decl = c?.declaredTokens ?? e.contextDeclared ?? null;
                const ver = c?.passed ? (c.verifiedTokens ?? c.testedTokens ?? null) : null;
                const ms = contextMaxMs(c);
                const status = !c
                  ? '<span class="muted">تست‌نشده</span>'
                  : c.passed
                    ? `<span class="ok">✓ ${esc(c.detail || "موفق")}</span>`
                    : `<span class="bad">✗ ${esc(c.detail || "ناموفق")}</span>`;
                return `<tr>
                  <td><div class="model">${esc(e.provider)}/${esc(e.model)}</div></td>
                  <td>${esc(tok(decl))}</td>
                  <td><strong>${esc(tok(ver))}</strong></td>
                  <td>${esc(fmtMs(ms))}</td>
                  <td class="small">${status}</td>
                </tr>`;
              })
              .join("");
          })()
        }</tbody>
      </table>
    </div>
  </section>

  <section id="radar">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>رادار مدل‌های رایگان</h2>
        <p class="sec-desc">هر اجرا کاتالوگ عمومی منابع و کاتالوگ‌های بیرونی را اسکن می‌کند؛ مدل‌های تازه نسبت به نسخهٔ قبل علامت می‌خورند و در انتخاب تست اولویت می‌گیرند.${latestRadar?.generatedAt ? ` آخرین اسکن: ${esc(fmtTime(latestRadar.generatedAt))}${latestRadar.carriedFrom ? ` (از ${esc(latestRadar.carriedFrom)})` : ""}` : ""}</p>
      </div>
    </div>
    <div class="card soft-card" style="margin-bottom:14px">
      <b>مدل‌های رایگان تازه در این اجرا</b>
      ${newModelsHtml}
    </div>
    ${radarSourceCards ? `<div class="radar-cards">${radarSourceCards}</div>` : ""}
    ${radarProviderRows ? `<div class="tablewrap">
      <table>
        <thead><tr><th>منبع</th><th>روش کشف</th><th>کل کاتالوگ</th><th>رایگان</th><th>انتخاب‌شده برای تست</th><th>تازه</th><th>خطا</th></tr></thead>
        <tbody>${radarProviderRows}</tbody>
      </table>
    </div>` : '<p class="small muted">داده‌های رادار در این نسخه ثبت نشده‌اند.</p>'}
  </section>

  <section id="limits">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>میزان محدودیت رایگان</h2>
        <p class="sec-desc">سقف مستند از <span class="code">rank/providers.json</span> می‌آید؛ ستون مشاهده‌شده از هدرهای واقعی پاسخ (<span class="code">x-ratelimit-*</span>، <span class="code">ratelimit-*</span>، <span class="code">retry-after</span>) و پاسخ‌های <span class="code">429</span> در T0/T1/T2 ساخته می‌شود. هیچ درخواست اضافه‌ای فقط برای شکستن سقف زده نمی‌شود.</p>
      </div>
    </div>
    <div class="tablewrap">
      <table>
        <thead><tr><th>منبع</th><th>توضیح سقف رایگان</th><th>سقف محاسبه‌شده</th><th>مشاهده‌شده در آخرین اجرا</th></tr></thead>
        <tbody>${limitRows || '<tr><td colspan="4" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <section id="history">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>تاریخچهٔ نسخه‌ها</h2>
        <p class="sec-desc">روند امتیاز بهترین مدل در نسخه‌های ثبت‌شده؛ هر نسخه در مخزن دست‌نخورده می‌ماند.</p>
      </div>
    </div>
    ${historyChart()}
    <div class="tablewrap">
      <table>
        <thead><tr><th>نسخه</th><th>زمان (تهران)</th><th>حالت</th><th>بهترین مدل</th><th>امتیاز</th><th>سالم / کل</th></tr></thead>
        <tbody>${historyRows || '<tr><td colspan="6" class="muted">تاریخچه‌ای نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <section id="blocked">
    <div class="sec-head">
      <div>
        <h2 class="sec"><span class="dot"></span>مسدود / خطا در آخرین اجرا</h2>
        <p class="sec-desc">منابعی که کلید ندارند، پاسخ نمی‌دهند یا محدود شده‌اند؛ «مسدود» یعنی خطای دسترسی/سقف، نه لزوماً کیفیت پایین. «محدودیت موقت» یعنی در آن اجرا پاسخ 429 گرفته؛ ممکن است چند دقیقه بعد دوباره جواب بدهد.</p>
      </div>
    </div>
    <div class="tablewrap">
      <table>
        <thead><tr><th>مدل</th><th>دلیل</th><th>T0</th><th>تأخیر</th></tr></thead>
        <tbody>${blockedRows || '<tr><td colspan="4" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <footer class="footer">
    <div>
      <b>رادار مدل‌های رایگان</b> — همهٔ اعداد از تست واقعی روی اجراکنندهٔ همین مخزن می‌آید؛ هیچ داوری انسانی یا مدل قاضی در کار نیست. کلیدها هرگز چاپ نمی‌شوند.
      <div class="footer-note">زمان‌بندی: هر ۶ ساعت quick و روزانه یک‌بار deep · اجرای دستی از Actions → Free Models Radar.</div>
    </div>
    <div>
      <a href="admin/">پنل ادمین و توکن‌ها</a>
      <a href="data/latest.json">latest.json</a>
      <a href="data/history.json">history.json</a>
      <a href="data/radar.json">radar.json</a>
      <a href="data/limits.json">limits.json</a>
      <a href="${repoBase}" target="_blank" rel="noopener">GitHub</a>
    </div>
  </footer>
</main>
<script>${filterScript}</script>
</body>
</html>
`;

// ---- admin page -------------------------------------------------------------
const activeTokenRows = activeAdminRows
  .map((r) => {
    let keyBadge;
    if (r.keyless) keyBadge = '<span class="pill ok">⚪ بدون کلید</span>';
    else if (r.present) keyBadge = '<span class="pill ok">✅ موجود</span>';
    else if (r.keyOk) keyBadge = '<span class="pill warn">⚠️ ناقص (متغیر همراه)</span>';
    else keyBadge = '<span class="pill bad">❌ تنظیم نشده</span>';
    const stateBadge =
      r.state === "ok"
        ? `<span class="ok-t">✅ ${esc(r.stateText)}</span>`
        : r.state === "blocked"
          ? `<span class="bad-t">⛔ ${esc(r.stateText)}</span><div class="small muted">${esc(r.stateDetail)}</div>`
          : `<span class="muted">${esc(r.stateText)}</span>`;
    const extraEnvCell = r.extraEnv.length
      ? `<div class="small">${r.extraEnv.map((e) => `<span class="code">${esc(e.name)}</span> ${e.present ? "✅" : "❌"}`).join("<br>")}</div>`
      : "";
    const extraSecretCell = r.extraEnv.length
      ? `<div class="small">${r.extraEnv.map((e) => `<span class="code">${esc(e.secretName)}</span>`).join("<br>")}</div>`
      : "";
    const helpLinks = [];
    if (r.keyUrl) helpLinks.push(`<a href="${esc(r.keyUrl)}" target="_blank" rel="noopener">دریافت کلید / ثبت‌نام</a>`);
    if (!r.keyless) helpLinks.push(`<a href="${esc(secretsUrl)}" target="_blank" rel="noopener">افزودن در GitHub Secrets</a>`);
    const missingHelp = r.missingEnvs
      .map(
        (m) => `<div>برای <span class="code">${esc(m.name)}</span>${m.url ? ` (<a href="${esc(m.url)}" target="_blank" rel="noopener">لینک</a>)` : ""}: خط <span class="code">${esc(m.name)}=...</span> در <span class="code">.env</span> یا secret با نام <span class="code">${esc(m.secretName)}</span>${m.note ? ` — ${esc(m.note)}` : ""}</div>`,
      )
      .join("");
    const helpCell =
      `${helpLinks.join(" · ") || "—"}` +
      `${r.aliasNote ? `<div class="muted">${esc(r.aliasNote)}</div>` : ""}` +
      `${missingHelp}`;
    return `<tr>
      <td class="wrapcell"><b>${esc(r.label)}</b> <span class="model small">${esc(r.id)}</span>${r.localOnly ? '<div class="small warn-t">محلی؛ در GitHub Actions تست نمی‌شود</div>' : ""}</td>
      <td>${r.keyEnv ? `<span class="code">${esc(r.keyEnv)}</span>` : '<span class="muted">—</span>'}${extraEnvCell}</td>
      <td>${r.secretName ? `<span class="code">${esc(r.secretName)}</span>` : '<span class="muted">—</span>'}${extraSecretCell}</td>
      <td>${keyBadge}</td>
      <td class="wrapcell">${stateBadge}</td>
      <td class="wrapcell small">${helpCell}</td>
    </tr>`;
  })
  .join("");

const missingListHtml = missingActive.length
  ? `<div class="alert-card">
      <b class="bad-t">این کلیدها/متغیرها را باید اضافه کنی (${esc(fmtNum(missingActive.length, 0))} منبع):</b>
      <ul class="list">
        ${missingActive
          .map(
            (r) => `<li>
              <b>${esc(r.label)}</b> <span class="model small">${esc(r.id)}</span>
              ${r.aliasNote ? `<div class="small muted">${esc(r.aliasNote)}</div>` : ""}
              ${r.missingEnvs
                .map(
                  (m) => `<div style="margin-top:4px">
                    <span class="code">${esc(m.name)}</span>
                    ${m.url ? ` · <a href="${esc(m.url)}" target="_blank" rel="noopener">دریافت کلید</a>` : ""}
                    ${!r.keyless ? ` · <a href="${esc(secretsUrl)}" target="_blank" rel="noopener">افزودن در GitHub Secrets</a>` : ""}
                    ${m.secretName && m.secretName !== m.name ? ` · Secret در Actions: <span class="code">${esc(m.secretName)}</span>` : ""}
                    <div class="small muted">محلی: <span class="code">${esc(m.name)}=...</span> در <span class="code">.env</span> · GitHub: Settings → Secrets and variables → Actions → New repository secret با نام <span class="code">${esc(m.secretName)}</span>${m.note ? ` · ${esc(m.note)}` : ""}</div>
                  </div>`,
                )
                .join("")}
            </li>`,
          )
          .join("")}
      </ul>
    </div>`
  : `<div class="banner ok">همهٔ کلیدهای منابع فعال موجودند ✅ (منابع بدون کلید هم نیازی ندارند.)</div>`;

const missingOptionalHtml = missingOptional.length
  ? `<div class="alert-card warn" style="margin-top:12px">
      <b class="warn-t">کلیدهای اختیاری که الان در Actions نیستند (${esc(fmtNum(missingOptional.length, 0))} مورد):</b>
      <p class="small muted">این‌ها برای منابع فعال لازم نیستند؛ فقط اگر بخواهی منابع غیرفعال (بخش پایین‌تر) را فعال کنی، کلیدشان را اضافه کن. اسم‌ها همان نام secret در GitHub Actions هم هستند.</p>
      <ul class="list">
        ${missingOptional
          .map(
            (r) => `<li><span class="code">${esc(r.keyEnv)}</span> برای <span class="model">${esc(r.id)}</span>${r.keyUrl ? ` · <a href="${esc(r.keyUrl)}" target="_blank" rel="noopener">دریافت کلید</a>` : ""} · <a href="${esc(secretsUrl)}" target="_blank" rel="noopener">افزودن در GitHub Secrets</a> <span class="small muted">— ${esc(r.reason || "")}</span></li>`,
          )
          .join("")}
      </ul>
    </div>`
  : "";

const disabledRowsHtml = disabledAdminRows
  .map(
    (r) => `<tr>
      <td><span class="model">${esc(r.id)}</span></td>
      <td>${r.keyEnv ? `<span class="code">${esc(r.keyEnv)}</span>` : "—"}</td>
      <td>${r.present ? '<span class="pill ok">✅ موجود</span>' : '<span class="pill warn">➖ موجود نیست</span>'}</td>
      <td class="wrapcell small muted">${esc(r.reason || "—")}</td>
      <td>${r.keyUrl ? `<a href="${esc(r.keyUrl)}" target="_blank" rel="noopener">دریافت کلید</a>` : "—"}</td>
    </tr>`,
  )
  .join("");

const extrasHtml = extraKeys
  .map(
    (x) => `<li><span class="code">${esc(x.name)}</span> ${x.present ? '<span class="pill ok">✅ موجود</span>' : '<span class="pill warn">موجود نیست</span>'} <span class="small muted">${esc(x.note)}</span></li>`,
  )
  .join("");

const adminHtml = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>پنل ادمین — توکن‌ها و تنظیمات</title>
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div class="brand">
      <div class="logo">ا</div>
      <div>
        <h1>پنل ادمین — توکن‌ها و تنظیمات</h1>
        <div class="sub">چه کلیدهایی تنظیم شده، چه کلیدهایی لازم است، و دقیقاً کجا اضافه شوند</div>
      </div>
    </div>
    <nav>
      <a href="../">داشبورد عمومی</a>
      <a href="${repoBase}/settings/secrets/actions" target="_blank" rel="noopener">Secrets در GitHub</a>
      <a href="${repoBase}" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </div>
  ${statusBanner}
  <div class="banner ok">این صفحه فقط <b>نام</b> متغیرها و وضعیت موجود/ناموجود را نشان می‌دهد؛ مقدار هیچ کلیدی خوانده نمی‌شود و در صفحه یا خروجی‌ها نوشته نمی‌شود.</div>
  <div class="grid">
    <div class="card stat"><div class="k">کلیدهای منابع فعال</div><div class="v">${esc(fmtNum(adminData.counts.activePresent, 0))} / ${esc(fmtNum(adminData.counts.activeKeyed, 0))}</div></div>
    <div class="card stat"><div class="k">کلیدهای لازمِ ناموجود</div><div class="v">${esc(fmtNum(adminData.counts.missingActive, 0))}</div></div>
    <div class="card stat"><div class="k">نسخهٔ مبنا</div><div class="v" style="font-size:1.1rem">${esc(versionName || "—")}</div></div>
    <div class="card stat"><div class="k">آخرین ساخت</div><div class="v" style="font-size:1.05rem">${esc(fmtTime(builtAt))}</div></div>
  </div>
  ${missingListHtml}
  ${missingOptionalHtml}

  <section>
    <h2 class="sec"><span class="dot"></span>روش اضافه کردن کلیدها</h2>
    <div class="card">
      <p><b>۱) برای GitHub Actions (اجرای خودکار):</b></p>
      <ol class="small" style="padding-inline-start:20px">
        <li>برو به <a href="${repoBase}/settings/secrets/actions" target="_blank" rel="noopener">Settings → Secrets and variables → Actions</a> → دکمهٔ <span class="code">New repository secret</span>.</li>
        <li><b>Name</b> را دقیقاً از ستون «Secret در Actions» بردار (مثلاً <span class="code">GEMINI_API_KEY</span>).</li>
        <li><b>Secret</b> را مقدار کلید بگذار و ذخیره کن. (برای Token Harbor نام باید <span class="code">TOKENHARBOR_API_KEY</span> با حروف بزرگ باشد؛ workflow خودش آن را به <span class="code">tokenharbor_API_KEY</span> نگاشت می‌کند.)</li>
        <li>یک‌بار از تب Actions → Free Models Radar → Run workflow اجرا کن تا تیک‌ها در همین صفحه به‌روز شوند (یا تا اجرای زمان‌بندی‌شدهٔ بعدی صبر کن).</li>
      </ol>
      <p><b>۲) برای اجرای محلی:</b></p>
      <ol class="small" style="padding-inline-start:20px">
        <li>در ریشهٔ ریپو فایل <span class="code">.env</span> بساز (از <span class="code">.env.example</span> کپی کن).</li>
        <li>برای هر ردیف، خط <span class="code">KEY=مقدار</span> را با نام ستون «کلید در .env» بگذار؛ مثلاً <span class="code">GEMINI_API_KEY=...</span>.</li>
        <li>فایل <span class="code">.env</span> در <span class="code">.gitignore</span> است و هرگز کامیت نمی‌شود. Actions فایل محلی را نمی‌بیند؛ برای Actions باید Secret بسازی.</li>
      </ol>
      <p class="small muted">نام‌ها و لینک‌های دریافت کلید در <a href="${repoBase}/blob/main/docs/providers.md" target="_blank" rel="noopener">docs/providers.md</a> هم آمده‌اند.</p>
    </div>
  </section>

  <section>
    <h2 class="sec"><span class="dot"></span>منابع فعال و کلیدهایشان</h2>
    <div class="tablewrap">
      <table>
        <thead><tr><th>منبع</th><th>کلید در .env</th><th>Secret در Actions</th><th>وضعیت کلید</th><th>وضعیت آخرین تست</th><th>راهنما</th></tr></thead>
        <tbody>${activeTokenRows}</tbody>
      </table>
    </div>
  </section>

  <section>
    <h2 class="sec"><span class="dot"></span>منابع غیرفعال (کلید اختیاری برای فعال‌سازی)</h2>
    <div class="tablewrap">
      <table>
        <thead><tr><th>منبع</th><th>کلید لازم</th><th>وضعیت</th><th>دلیل غیرفعال بودن</th><th>لینک</th></tr></thead>
        <tbody>${disabledRowsHtml || '<tr><td colspan="5" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
    <p class="small muted">این منابع در <span class="code">disabled[]</span> فایل <span class="code">rank/providers.json</span> هستند و اجرا نمی‌شوند؛ اگر کلیدشان را اضافه کردی، برای فعال‌سازی باید آبجکت را از <span class="code">disabled</span> به <span class="code">providers</span> منتقل کنی.</p>
  </section>

  <section>
    <h2 class="sec"><span class="dot"></span>کلیدهای اضافه</h2>
    <ul class="list">${extrasHtml}</ul>
  </section>

  <div class="footer">
    <p>${adminData.notes.map((n) => esc(n)).join("<br>")}</p>
    <p>${runUrl ? `<a href="${esc(runUrl)}" target="_blank" rel="noopener">مشاهدهٔ آخرین اجرای Actions</a>` : ""} <a href="../">بازگشت به داشبورد عمومی</a></p>
  </div>
</div>
</body>
</html>
`;

// ---- write files (with a last-line scrub of any secret value) ---------------
// Never scrub public CI metadata such as GITHUB_REPOSITORY/GITHUB_SERVER_URL:
// repoBase, runUrl and the GitHub Secrets links are built from them.
const secretNames = new Set(["litellm_master_key", "github_free_ai_repo_token"]);
for (const p of [...activeProviders, ...disabledProviders]) {
  if (p.keyEnv) secretNames.add(String(p.keyEnv).toLowerCase());
  for (const e of p.extraEnv || []) {
    const name = typeof e === "string" ? e : e?.name;
    if (name) secretNames.add(String(name).toLowerCase());
  }
}
const secretValues = Object.entries(env)
  .filter(
    ([k, v]) =>
      typeof v === "string" &&
      v.length >= 12 &&
      (secretNames.has(k.toLowerCase()) || /(KEY|TOKEN|SECRET|PASSWORD|CREDENTIAL)/i.test(k)),
  )
  .map(([, v]) => v)
  .filter((v, i, a) => a.indexOf(v) === i)
  .sort((a, b) => b.length - a.length);
const scrub = (text) => {
  let out = String(text);
  for (const v of secretValues) if (v && out.includes(v)) out = out.split(v).join("[REDACTED]");
  return out;
};
const writeText = (rel, content) => {
  const p = join(outDir, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, scrub(content), "utf8");
};
const writeJson = (rel, obj) => writeText(rel, JSON.stringify(obj, null, 2) + "\n");

const latestPayload = {
  generatedAt: builtAt,
  sourceVersion: versionName,
  runId: data.runId || null,
  mode: data.mode || null,
  probeVersion: data.probeVersion || null,
  weights: data.weights || null,
  generatedAtRun: data.generatedAt || null,
  benchOk,
  benchStatus: benchStatus ?? null,
  runUrl,
  counts: {
    entries: entries.length,
    ok: entries.filter((e) => e.status === "ok").length,
    blocked: blocked.length,
    specialized: specialized.length,
    newModels: newModels.length,
  },
  entries,
  radar: latestRadar,
  limits: providerLimits,
};
const historyPayload = { generatedAt: builtAt, versions: historyAll };
const radarPayload = latestRadar || { generatedAt: null, newModels: [], sources: [], providers: [] };
const limitsPayload = { generatedAt: builtAt, sourceVersion: versionName, providers: providerLimits, entries: entries.map((e) => ({ provider: e.provider, model: e.model, limitPerDay: e.limitPerDay ?? null, limitFactor: e.limitFactor ?? null, limitAssumed: e.limitAssumed ?? null, limitUnlimited: e.limitUnlimited ?? false, rateLimit: e.rateLimit ?? null })) };

writeText(".nojekyll", "");
writeText("index.html", indexHtml);
writeText("admin/index.html", adminHtml);
writeJson("data/latest.json", latestPayload);
writeJson("data/history.json", historyPayload);
writeJson("data/radar.json", radarPayload);
writeJson("data/limits.json", limitsPayload);
writeJson("data/admin.json", adminData);

console.log(
  `site → ${outDir} · version=${versionName || "none"} · ok=${ranked.length} · blocked=${blocked.length} · new=${newModels.length} · benchOk=${benchOk}`,
);
console.log(
  `admin → activePresent=${adminData.counts.activePresent}/${adminData.counts.activeKeyed} · missing=${missingActive.map((r) => r.keyEnv).join(",") || "none"}`,
);
