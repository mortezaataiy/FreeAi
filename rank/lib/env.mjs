// Key resolution: .env first, then agent config.json chains (baseUrl host -> token).
// Secret values are never printed; only the source name is returned.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function loadEnv(root) {
  const out = {};
  const p = join(root, ".env");
  if (!existsSync(p)) return out;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/);
    if (!m) continue;
    out[m[1]] = m[2].replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

export function readChain(path) {
  if (!existsSync(path)) return [];
  try {
    const cfg = JSON.parse(readFileSync(path, "utf8"));
    const chain = cfg?.agentGateway?.chain ?? cfg?.chain ?? [];
    return chain
      .map((e) => ({
        model: e?.model,
        baseUrl: e?.modelConfig?.baseUrl || e?.baseUrl,
        token: e?.modelConfig?.token || e?.token,
      }))
      .filter((e) => e.baseUrl && e.token);
  } catch {
    return [];
  }
}

const host = (u) => {
  try {
    return new URL(u).host.toLowerCase();
  } catch {
    return "";
  }
};

export function loadChains(root, extraPaths = []) {
  const paths = [join(root, "config.json")];
  const fromEnv = String(process.env.RANK_CONFIGS || "")
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean);
  for (const p of [...extraPaths, ...fromEnv]) paths.push(p);
  const chain = [];
  for (const p of paths) chain.push(...readChain(p));
  return chain;
}

/** @returns {{key: string, source: string|null}} */
export function resolveKey(provider, { env, chain }) {
  if (provider.keyEnv && env[provider.keyEnv]) return { key: env[provider.keyEnv], source: provider.keyEnv };
  const h = host(provider.baseUrl);
  const hit = chain.find((c) => host(c.baseUrl) === h);
  if (hit) return { key: hit.token, source: `config.json:${h}` };
  return { key: "", source: null };
}
