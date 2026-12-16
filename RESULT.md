# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-16T15:05:27.539Z
- runId: `2026-12-16T14-53-06Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
kilo/upstage/solar-mini-4-5-free — امتیاز 77٪، پایداری 100%، تأخیر 768ms، قدرت —

## ۲. سه پشتیبان
1. gemini/gemini-2.5-flash-lite — امتیاز 71٪، پایداری 100%، تأخیر 427ms، قدرت —
2. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 71٪، پایداری 100%، تأخیر 1786ms، قدرت 64% (تحقیقات قبلی)
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 69٪، پایداری 100%، تأخیر 9395ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `kilo/upstage/solar-mini-4-5-free` | 77 | 100% | 768 | 89% | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 2 | `gemini/gemini-2.5-flash-lite` | 71 | 100% | 427 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 71 | 100% | 1786 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 69 | 100% | 9395 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | `gemini/gemini-3.5-flash-lite` | 59 | 100% | 13008 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `gemini/gemma-4-31b-it` | 53 | 50% | 325 | 0% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `pollinations/openai` | 50 | 100% | 198 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 49 | 83% | 6784 | 67% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 9 | `pollinations/openai-fast` | 44 | 83% | 201 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `gemini/gemini-2.5-flash` | 25 | 100% | 2813 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `kilo/upstage/solar-mini-4-5-free`، `gemini/gemini-2.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `gemini/gemma-4-31b-it`، `pollinations/openai`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `tokenharbor/deepseek-v4.1-flash:free` — 403 — دسترسی ممنوع
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `tokenharbor/mimo-v2.5:free` — 403 — دسترسی ممنوع
- `kilo/scaledown/toolcall-fast:free` — HTTP 400
- `mistral/mistral-medium` — 402 — نیاز به اعتبار/پرداخت
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.6-flash:free` — 403 — دسترسی ممنوع
- `miarouter/gpt-6.2-sol` — 401 — کلید نامعتبر/غیرمجاز
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/gpt-6.2-astra` — 401 — کلید نامعتبر/غیرمجاز
- `zai/glm-4.5-flash` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 403 — دسترسی ممنوع
- `kilo/openrouter/free` — HTTP 200
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `miarouter/gpt-6.3-astra` — HTTP 503
- `tokenrouter/z-ai/glm-5.3-flash-free` — timeout/شبکه
- `kilo/scaledown/toolcall:free` — HTTP 400

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: `kilo/upstage/solar-mini-4-5-free`، `kilo/scaledown/toolcall-fast:free`، `kilo/scaledown/toolcall:free`، `kilo/openrouter/free`، `kilo/quiverai/arrow-2.5`، `kilo/recursive/flint-v1.1`، `kilo/subquadratic/subq-savant-1.4`، `kilo/scaledown/toolcall`، `kilo/stealth/glyph-cluster`، `miarouter/gpt-6.2-astra`، `miarouter/gpt-6.2-sol`، `miarouter/claude-sonnet-5-5`، `miarouter/gpt-6.3-astra`، `miarouter/kimi-k3`، `miarouter/Matilda-Noxious-II`، `mistral/codestral-latest`، `mistral/mistral-code-latest`، `mistral/mistral-code-fim-latest`، `mistral/ministral-14b-2512`، `mistral/ministral-14b-latest`، `mistral/ministral-3b-2512`، `mistral/ministral-3b-latest`، `mistral/ministral-8b-2512`، `mistral/ministral-8b-latest`، `mistral/mistral-medium-latest`، `mistral/mistral-medium`، `mistral/mistral-medium-3-5`، `mistral/mistral-medium-3.5`، `mistral/mistral-medium-3`، `mistral/mistral-medium-2604`، `mistral/mistral-vibe-cli-latest`، `mistral/mistral-vibe-cli-with-tools`، `mistral/magistral-medium-latest`، `mistral/mistral-small-2603`، `mistral/mistral-vibe-cli-fast`، `mistral/magistral-small-latest`، `mistral/voxtral-small-2507`، `mistral/voxtral-small-latest`، `mistral/voxtral-mini-2602`، `mistral/voxtral-mini-latest`، `mistral/voxtral-mini-transcribe-3`، `mistral/voxtral-mini-transcribe-3-0`، `mistral/voxtral-mini-transcribe-realtime-2602`، `mistral/voxtral-mini-realtime-2602`، `mistral/voxtral-mini-realtime-latest`، `mistral/voxtral-mini-transcribe-realtime-3`، `mistral/voxtral-mini-transcribe-realtime-3-0`، `mistral/voxtral-small-transcribe-3`، `mistral/voxtral-small-transcribe-3-0`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 0 رایگان از 0 (network: UND_ERR_CONNECT_TIMEOUT) · LLM7.io (public catalogue): 0 رایگان از 80

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
