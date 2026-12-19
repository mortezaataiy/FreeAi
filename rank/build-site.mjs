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
    return `<a href="${esc(site)}" target="_blank" rel="noopener">${esc(host)}</a>`;
  } catch {
    return esc(site);
  }
};
const limitCell = (e) => {
  if (e.limitFactor === null || e.limitFactor === undefined) return "—";
  return `${e.limitAssumed ? "~" : ""}×${e.limitFactor}`;
};
const quotaCell = (providerId) => {
  const q = providerById[providerId]?.quota;
  return q ? esc(String(q)).replace(/\n/g, " ") : "—";
};

// ---- build HTML -------------------------------------------------------------
const CSS = `
:root{--bg:#f6f8fb;--card:#fff;--ink:#172033;--muted:#637083;--line:#e3e8ef;--brand:#0f766e;--brand2:#115e59;--ok:#0b7a53;--warn:#b45309;--bad:#b42318;--soft:#f1f5f9;--radius:14px}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Vazirmatn,"Segoe UI",Tahoma,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.75;direction:rtl}
a{color:var(--brand);text-decoration:none}
a:hover{text-decoration:underline}
.wrap{max-width:1180px;margin:0 auto;padding:18px 16px 60px}
.top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px}
.brand{display:flex;align-items:center;gap:10px}
.logo{width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,var(--brand),#06b6d4);display:grid;place-items:center;color:#fff;font-weight:800;font-size:18px}
h1{font-size:1.35rem;margin:0}
.sub{color:var(--muted);font-size:.85rem}
nav{display:flex;flex-wrap:wrap;gap:8px}
nav a{padding:6px 12px;border:1px solid var(--line);border-radius:999px;background:#fff;font-size:.86rem;color:var(--ink)}
nav a:hover{border-color:var(--brand);text-decoration:none;color:var(--brand)}
.banner{border-radius:var(--radius);padding:12px 16px;margin:12px 0;border:1px solid #f5d0a9;background:#fff7ed;color:#7c2d12}
.banner.ok{border-color:#b7ebd1;background:#ecfdf5;color:#065f46}
.banner.bad{border-color:#fecaca;background:#fef2f2;color:#991b1b}
.grid{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));margin:14px 0}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:16px;box-shadow:0 1px 2px rgba(16,24,40,.03)}
.stat .k{color:var(--muted);font-size:.8rem}
.stat .v{font-size:1.5rem;font-weight:800;margin-top:2px}
.best{border:1px solid #b7ebd1;background:linear-gradient(180deg,#f0fdfa,#fff)}
.best h2{margin:0 0 4px;font-size:1.05rem}
.model{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;direction:ltr;display:inline-block;font-size:.9rem}
.pill{display:inline-block;padding:2px 9px;border-radius:999px;background:var(--soft);font-size:.78rem;margin:2px}
.pill.ok{background:#e7f7ef;color:#065f46}
.pill.warn{background:#fff7ed;color:#9a3412}
.pill.bad{background:#fef2f2;color:#991b1b}
.pill.new{background:#ede9fe;color:#5b21b6}
section{margin-top:26px}
h2.sec{font-size:1.12rem;margin:0 0 10px;display:flex;align-items:center;gap:8px}
h2.sec .dot{width:9px;height:9px;border-radius:50%;background:var(--brand)}
.card p{margin:.25rem 0}
.controls{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:10px}
input[type=search]{padding:9px 12px;border:1px solid var(--line);border-radius:10px;min-width:240px;font:inherit;background:#fff}
.tablewrap{overflow:auto;border:1px solid var(--line);border-radius:var(--radius);background:#fff}
table{border-collapse:collapse;width:100%;font-size:.86rem}
th,td{padding:9px 10px;border-bottom:1px solid var(--line);text-align:right;vertical-align:top;white-space:nowrap}
th{background:#f8fafc;color:#475569;font-weight:700;position:sticky;top:0}
tr:last-child td{border-bottom:0}
tr:hover td{background:#fbfdff}
td.wrapcell{white-space:normal;min-width:200px}
.muted{color:var(--muted)}
.small{font-size:.8rem}
.code{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;direction:ltr;background:var(--soft);padding:2px 6px;border-radius:6px;font-size:.82rem;display:inline-block}
pre{background:#0f172a;color:#e2e8f0;padding:12px;border-radius:10px;overflow:auto;direction:ltr;text-align:left;font-size:.82rem;line-height:1.6}
.list{margin:6px 0 0;padding:0;list-style:none}
.list li{padding:7px 0;border-bottom:1px dashed var(--line)}
.list li:last-child{border-bottom:0}
.ok-t{color:var(--ok);font-weight:700}
.bad-t{color:var(--bad);font-weight:700}
.warn-t{color:var(--warn);font-weight:700}
.footer{margin-top:34px;color:var(--muted);font-size:.8rem;border-top:1px solid var(--line);padding-top:14px}
.footer a{margin-left:10px}
.chart{width:100%;height:auto;background:#fff;border:1px solid var(--line);border-radius:var(--radius);margin:8px 0 14px}
details summary{cursor:pointer;color:var(--brand);font-size:.85rem;margin-top:6px}
@media (max-width:640px){.wrap{padding:12px}h1{font-size:1.15rem}th,td{padding:7px 8px}}
`;

const filterScript = `
(function(){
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
  const W = 760;
  const H = 170;
  const padL = 42;
  const padR = 14;
  const padT = 16;
  const padB = 26;
  const minS = Math.max(0, Math.floor(Math.min(...pts.map((p) => Number(p.topScore))) / 10) * 10 - 5);
  const maxS = Math.min(100, Math.ceil(Math.max(...pts.map((p) => Number(p.topScore))) / 10) * 10 + 5);
  const span = Math.max(1, maxS - minS);
  const x = (i) => padL + (i * (W - padL - padR)) / (pts.length - 1);
  const y = (s) => padT + ((maxS - s) * (H - padT - padB)) / span;
  const line = pts.map((p, i) => `${x(i).toFixed(1)},${y(Number(p.topScore)).toFixed(1)}`).join(" ");
  const dots = pts
    .map(
      (p, i) =>
        `<circle cx="${x(i).toFixed(1)}" cy="${y(Number(p.topScore)).toFixed(1)}" r="2.6" fill="#0f766e"><title>${esc(p.version)} — ${esc(p.topModel || "")} — ${esc(p.topScore)}</title></circle>`,
    )
    .join("");
  const grid = [minS, Math.round((minS + maxS) / 2), maxS]
    .map(
      (s) =>
        `<line x1="${padL}" y1="${y(s).toFixed(1)}" x2="${W - padR}" y2="${y(s).toFixed(1)}" stroke="#e3e8ef" stroke-width="1"/><text x="${padL - 6}" y="${(y(s) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#637083">${esc(s)}</text>`,
    )
    .join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="نمودار امتیاز بهترین مدل در نسخه‌ها">
    ${grid}
    <polyline points="${line}" fill="none" stroke="#0f766e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}
    <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="10" fill="#637083">${esc(pts[0].version)} → ${esc(pts[pts.length - 1].version)}</text>
  </svg>`;
}

const top = ranked[0];
const backups = ranked.slice(1, 4);
const newModels = latestRadar?.newModels || [];
const radarSources = latestRadar?.sources || [];
const radarProviders = latestRadar?.providers || [];

const rankingRows = ranked
  .map((e) => {
    const obs = observedSummary(e);
    const search = `${e.provider}/${e.model} ${providerById[e.provider]?.label || ""}`.toLowerCase();
    const capSrc = e.capabilitySource === "measured" ? "اندازه‌گیری این اجرا" : e.capabilitySource === "prior" ? "تحقیقات قبلی" : "—";
    return `<tr data-search="${esc(search)}">
      <td>${esc(e.rank)}</td>
      <td class="wrapcell"><span class="model">${esc(e.provider)}/${esc(e.model)}</span>${e.specialized ? ' <span class="pill warn">فقط‌ابزار</span>' : ""}</td>
      <td><b>${esc(e.rankScore)}</b></td>
      <td>${esc(e.rankScoreBase ?? "—")}</td>
      <td>${esc(pct(e.stability))}</td>
      <td>${esc(fmtMs(e.latencyMs))}</td>
      <td>${esc(pct(e.t1?.total))}</td>
      <td>${e.capability === null || e.capability === undefined ? "—" : `${esc(pct(e.capability))} <span class="muted small">(${esc(capSrc)})</span>`}</td>
      <td title="${esc(e.limitPerDay ?? "اعلام نشده")}">${esc(limitCell(e))}</td>
      <td class="wrapcell"><span title="${esc(obs.title)}">${esc(obs.short)}</span>${e.rateLimit?.statuses?.includes(429) ? ' <span class="pill bad">429</span>' : ""}</td>
      <td>${siteCell(e.provider)}</td>
      <td class="wrapcell small muted">${quotaCell(e.provider)}</td>
    </tr>`;
  })
  .join("");

const blockedRows = blocked
  .map(
    (e) => `<tr>
      <td class="wrapcell"><span class="model">${esc(e.provider)}/${esc(e.model)}</span></td>
      <td class="wrapcell">${esc(e.blockedReason || e.error || "نامشخص")}</td>
      <td>${esc(e.t0 ? `${e.t0.passes}/${e.t0.attempts}` : "—")}</td>
      <td>${esc(fmtMs(e.latencyMs))}</td>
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
  ? `<div class="card best">
      <h2>بهترین مدل بر اساس تست واقعی</h2>
      <p><span class="model" style="font-size:1.05rem">${esc(top.provider)}/${esc(top.model)}</span></p>
      <p><b>امتیاز ${esc(top.rankScore)}</b> · پایداری ${esc(pct(top.stability))} · تأخیر ${esc(fmtMs(top.latencyMs))} · قدرت ${top.capability === null || top.capability === undefined ? "—" : esc(pct(top.capability))} · سقف ${esc(limitCell(top))}</p>
      <p class="small muted">${esc(providerById[top.provider]?.label || top.provider)}${top.capabilitySource === "prior" ? " · قدرت از تحقیقات قبلی" : top.capabilitySource === "measured" ? " · قدرت اندازه‌گیری همین اجرا" : ""}</p>
      ${backups.length ? `<p class="small" style="margin-top:8px"><b>پشتیبان‌ها:</b> ${backups.map((b, i) => `${i + 1}) <span class="model">${esc(b.provider)}/${esc(b.model)}</span> (${esc(b.rankScore)})`).join(" · ")}</p>` : ""}
      ${!benchOk && runUrl ? `<p class="small"><a href="${esc(runUrl)}" target="_blank" rel="noopener">لاگ اجرای Actions</a></p>` : ""}
    </div>`
  : `<div class="banner bad">هیچ مدل سالمی در آخرین نسخه وجود ندارد. ${runUrl ? `<a href="${esc(runUrl)}" target="_blank" rel="noopener">لاگ اجرا</a> · ` : ""}<a href="admin/">پنل ادمین و وضعیت کلیدها</a></div>`;

const indexHtml = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>رادار و بنچمارک مدل‌های رایگان</title>
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <div class="top">
    <div class="brand">
      <div class="logo">ر</div>
      <div>
        <h1>رادار و بنچمارک مدل‌های رایگان</h1>
        <div class="sub">تست واقعی سرعت، پایداری، قدرت و سقف رایگان — به‌روزرسانی خودکار با GitHub Actions</div>
      </div>
    </div>
    <nav>
      <a href="#ranking">رتبه‌بندی</a>
      <a href="#radar">رادار</a>
      <a href="#limits">محدودیت‌ها</a>
      <a href="#history">تاریخچه</a>
      <a href="admin/">پنل ادمین</a>
      <a href="${repoBase}" target="_blank" rel="noopener">GitHub</a>
    </nav>
  </div>
  ${statusBanner}
  <div class="grid">
    <div class="card stat"><div class="k">آخرین به‌روزرسانی</div><div class="v" style="font-size:1.05rem">${esc(fmtTime(data.generatedAt))}</div></div>
    <div class="card stat"><div class="k">نسخه / حالت</div><div class="v" style="font-size:1.15rem">${esc(versionName || "—")} · ${esc(data.mode || "—")}</div></div>
    <div class="card stat"><div class="k">مدل سالم</div><div class="v">${esc(fmtNum(ranked.length, 0))}</div></div>
    <div class="card stat"><div class="k">مسدود / خطا</div><div class="v">${esc(fmtNum(blocked.length, 0))}</div></div>
    <div class="card stat"><div class="k">مدل تازه در رادار</div><div class="v">${esc(fmtNum(newModels.length, 0))}</div></div>
    <div class="card stat"><div class="k">پروتکل تست</div><div class="v" style="font-size:1.05rem">${esc(data.probeVersion || "hard@3")}</div></div>
  </div>
  ${bestHtml}
  <section id="ranking">
    <h2 class="sec"><span class="dot"></span>رتبه‌بندی کامل</h2>
    <div class="controls">
      <input type="search" id="model-filter" placeholder="فیلتر بر اساس نام مدل یا منبع…">
      <span class="small muted" id="filter-count">${esc(fmtNum(ranked.length, 0))} / ${esc(fmtNum(ranked.length, 0))}</span>
    </div>
    <div class="tablewrap">
      <table>
        <thead><tr>
          <th>#</th><th>مدل</th><th>امتیاز</th><th>خام</th><th>پایداری</th><th>تأخیر</th><th>T1</th><th>قدرت</th><th>سقف</th><th>محدودیت مشاهده‌شده</th><th>سایت</th><th>سقف رایگان (توضیح منبع)</th>
        </tr></thead>
        <tbody>${rankingRows || '<tr><td colspan="12" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
    <p class="small muted">امتیاز = ۱۰۰ × (۰٫۵۵×پایداری + ۰٫۲۵×سرعت نرمال‌شده + ۰٫۲۰×قدرت) × ضریب سقف رایگان. «~» یعنی سقف روزانه اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز اعمال شده. T1 میانگین سه پروب سادهٔ json/استدلال/فارسی است؛ T0 تست PONG و سرعت است.</p>
    ${specialized.length ? `<p class="small muted">فقط‌ابزار (برای چت آزاد مناسب نیست، از رتبه‌بندی خارج است): ${specialized.map((e) => `<span class="model">${esc(e.provider)}/${esc(e.model)}</span>`).join("، ")}</p>` : ""}
  </section>

  <section id="radar">
    <h2 class="sec"><span class="dot"></span>رادار مدل‌های رایگان</h2>
    <p class="small muted">هر اجرا کاتالوگ عمومی منابع و کاتالوگ‌های بیرونی را اسکن می‌کند؛ مدل‌های تازه نسبت به نسخهٔ قبل علامت می‌خورند و در انتخاب تست اولویت می‌گیرند.${latestRadar?.generatedAt ? ` آخرین اسکن: ${esc(fmtTime(latestRadar.generatedAt))}${latestRadar.carriedFrom ? ` (از ${esc(latestRadar.carriedFrom)})` : ""}` : ""}</p>
    <div class="card">
      <b>مدل‌های رایگان تازه در این اجرا</b>
      ${newModelsHtml}
    </div>
    ${radarSourceCards ? `<div class="grid" style="margin-top:12px">${radarSourceCards}</div>` : ""}
    ${radarProviderRows ? `<div class="tablewrap" style="margin-top:12px">
      <table>
        <thead><tr><th>منبع</th><th>روش کشف</th><th>کل کاتالوگ</th><th>رایگان</th><th>انتخاب‌شده برای تست</th><th>تازه</th><th>خطا</th></tr></thead>
        <tbody>${radarProviderRows}</tbody>
      </table>
    </div>` : '<p class="small muted">داده‌های رادار در این نسخه ثبت نشده‌اند.</p>'}
  </section>

  <section id="limits">
    <h2 class="sec"><span class="dot"></span>میزان محدودیت رایگان (مستند + مشاهده‌شده)</h2>
    <p class="small muted">سقف مستند از <span class="code">rank/providers.json</span> می‌آید؛ ستون مشاهده‌شده از هدرهای واقعی پاسخ (<span class="code">x-ratelimit-*</span>، <span class="code">ratelimit-*</span>، <span class="code">retry-after</span>) و پاسخ‌های <span class="code">429</span> در T0/T1/T2 ساخته می‌شود. هیچ درخواست اضافه‌ای فقط برای شکستن سقف زده نمی‌شود.</p>
    <div class="tablewrap">
      <table>
        <thead><tr><th>منبع</th><th>توضیح سقف رایگان</th><th>سقف محاسبه‌شده</th><th>مشاهده‌شده در آخرین اجرا</th></tr></thead>
        <tbody>${limitRows || '<tr><td colspan="4" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <section id="history">
    <h2 class="sec"><span class="dot"></span>تاریخچهٔ نسخه‌ها</h2>
    ${historyChart()}
    <div class="tablewrap">
      <table>
        <thead><tr><th>نسخه</th><th>زمان (تهران)</th><th>حالت</th><th>بهترین مدل</th><th>امتیاز</th><th>سالم / کل</th></tr></thead>
        <tbody>${historyRows || '<tr><td colspan="6" class="muted">تاریخچه‌ای نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <section id="blocked">
    <h2 class="sec"><span class="dot"></span>مسدود / خطا در آخرین اجرا</h2>
    <div class="tablewrap">
      <table>
        <thead><tr><th>مدل</th><th>دلیل</th><th>T0</th><th>تأخیر</th></tr></thead>
        <tbody>${blockedRows || '<tr><td colspan="4" class="muted">موردی نیست.</td></tr>'}</tbody>
      </table>
    </div>
  </section>

  <div class="footer">
    <p>همهٔ اعداد از تست واقعی روی اجراکنندهٔ همین مخزن می‌آید؛ هیچ داوری انسانی یا مدل قاضی در کار نیست. کلیدها هرگز در خروجی‌ها چاپ نمی‌شوند و فقط نام متغیر می‌آید.</p>
    <p>
      <a href="admin/">پنل ادمین و وضعیت توکن‌ها</a>
      <a href="data/latest.json">latest.json</a>
      <a href="data/history.json">history.json</a>
      <a href="data/radar.json">radar.json</a>
      <a href="data/limits.json">limits.json</a>
      <a href="data/admin.json">admin.json</a>
      <a href="${repoBase}" target="_blank" rel="noopener">مخزن GitHub</a>
    </p>
    <p>زمان‌بندی: هر ۶ ساعت حالت quick و روزانه یک بار حالت deep؛ اجرای دستی از تب Actions → Free Models Radar → Run workflow.</p>
  </div>
</div>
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
  ? `<div class="card" style="border-color:#fecaca;background:#fff7f7">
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
  ? `<div class="card" style="margin-top:12px;border-color:#fed7aa;background:#fffbeb">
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
