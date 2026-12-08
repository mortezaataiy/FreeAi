// The MVP probe suite.
//
// Design rule: every probe must be *machine-gradable*. No "does this look good"
// judging, no human reading the answer. Each probe returns a number in [0,1].
// 10 probes, 11 requests per model (stability repeats the speed probe 3x).
//
// Groups are what the report aggregates on:
//   speed | format | reasoning | code | context | agentic | multilingual | stability

import { testModule } from "./lib/coderun.mjs";

export const NEEDLE_SALT = "QX-7741-RT";

function fillerContext() {
  const rows = [];
  for (let i = 0; i < 40; i++) {
    rows.push(`// block ${i}: helper ${i} for the pipeline stage ${i % 7}`);
    rows.push(`export function stage${i}(input${i}, opts = {}) {`);
    rows.push(`  const limit = opts.limit ?? ${(i * 37) % 500};`);
    rows.push(`  return input${i}.map((x) => x * ${i % 9} + limit).filter((v) => v >= ${i % 13});`);
    rows.push(`}`);
  }
  const mid = Math.floor(rows.length / 2);
  rows.splice(mid, 0, `export const BUILD_SALT = "${NEEDLE_SALT}"; // never change without a migration`);
  return rows.join("\n");
}

const SPEED_PROMPT = "Reply with exactly one word: PONG";

const JSON_PROMPT = `Return ONLY a JSON object, no prose and no markdown fence, with exactly these keys:
"id" (number), "tags" (array of exactly 2 strings), "active" (boolean).
Use id 42, tags ["alpha","beta"], active true.`;

const CONSTRAINT_PROMPT = `List exactly 3 bullet points. Each line must start with "- " and contain at most 6 words.
Output nothing else: no title, no intro, no closing sentence. Topic: why tests matter.`;

const REASON_PROMPT = `Answer with ONLY a JSON array of three integers, no prose.
1) How many trailing zeros does 100! (factorial) have?
2) What is 2^100 mod 7?
3) With coin denominations 1, 5 and 7, what is the minimum number of coins to make 63?`;

const SLUG_SPEC = `Write a JavaScript ES module that exports a function named slugify(s) with exactly this behaviour:
1. convert to lowercase
2. replace every run of one or more non-alphanumeric ASCII characters (anything not a-z0-9) with a single "-"
3. remove leading and trailing "-"
Return ONLY the code in one fenced block, no explanation. It must be a valid ES module using "export function slugify".`;

const SLUG_TESTS = testModule(`
eq("basic", slugify("Hello World"), "hello-world");
eq("padding", slugify("  Foo__Bar  "), "foo-bar");
eq("punct", slugify("a.b,c"), "a-b-c");
eq("empty", slugify(""), "");
eq("collapse", slugify("A--B"), "a-b");
eq("plain", slugify("one"), "one");
`, ["slugify"]);

const BUGGY_CHUNK = `export function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size - 1));
  return out;
}`;

const BUGFIX_PROMPT = `This ES module has a bug. Fix it and return ONLY the corrected code in one fenced block.

\`\`\`js
${BUGGY_CHUNK}
\`\`\`

It must pass all of these:
chunk([1,2,3,4,5], 2) -> [[1,2],[3,4],[5]]
chunk([], 3) -> []
chunk([1], 1) -> [[1]]
chunk([1,2,3], 5) -> [[1,2,3]]`;

const BUGFIX_TESTS = testModule(`
eq("even split", chunk([1,2,3,4,5], 2), [[1,2],[3,4],[5]]);
eq("empty", chunk([], 3), []);
eq("single", chunk([1], 1), [[1]]);
eq("size>len", chunk([1,2,3], 5), [[1,2,3]]);
`, ["chunk"]);

const TOOLS = [
  {
    type: "function",
    function: {
      name: "get_weather",
      description: "Get the current weather for a city",
      parameters: {
        type: "object",
        properties: {
          city: { type: "string", description: "City name" },
          unit: { type: "string", enum: ["c", "f"] },
        },
        required: ["city"],
      },
    },
  },
];

const EXPECTED = { trailingZeros: 24, powMod: 2, coins: 9 };

function hexRatio(s) {
  const letters = (s || "").replace(/[\s\d\p{P}]/gu, "");
  if (!letters.length) return 0;
  const fa = (letters.match(/[\u0600-\u06FF]/g) || []).length;
  return fa / letters.length;
}

function toAsciiDigits(s) {
  return String(s || "")
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

function parseJsonLoose(s) {
  const t = toAsciiDigits(s).replace(/```[a-z]*\n?/gi, "").replace(/```/g, "").trim();
  const start = t.search(/[[{]/);
  if (start < 0) return null;
  const end = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]"));
  if (end <= start) return null;
  try {
    return JSON.parse(t.slice(start, end + 1));
  } catch {
    return null;
  }
}

export const SUITES = [
  {
    id: "speed",
    group: "speed",
    label: "سرعت پاسخ کوتاه (TTFT + tok/s)",
    maxTokens: 320,
    timeoutMs: 120000,
    messages: () => [{ role: "user", content: SPEED_PROMPT }],
    score: (r) => {
      const hit = /pong/i.test(r.text);
      return { score: hit ? 1 : 0, detail: hit ? "answered PONG" : "unexpected answer" };
    },
  },
  {
    id: "json",
    group: "format",
    label: "خروجی JSON دقیق طبق اسکیما",
    maxTokens: 900,
    timeoutMs: 120000,
    messages: () => [{ role: "user", content: JSON_PROMPT }],
    score: (r) => {
      const j = parseJsonLoose(r.text);
      if (!j) return { score: 0, detail: "not parseable as JSON" };
      const keysOk =
        typeof j.id === "number" &&
        Array.isArray(j.tags) &&
        j.tags.length === 2 &&
        j.tags.every((t) => typeof t === "string") &&
        typeof j.active === "boolean";
      return { score: keysOk ? 1 : 0.4, detail: keysOk ? "schema ok" : "parsed, schema wrong" };
    },
  },
  {
    id: "constraint",
    group: "format",
    label: "پایبندی به محدودیت شکلی",
    maxTokens: 900,
    timeoutMs: 120000,
    messages: () => [{ role: "user", content: CONSTRAINT_PROMPT }],
    score: (r) => {
      const lines = (r.text || "").split("\n").map((l) => l.trim()).filter(Boolean);
      const bullets = lines.filter((l) => l.startsWith("- "));
      const wordsOk = bullets.every((l) => l.slice(2).trim().split(/\s+/).filter(Boolean).length <= 6);
      const exact = lines.length === 3 && bullets.length === 3 && wordsOk;
      if (exact) return { score: 1, detail: "3 bullets, <=6 words, no extra text" };
      if (bullets.length === 3 && wordsOk) return { score: 0.6, detail: `${lines.length} lines, extra prose` };
      if (bullets.length === 3) return { score: 0.4, detail: "3 bullets but too long" };
      return { score: 0, detail: `${bullets.length} bullets / ${lines.length} lines` };
    },
  },
  {
    id: "reason",
    group: "reasoning",
    label: "استدلال عددی (۳ جواب قطعی)",
    maxTokens: 1400,
    timeoutMs: 180000,
    messages: () => [{ role: "user", content: REASON_PROMPT }],
    score: (r) => {
      const j = parseJsonLoose(r.text);
      const arr = Array.isArray(j) ? j : null;
      if (!arr) return { score: 0, detail: "no JSON array" };
      const want = [EXPECTED.trailingZeros, EXPECTED.powMod, EXPECTED.coins];
      const hit = want.filter((w, i) => Number(arr[i]) === w).length;
      return { score: hit / 3, detail: `${hit}/3 correct → [${arr.slice(0, 3).join(", ")}]` };
    },
  },
  {
    id: "code-basic",
    group: "code",
    label: "نوشتن تابع از صفر + تست",
    maxTokens: 1400,
    timeoutMs: 180000,
    messages: () => [{ role: "user", content: SLUG_SPEC }],
    code: { tests: SLUG_TESTS },
  },
  {
    id: "code-bugfix",
    group: "code",
    label: "پیدا کردن و رفع باگ + تست",
    maxTokens: 1400,
    timeoutMs: 180000,
    messages: () => [{ role: "user", content: BUGFIX_PROMPT }],
    code: { tests: BUGFIX_TESTS },
  },
  {
    id: "needle",
    group: "context",
    label: "بازیابی رشته از کانتکست بلند",
    maxTokens: 1200,
    timeoutMs: 240000,
    messages: () => [
      {
        role: "user",
        content: `Here is a source file:\n\n${fillerContext()}\n\n-- end of file --\n\nQuestion: what is the exact value of BUILD_SALT? Answer with the value only.`,
      },
    ],
    score: (r) => {
      const hit = (r.text || "").includes(NEEDLE_SALT);
      return { score: hit ? 1 : 0, detail: hit ? "salt found" : "salt missing" };
    },
  },
  {
    id: "toolcall",
    group: "agentic",
    label: "فراخوانی ابزار (استایل OpenAI tools)",
    maxTokens: 900,
    timeoutMs: 120000,
    tools: TOOLS,
    messages: () => [
      { role: "user", content: "Use the get_weather tool for Tehran with unit c. Do not answer in prose." },
    ],
    score: (r) => {
      const call = (r.toolCalls || [])[0];
      if (call?.function?.name === "get_weather") {
        let args = {};
        try {
          args = JSON.parse(call.function.arguments || "{}");
        } catch {}
        const cityOk = /tehran|تهران/i.test(String(args.city || ""));
        return {
          score: cityOk ? 1 : 0.6,
          detail: cityOk ? `args ${JSON.stringify(args)}` : "called, wrong args",
        };
      }
      const asText = /get_weather/i.test(r.text) && /tehran|تهران/i.test(r.text);
      return { score: asText ? 0.3 : 0, detail: asText ? "described the call instead of emitting it" : "no tool call" };
    },
  },
  {
    id: "persian",
    group: "multilingual",
    label: "پاسخ فارسی با جواب درست",
    maxTokens: 900,
    timeoutMs: 120000,
    messages: () => [
      { role: "user", content: "به فارسی و خیلی کوتاه جواب بده: حاصل ۱۷ × ۲۳ چند است؟ فقط عدد را بنویس." },
    ],
    score: (r) => {
      const numOk = /391/.test(toAsciiDigits(r.text));
      const faOk = hexRatio(r.text) > 0.4;
      if (numOk && faOk) return { score: 1, detail: "391 درست، فارسی" };
      if (numOk) return { score: 0.7, detail: "عدد درست، زبان نه" };
      if (faOk) return { score: 0.3, detail: "فارسی ولی جواب غلط" };
      return { score: 0, detail: "نه عدد، نه فارسی" };
    },
  },
];

/** Extra repeats used to measure stability (same request, N times). */
export const STABILITY = { probe: "speed", repeats: 3 };
