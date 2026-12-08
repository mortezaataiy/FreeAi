// Extracts the code from a model answer and runs it against hidden tests,
// in a throw-away directory, with a hard timeout and no network use in the tests.
//
// Generated code is untrusted. Tests here are pure functions only; the child
// process gets a 15s kill timer and a scratch cwd. Do not point this at a
// machine you would not let a stranger's script touch.

import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const SANDBOX = resolve(process.cwd(), ".sandbox");

/** Pull the most likely code block out of a chat answer. */
export function extractCode(text) {
  if (!text) return "";
  const fences = [...text.matchAll(/```([A-Za-z0-9+#-]*)\n?([\s\S]*?)```/g)];
  let code = "";
  if (fences.length) {
    const jsLike = fences.filter((f) => /^(js|javascript|mjs|ts|typescript|jsx|node)$/i.test(f[1] || ""));
    const pick = (jsLike.length ? jsLike : fences).sort((a, b) => b[2].length - a[2].length)[0];
    code = pick[2];
  } else {
    code = text;
  }
  code = code
    .replace(/^\s*```[A-Za-z0-9+#-]*\s*$/gm, "")
    .replace(/^\s*```\s*$/gm, "")
    .trim();

  // If the export keyword is missing, add it so the test file can import.
  if (!/\bexport\b/.test(code)) {
    const fn = code.match(/(?:^|\n)\s*(?:async\s+)?function\s+([A-Za-z_$][\w$]*)/);
    const cls = code.match(/(?:^|\n)\s*class\s+([A-Za-z_$][\w$]*)/);
    code = code.replace(/(^|\n)(\s*)(async\s+)?function\s+/, "$1$2export $3function ");
    if (!/\bexport\b/.test(code)) {
      code = code.replace(/(^|\n)(\s*)class\s+/, "$1$2export class ");
    }
    if (!/\bexport\b/.test(code) && fn) code += `\n\nexport { ${fn[1]} };`;
    else if (!/\bexport\b/.test(code) && cls) code += `\n\nexport { ${cls[1]} };`;
  }
  return code;
}

/**
 * @param {string} code     code to run
 * @param {string} testSrc  ES module source importing "./candidate.mjs", ends by printing JSON {passed,total,fails}
 */
export function runCode(code, testSrc) {
  if (!code || !/[A-Za-z_$]/.test(code)) return { ran: false, passed: 0, total: 0, fails: ["no code returned"] };

  mkdirSync(SANDBOX, { recursive: true });
  const tag = `run-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const candPath = join(SANDBOX, `candidate-${tag}.mjs`);
  const testPath = join(SANDBOX, `test-${tag}.mjs`);

  try {
    writeFileSync(candPath, code, "utf8");
    const imported = testSrc.replace('"./candidate.mjs"', `"./candidate-${tag}.mjs"`);
    writeFileSync(testPath, imported, "utf8");

    const r = spawnSync(process.execPath, [testPath], {
      cwd: SANDBOX,
      timeout: 15000,
      encoding: "utf8",
      env: { PATH: process.env.PATH, NODE_NO_WARNINGS: "1" },
    });

    const out = `${r.stdout || ""}${r.stderr || ""}`;
    const line = [...(r.stdout || "").trim().split("\n")].reverse().find((l) => l.startsWith("{"));
    if (!line) {
      const why = (r.error?.code === "ETIMEDOUT" ? "test run timed out (15s)" : out.replace(/\s+/g, " ").slice(0, 200)) || "no test output";
      return { ran: false, passed: 0, total: 0, fails: [why] };
    }
    try {
      const j = JSON.parse(line);
      return { ran: true, passed: j.passed ?? 0, total: j.total ?? 0, fails: j.fails ?? [] };
    } catch {
      return { ran: false, passed: 0, total: 0, fails: ["unparsable test output"] };
    }
  } finally {
    try {
      rmSync(candPath, { force: true });
      rmSync(testPath, { force: true });
    } catch {}
  }
}

/** Helper the suite files use to build a tiny assert-based test module.
 *  `names` are the symbols the test body uses; they are pulled from the
 *  candidate module (named export, named export on default, or default itself).
 */
export function testModule(body, names = []) {
  const pulls = names
    .map(
      (n) =>
        `const ${n} = __cand[${JSON.stringify(n)}] ?? (__cand.default && __cand.default[${JSON.stringify(n)}]) ?? __cand.default;`,
    )
    .join("\n");
  return `
import * as __cand from "./candidate.mjs";
${pulls}
const fails = [];
let passed = 0;
const eq = (name, got, want) => {
  const a = JSON.stringify(got);
  const b = JSON.stringify(want);
  if (a === b) passed++; else fails.push(name + ": got " + a + " want " + b);
};
${body}
console.log(JSON.stringify({ passed, total: passed + fails.length, fails: fails.slice(0, 4) }));
`;
}
