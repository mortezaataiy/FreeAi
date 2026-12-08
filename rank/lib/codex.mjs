// Codex CLI adapter — the only way some gateways (xingchi) accept requests.
// Each call gets a throwaway CODEX_HOME so the user's ~/.codex is never touched.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawn, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

// Windows: `child.kill()` only signals the wrapper, not codex's own children.
function killTree(child) {
  if (!child?.pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], { windowsHide: true });
    return;
  }
  try {
    child.kill("SIGKILL");
  } catch {}
}

function configFor({ id, baseUrl, model, envVar }) {
  return `model = "${model}"
model_provider = "${id}"
approval_policy = "never"
sandbox_mode = "read-only"

[model_providers.${id}]
name = "${id}"
base_url = "${baseUrl}"
env_key = "${envVar}"
wire_api = "responses"
`;
}

export function codexRun({ binPath, provider, model, apiKey, prompt, timeoutMs = 120000 }) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const home = mkdtempSync(join(tmpdir(), "codex-home-"));
    const work = mkdtempSync(join(tmpdir(), "codex-work-"));
    const outFile = join(work, "last.txt");
    const envVar = provider.keyEnv || "CODEX_API_KEY";
    try {
      writeFileSync(join(home, "config.toml"), configFor({ id: provider.id, baseUrl: provider.baseUrl, model, envVar }), "utf8");
    } catch (e) {
      resolve({ ok: false, text: "", totalMs: 0, error: `config: ${e.message}` });
      return;
    }

    // No `--json`: it is version-gated (older builds call it --experimental-json).
    // `-o` already gives us the clean last message; stdin is closed so it cannot hang.
    const args = ["exec", "--skip-git-repo-check", "-o", outFile, "-m", model, prompt];
    const child = spawn(binPath, args, {
      cwd: work,
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, CODEX_HOME: home, [envVar]: apiKey, NO_COLOR: "1" },
    });

    let out = "";
    let err = "";
    let killed = false;
    const timer = setTimeout(() => {
      killed = true;
      killTree(child);
    }, timeoutMs);

    child.stdout.on("data", (d) => (out += d.toString()));
    child.stderr.on("data", (d) => (err += d.toString()));
    child.on("error", (e) => {
      clearTimeout(timer);
      resolve({ ok: false, text: "", totalMs: Date.now() - t0, error: `spawn: ${e.message}` });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      let text = "";
      try {
        text = readFileSync(outFile, "utf8");
      } catch {}
      if (!text.trim()) {
        // fallback: the last non-empty line of stdout (the agent's final message)
        text = out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).pop() || "";
      }
      const ok = !killed && code === 0 && text.trim().length > 0;
      resolve({
        ok,
        text,
        totalMs: Date.now() - t0,
        status: code,
        error: killed ? `timeout after ${timeoutMs}ms` : ok ? null : (err || out).replace(/\s+/g, " ").slice(0, 240),
      });
      try {
        rmSync(home, { recursive: true, force: true });
        rmSync(work, { recursive: true, force: true });
      } catch {}
    });
  });
}
