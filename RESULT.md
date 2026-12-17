# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-17T22:06:29.840Z
- runId: `2026-12-17T22-00-06Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 79٪، پایداری 100%، تأخیر 318ms، قدرت —

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 77٪، پایداری 100%، تأخیر 921ms، قدرت —
2. kilo/~recursive/flint-latest:free — امتیاز 73٪، پایداری 100%، تأخیر 1867ms، قدرت —
3. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 72٪، پایداری 100%، تأخیر 1624ms، قدرت 64% (تحقیقات قبلی)

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 79 | 100% | 318 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 77 | 100% | 921 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `kilo/~recursive/flint-latest:free` | 73 | 100% | 1867 | 90% | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 72 | 100% | 1624 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | `kilo/z-ai/glm-5.3:free` | 71 | 100% | 3640 | 100% | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `tokenharbor/deepseek-v4.1-flash:free` | 68 | 100% | 1290 | 100% | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 7 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 67 | 100% | 818 | 100% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 8 | `tokenharbor/mimo-v2.5:free` | 67 | 100% | 1614 | 90% | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `tokenharbor/deepseek-v4-flash:free` | 62 | 100% | 1747 | 100% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 10 | `tokenharbor/mimo-v2.6-flash:free` | 61 | 100% | 2358 | 90% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 11 | `gemini/gemini-3.5-flash-lite` | 60 | 100% | 3761 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `pollinations/openai` | 50 | 100% | 250 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | `pollinations/openai-fast` | 43 | 83% | 264 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 14 | `gemini/gemini-2.5-flash` | 25 | 100% | 3562 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/~recursive/flint-latest:free`، `kilo/z-ai/glm-5.3:free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenharbor/deepseek-v4-flash:free`، `tokenharbor/mimo-v2.6-flash:free`، `gemini/gemini-3.5-flash-lite`، `pollinations/openai`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `gemini/gemma-4-31b-it` — timeout/شبکه
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/gpt-6-luna` — 401 — کلید نامعتبر/غیرمجاز
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `zai/glm-4.5-flash` — HTTP 200
- `tokenrouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `kilo/~z-ai/glm-latest:free` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: `kilo/~recursive/flint-latest:free`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 459 · LLM7.io (public catalogue): 0 رایگان از 77

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
