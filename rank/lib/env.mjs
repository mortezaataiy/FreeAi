// Key resolution: .env first, then agent config.json chains (baseUrl host -> token).
// Secret values are never printed; only the source name is returned.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export function loadEnv(root) {
  // CI injects secrets as environment variables; .env (when present) overrides them.
  const out = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (v !== undefined && v !== "") out[k] = v;
  }
  const p = join(root, ".env");
  if (!existsSync(p)) return out;
  for (const line of readFileSync(p, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)$/);
    if (!m) continue;
    out[m[1]] = m[2].replace(/\s+#.*$/, "").trim().replace(/^["']|["']$/g, "");
  }
  return out;
}

/** Case-insensitive lookup so TOKENHARBOR_API_KEY and tokenharbor_API_KEY both work. */
export function envValue(env, name) {
  if (!name) return "";
  if (env[name]) return env[name];
  const lower = String(name).toLowerCase();
  const hit = Object.keys(env).find((k) => k.toLowerCase() === lower && env[k]);
  return hit ? env[hit] : "";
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
  if (provider.keyEnv) {
    const value = envValue(env, provider.keyEnv);
    if (value) {
      const source = env[provider.keyEnv] ? provider.keyEnv : Object.keys(env).find((k) => k.toLowerCase() === provider.keyEnv.toLowerCase());
      return { key: value, source: source || provider.keyEnv };
    }
  }
  const h = host(provider.baseUrl);
  const hit = chain.find((c) => host(c.baseUrl) === h);
  if (hit) return { key: hit.token, source: `config.json:${h}` };
  return { key: "", source: null };
}
