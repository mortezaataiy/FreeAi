#!/usr/bin/env node
// Compare two emitted versions: node rank/diff.mjs v001..v002
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const arg = process.argv[2] || "";
const m = /^v(\d+)\.\.v(\d+)$/.exec(arg);
if (!m) {
  console.error("usage: node rank/diff.mjs v001..v002");
  process.exit(1);
}
const load = (v) => {
  const p = join(HERE, "versions", `v${String(v).padStart(3, "0")}`, "models.json");
  if (!existsSync(p)) throw new Error(`missing ${p}`);
  return JSON.parse(readFileSync(p, "utf8"));
};
const a = load(m[1]);
const b = load(m[2]);
const key = (e) => `${e.provider}/${e.model}`;
const mapA = new Map(a.entries.map((e) => [key(e), e]));
const mapB = new Map(b.entries.map((e) => [key(e), e]));

console.log(`${a.version} → ${b.version}\n`);
for (const [k, e] of mapB) {
  const old = mapA.get(k);
  if (!old) {
    console.log(`+ NEW    ${k} · rank ${e.rank ?? "-"} · score ${e.rankScore ?? "-"} · ${e.status}`);
    continue;
  }
  const dr = old.rank && e.rank ? old.rank - e.rank : null;
  const ds = (e.rankScore ?? 0) - (old.rankScore ?? 0);
  const flags = [];
  if (old.status !== e.status) flags.push(`status ${old.status}→${e.status}`);
  if (dr) flags.push(`rank ${old.rank}→${e.rank}`);
  if (Math.abs(ds) >= 5) flags.push(`score ${ds > 0 ? "+" : ""}${ds}`);
  if (flags.length) console.log(`~ CHANGED ${k} · ${flags.join(" · ")}`);
}
for (const k of mapA.keys()) if (!mapB.has(k)) console.log(`- GONE   ${k}`);
