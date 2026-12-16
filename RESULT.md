# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-16T12:23:14.858Z
- runId: `2026-12-16T12-14-10Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 73٪، پایداری 100%، تأخیر 1283ms، قدرت 64% (تحقیقات قبلی)

## ۲. سه پشتیبان
1. gemini/gemini-2.5-flash-lite — امتیاز 72٪، پایداری 100%، تأخیر 490ms، قدرت —
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 70٪، پایداری 100%، تأخیر 7713ms، قدرت —
3. gemini/gemini-3.5-flash-lite — امتیاز 61٪، پایداری 100%، تأخیر 2327ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 73 | 100% | 1283 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `gemini/gemini-2.5-flash-lite` | 72 | 100% | 490 | 89% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 70 | 100% | 7713 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `gemini/gemini-3.5-flash-lite` | 61 | 100% | 2327 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `gemini/gemma-4-31b-it` | 58 | 50% | 333 | 23% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `pollinations/openai` | 50 | 100% | 255 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | `pollinations/openai-fast` | 44 | 83% | 259 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `gemini/gemini-2.5-flash` | 26 | 100% | 1865 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `gemini/gemma-4-31b-it`، `pollinations/openai`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `tokenharbor/deepseek-v4.1-flash:free` — 403 — دسترسی ممنوع
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `tokenharbor/mimo-v2.5:free` — 403 — دسترسی ممنوع
- `omniroute/kilo-auto/free` — timeout/شبکه
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `orcarouter/orcarouter/free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/deepseek/deepseek-v4.1-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.6-flash:free` — 403 — دسترسی ممنوع
- `kilo/~z-ai/glm-latest:free` — 401 — کلید نامعتبر/غیرمجاز
- `tokenharbor/deepseek-v4-flash:free` — 403 — دسترسی ممنوع
- `kilo/nvidia/nemotron-3.5-lightning:free` — پاسخ نداد
- `kilo/nvidia/nemotron-3.5-super-vl:free` — پاسخ نداد
- `kilo/z-ai/glm-5.3:free` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `zai/glm-4.5-flash` — پاسخ نداد
- `tokenrouter/z-ai/glm-5.3-flash-free` — پاسخ نداد
- `orcarouter/deepseek/deepseek-v4-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.7-flash` — timeout/شبکه
- `orcarouter/z-ai/glm-5.3-flash-free` — timeout/شبکه
- `miarouter/gpt-6-luna` — 401 — کلید نامعتبر/غیرمجاز

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
