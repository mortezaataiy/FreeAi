// Kilo is probed through its own CLI (`kilo run --format json`): the gateway only
// behaves for the official client. Each call runs in a temp cwd with no
// auto-approval, so the agent cannot touch this project.
import { spawn, spawnSync } from "node:child_process";
import { tmpdir } from "node:os";

// The CLI path is machine-specific, so it never lives in the repo:
//   KILO_CLI_PATH overrides everything, otherwise we let spawn resolve `kilo` on PATH.
export function resolveKiloPath(explicit) {
  const p = process.env.KILO_CLI_PATH || explicit;
  return p && p.trim() ? p.trim() : "kilo";
}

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

export function kiloRun({ cliPath, model, prompt, timeoutMs = 120000 }) {
  return new Promise((resolve) => {
    const t0 = Date.now();
    const bin = resolveKiloPath(cliPath);
    const args = ["run", "--format", "json", "-m", `kilo/${model}`, prompt];
    let child;
    try {
      child = spawn(bin, args, {
        cwd: tmpdir(),
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
        env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0" },
      });
    } catch (e) {
      resolve({ ok: false, text: "", totalMs: 0, error: `spawn: ${e.message}` });
      return;
    }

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
      const hint =
        e.code === "ENOENT"
          ? `kilo CLI not found (${bin}). Install it (npm i -g @kilocode/cli) or set KILO_CLI_PATH.`
          : `spawn: ${e.message}`;
      resolve({ ok: false, text: "", totalMs: Date.now() - t0, error: hint });
    });
    child.on("close", (code) => {
      clearTimeout(timer);
      const texts = [];
      let tokens = 0;
      let cost = null;
      let resolved = null;
      let failure = null;
      for (const line of out.split(/\r?\n/)) {
        const s = line.trim();
        if (!s.startsWith("{")) continue;
        let ev;
        try {
          ev = JSON.parse(s);
        } catch {
          continue;
        }
        if (ev?.type === "text" && ev.part?.text) texts.push(ev.part.text);
        if (ev?.type === "step_finish") {
          tokens += ev.part?.tokens?.output || 0;
          if (ev.part?.cost !== undefined) cost = ev.part.cost;
          resolved = ev.part?.model ? `${ev.part.model.providerID}/${ev.part.model.modelID}` : resolved;
        }
        if (ev?.type === "error") {
          failure = String(ev.error?.message || ev.error?.name || JSON.stringify(ev.error || {})).slice(0, 200);
        }
      }
      const text = texts.join("");
      const ok = !killed && !failure && (text.length > 0 || code === 0);
      resolve({
        ok,
        text,
        totalMs: Date.now() - t0,
        tokens,
        cost,
        resolvedModel: resolved,
        status: code,
        error: killed
          ? `timeout after ${timeoutMs}ms`
          : failure || (ok ? null : `exit ${code}: ${err.replace(/\s+/g, " ").slice(0, 200)}`),
      });
    });
  });
}
