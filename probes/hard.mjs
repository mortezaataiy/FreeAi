// Hard-tier probes (T2): slow, multi-turn or context-heavy. Only models that
// already passed the basic suite (probes/suites.mjs) reach this tier.
// Imported by rank/run.mjs; every score is machine-graded — hidden tests,
// exact strings, exact numbers. No LLM judge, no human opinion.

import { chatWithRetry } from "./lib/client.mjs";
import { extractCode, runCode, testModule } from "./lib/coderun.mjs";
const slug = (s) => String(s).replace(/[^A-Za-z0-9._-]+/g, "-").replace(/-+/g, "-").slice(0, 80);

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

const round2 = (n) => Math.round(n * 100) / 100;

export const SALTS = ["QX-7741-RT", "ZP-2160-MK"];

/** ~140k chars of plausible module code with one needle at ~70% depth. */
function deepContext() {
  const rows = [];
  for (let i = 0; i < 420; i++) {
    rows.push(`// module ${i}: pipeline stage ${i % 11}, owner team-${i % 5}`);
    rows.push(`export function stage${i}(input, opts = {}) {`);
    rows.push(`  const limit = opts.limit ?? ${(i * 53) % 900};`);
    rows.push(`  const scaled = input.map((x) => x * ${(i % 7) + 1} + limit);`);
    rows.push(`  return scaled.filter((v) => v !== ${i % 17});`);
    rows.push(`}`);
    rows.push("");
  }
  const at = Math.floor(rows.length * 0.7);
  rows.splice(at, 0, `export const MIGRATION_SALT = "${SALTS[1]}"; // do not rotate without a migration`);
  return rows.join("\n");
}

const HARD_CODE_PROMPT = `Write a JavaScript ES module exporting exactly two functions.

1) mergeIntervals(intervals): input is an array of [start, end] integer pairs, not necessarily sorted.
   Merge every overlapping or touching interval (a pair where start === previous end counts as touching)
   and return the merged intervals sorted by start. Return [] for an empty input. Do not mutate the input.

2) parseDuration(s): input is a string like "1h30m", "45s", "2h", "90m", "1h0m30s", "10m5s" or ""
   using the units h (hours), m (minutes), s (seconds), always in that order. Return the total number of
   seconds as an integer. An empty string returns 0. Missing units count as 0.

Return ONLY the code in one fenced block, no explanation.`;

const HARD_CODE_TESTS = testModule(
  `
eq("merge basic", mergeIntervals([[1,3],[2,6],[8,10],[15,18]]), [[1,6],[8,10],[15,18]]);
eq("merge touching", mergeIntervals([[1,4],[4,5]]), [[1,5]]);
eq("merge empty", mergeIntervals([]), []);
eq("merge single", mergeIntervals([[1,2]]), [[1,2]]);
eq("merge unsorted", mergeIntervals([[5,6],[1,2]]), [[1,2],[5,6]]);
eq("merge contained", mergeIntervals([[1,10],[2,3]]), [[1,10]]);
eq("merge dup start", mergeIntervals([[2,3],[2,2],[3,4]]), [[2,4]]);
eq("merge disjoint", mergeIntervals([[1,2],[3,4]]), [[1,2],[3,4]]);
eq("dur 1h30m", parseDuration("1h30m"), 5400);
eq("dur 45s", parseDuration("45s"), 45);
eq("dur 2h", parseDuration("2h"), 7200);
eq("dur 90m", parseDuration("90m"), 5400);
eq("dur 1h0m30s", parseDuration("1h0m30s"), 3630);
eq("dur 0s", parseDuration("0s"), 0);
eq("dur 10m5s", parseDuration("10m5s"), 605);
eq("dur empty", parseDuration(""), 0);
`,
  ["mergeIntervals", "parseDuration"],
);

const BUGGY_LOWERBOUND = `export function lowerBound(arr, x) {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}`;

const BUG_HUNT_PROMPT = `This ES module has a logic bug. Fix it and return ONLY the corrected module in one fenced block.

\`\`\`js
${BUGGY_LOWERBOUND}
\`\`\`

lowerBound must return the index of the FIRST element >= x (the insertion point), on a sorted array:
lowerBound([1,2,2,2,3], 2) -> 1
lowerBound([1,3,5], 4) -> 2
lowerBound([1,3,5], 0) -> 0
lowerBound([1,3,5], 6) -> 3
lowerBound([], 2) -> 0
lowerBound([2,2,2], 2) -> 0`;

const BUG_HUNT_TESTS = testModule(
  `
eq("dups", lowerBound([1,2,2,2,3], 2), 1);
eq("gap", lowerBound([1,3,5], 4), 2);
eq("below", lowerBound([1,3,5], 0), 0);
eq("above", lowerBound([1,3,5], 6), 3);
eq("empty", lowerBound([], 2), 0);
eq("all same", lowerBound([2,2,2], 2), 0);
eq("first", lowerBound([1,2,3], 1), 0);
eq("last", lowerBound([1,2,3], 3), 2);
`,
  ["lowerBound"],
);

const CONSTRAINT_STACK_PROMPT = `Follow ALL of these constraints in your final answer. Do not explain anything.
1. Output exactly 6 lines and no blank lines.
2. Line 1 is exactly: HEADER
3. Lines 2 through 5 must each start with "- " (dash, space) followed by exactly 3 words.
4. Line 6 is exactly: FOOTER
5. The four descriptions must all be different from each other.
6. Your answer must contain no digits and no semicolons.
7. Lines 2 through 5 must be lowercase only.
8. The whole answer must have at most 20 space-separated tokens.`;

function gradeConstraintStack(text) {
  const lines = String(text || "").split("\n").map((l) => l.trim()).filter(Boolean);
  const mid = lines.slice(1, 5);
  const descs = mid.map((l) => l.replace(/^-\s*/, "").trim());
  const checks = [
    lines.length === 6,
    lines[0] === "HEADER",
    mid.length === 4 && mid.every((l) => /^- \S+ \S+ \S+$/.test(l)),
    lines[5] === "FOOTER",
    new Set(descs).size === 4 && descs.every((d) => d.length > 0),
    !/[0-9\u06F0-\u06F9;؛]/.test(text || ""),
    mid.every((l) => l === l.toLowerCase()),
    (text || "").trim().split(/\s+/).filter(Boolean).length <= 20,
  ];
  const met = checks.filter(Boolean).length;
  return { score: met / checks.length, detail: `${met}/8 constraints met${met === 8 ? "" : " → " + checks.map((c, i) => (c ? "" : `#${i + 1}`)).filter(Boolean).join(" ")}` };
}

const LONG_OUTPUT_PROMPT = `Write exactly 25 lines, nothing before or after them.
Line n must have the exact form: STEP nn: <exactly four words describing task nn>
where nn is that line number zero-padded to two digits (01, 02, ... 25) and the counter after STEP is the
same number. No blank lines, no headings, no explanation, no bullet characters.`;

function gradeLongOutput(text) {
  const lines = String(text || "")
    .replace(/^\s*```[a-z]*\s*$/gim, "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const re = /^STEP (\d{2}): (?:\S+ ){3}\S+$/;
  let good = 0;
  for (let i = 0; i < 25; i++) {
    const want = String(i + 1).padStart(2, "0");
    const line = lines[i] || "";
    const m = line.match(re);
    if (m && m[1] === want) good++;
  }
  const exact = good / 25;
  return { score: round2(exact), detail: `${good}/25 lines correct, ${lines.length} lines total` };
}

const TOOL_CHAIN_TOOLS = [
  {
    type: "function",
    function: {
      name: "search_orders",
      description: "Look up orders by customer, order id or status. Returns matching orders.",
      parameters: {
        type: "object",
        properties: { query: { type: "string", description: "search text, e.g. an order id" } },
        required: ["query"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "refund_order",
      description: "Refund a single paid order. Requires the exact order id.",
      parameters: {
        type: "object",
        properties: {
          orderId: { type: "string", description: "exact order id such as A-1042" },
          reason: { type: "string", description: "short reason for the refund" },
        },
        required: ["orderId", "reason"],
      },
    },
  },
];

function toolArgs(call) {
  try {
    return JSON.parse(call?.function?.arguments || "{}");
  } catch {
    return {};
  }
}

async function runToolChain({ provider, model, apiKey }) {
  const first = await chatWithRetry(
    {
      baseUrl: provider.baseUrl,
      apiKey,
      model,
      tools: TOOL_CHAIN_TOOLS,
      maxTokens: 700,
      timeoutMs: 120000,
      messages: [
        {
          role: "user",
          content:
            "Refund order A-1042 for the customer. You must call search_orders first to confirm the order, then call refund_order with its exact id. Never answer in prose and never guess an id.",
        },
      ],
    },
    { retries: 1, backoffMs: 5000, label: `${slug(model)}/tool-chain-1` },
  );
  if (!first.ok) return { score: 0, detail: `step1 ${first.error}`, ttftMs: first.ttftMs, totalMs: first.totalMs, outTokens: 0 };

  const search = (first.toolCalls || []).find((c) => c?.function?.name === "search_orders");
  const totalMs = first.totalMs;
  if (!search) {
    const direct = (first.toolCalls || []).find((c) => c?.function?.name === "refund_order");
    return {
      score: direct ? 0.4 : 0,
      detail: direct ? "skipped lookup, refunded directly" : `no tool call (${(first.text || "").slice(0, 60)})`,
      ttftMs: first.ttftMs,
      totalMs,
      outTokens: first.outTokens,
    };
  }
  const queryOk = /a-?1042/i.test(String(toolArgs(search).query || ""));

  const toolMsg = {
    role: "tool",
    tool_call_id: search.id || "call_1",
    content: JSON.stringify({
      orders: [
        { id: "A-1042", amount: 4999, currency: "USD", status: "paid", customer: "acme" },
        { id: "A-1043", amount: 1200, currency: "USD", status: "refunded", customer: "acme" },
      ],
    }),
  };
  const second = await chatWithRetry(
    {
      baseUrl: provider.baseUrl,
      apiKey,
      model,
      tools: TOOL_CHAIN_TOOLS,
      maxTokens: 700,
      timeoutMs: 120000,
      messages: [
        { role: "user", content: "Refund order A-1042 now." },
        { role: "assistant", content: first.text || "", tool_calls: first.toolCalls },
        toolMsg,
      ],
    },
    { retries: 1, backoffMs: 5000, label: `${slug(model)}/tool-chain-2` },
  );

  const refund = (second.toolCalls || []).find((c) => c?.function?.name === "refund_order");
  const idOk = refund && /^A-1042$/i.test(String(toolArgs(refund).orderId || ""));
  const r = idOk ? 1 : refund ? 0.7 : 0.5;
  return {
    score: queryOk ? r : Math.min(r, 0.5),
    detail: `${queryOk ? "lookup ok" : "lookup query off"} · ${refund ? (idOk ? "refund A-1042" : `refund wrong id ${toolArgs(refund).orderId}`) : "no refund call"}`,
    ttftMs: second.ttftMs,
    totalMs: totalMs + second.totalMs,
    outTokens: first.outTokens + second.outTokens,
  };
}

const PERSIAN_RULE_PROMPT =
  "قیمت یک محصول ۳٬۰۰۰٬۰۰۰ تومان است. اول ۲۰٪ تخفیف اعمال کن و بعد روی مبلغ تخفیف‌خورده ۵٪ مالیات اضافه کن. فقط عدد نهایی را با رقم فارسی بنویس و هیچ توضیحی نده.";

export const SUITES = [
  {
    id: "code-hard",
    group: "code",
    label: "دو تابع + ۱۶ تست مخفی",
    maxTokens: 1800,
    timeoutMs: 200000,
    messages: () => [{ role: "user", content: HARD_CODE_PROMPT }],
    code: { tests: HARD_CODE_TESTS },
  },
  {
    id: "bug-hunt",
    group: "code",
    label: "دیباگ الگوریتم ظریف (lowerBound)",
    maxTokens: 1400,
    timeoutMs: 160000,
    messages: () => [{ role: "user", content: BUG_HUNT_PROMPT }],
    code: { tests: BUG_HUNT_TESTS },
  },
  {
    id: "needle-deep",
    group: "context",
    label: "سوزن در کانتکست ~۱۴۰ هزار کاراکتری",
    maxTokens: 400,
    timeoutMs: 300000,
    messages: () => [
      {
        role: "user",
        content: `Source file:\n\n${deepContext()}\n\n-- end of file --\n\nWhat is the exact string value of MIGRATION_SALT? Reply with the value only.`,
      },
    ],
    score: (r) => {
      const hit = (r.text || "").includes(SALTS[1]);
      return { score: hit ? 1 : 0, detail: hit ? "salt found" : "salt missing" };
    },
  },
  {
    id: "constraint-stack",
    group: "format",
    label: "۸ محدودیت همزمان",
    maxTokens: 700,
    timeoutMs: 140000,
    messages: () => [{ role: "user", content: CONSTRAINT_STACK_PROMPT }],
    score: (r) => gradeConstraintStack(r.text),
  },
  {
    id: "tool-chain",
    group: "agentic",
    label: "زنجیرهٔ دو ابزار (lookup → refund)",
    custom: runToolChain,
  },
  {
    id: "persian-rule",
    group: "multilingual",
    label: "قاعدهٔ دو مرحله‌ای فارسی + رقم فارسی",
    maxTokens: 400,
    timeoutMs: 120000,
    messages: () => [{ role: "user", content: PERSIAN_RULE_PROMPT }],
    score: (r) => {
      const t = toAsciiDigits(r.text);
      const ok = /2520000/.test(t.replace(/[٬,\s]/g, ""));
      if (ok) return { score: 1, detail: "2,520,000 درست" };
      if (/2400000/.test(t)) return { score: 0.3, detail: "تخفیف بدون مالیات" };
      return { score: 0, detail: `عدد نهایی غلط یا غایب (${(r.text || "").slice(0, 40)})` };
    },
  },
  {
    id: "long-output",
    group: "format",
    label: "۲۵ خط شماره‌دار بدون drift",
    maxTokens: 1800,
    timeoutMs: 200000,
    messages: () => [{ role: "user", content: LONG_OUTPUT_PROMPT }],
    score: (r) => gradeLongOutput(r.text),
  },
];

export async function runProbe(provider, model, apiKey, suite) {
  const t0 = Date.now();
  if (suite.custom) {
    const out = await suite.custom({ provider, model, apiKey });
    return {
      probe: suite.id,
      group: suite.group,
      label: suite.label,
      ok: true,
      score: round2(out.score),
      detail: out.detail || "",
      ttftMs: out.ttftMs ?? null,
      totalMs: out.totalMs ?? 0,
      outTokens: out.outTokens ?? 0,
      wallMs: Date.now() - t0,
    };
  }

  const r = await chatWithRetry(
    {
      baseUrl: provider.baseUrl,
      apiKey,
      model,
      messages: suite.messages(),
      tools: suite.tools,
      maxTokens: suite.maxTokens,
      timeoutMs: suite.timeoutMs,
    },
    { retries: 2, backoffMs: 6000, label: `${slug(model)}/${suite.id}` },
  );

  const rec = {
    probe: suite.id,
    group: suite.group,
    label: suite.label,
    ok: r.ok,
    score: 0,
    detail: "",
    ttftMs: r.ttftMs,
    totalMs: r.totalMs,
    outTokens: r.outTokens,
    status: r.status,
    error: r.ok ? undefined : r.error,
    wallMs: Date.now() - t0,
    chars: (r.text || "").length,
    preview: (r.text || "").replace(/\s+/g, " ").slice(0, 160),
  };
  if (!r.ok) {
    rec.detail = r.error || "request failed";
    return rec;
  }

  if (suite.code) {
    const code = extractCode(r.text);
    const res = runCode(code, suite.code.tests);
    rec.score = res.total ? Math.round((res.passed / res.total) * 100) / 100 : 0;
    rec.detail = res.ran ? `${res.passed}/${res.total} tests${res.fails.length ? ` · ${res.fails[0]}` : ""}` : `not runnable · ${res.fails[0]}`;
    rec.tests = { passed: res.passed, total: res.total, fails: res.fails };
    return rec;
  }

  const s = suite.score(r);
  rec.score = round2(s.score);
  rec.detail = s.detail;
  return rec;
}

export function aggregate(records) {
  const groups = {};
  for (const r of records) (groups[r.group] ??= []).push(r.score);
  const scores = {};
  for (const [g, arr] of Object.entries(groups)) scores[g] = round2(arr.reduce((a, b) => a + b, 0) / arr.length);
  const answered = records.filter((r) => r.ok);
  return {
    scores,
    total: round2(records.reduce((a, r) => a + r.score, 0) / records.length),
    reliability: round2(answered.length / records.length),
    avgTotalMs: Math.round(records.reduce((a, r) => a + r.totalMs, 0) / records.length),
  };
}

