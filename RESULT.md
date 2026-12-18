# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-18T22:02:26.865Z
- runId: `2026-12-18T21-55-14Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 77٪، پایداری 100%، تأخیر 301ms، قدرت —

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز 77٪، پایداری 100%، تأخیر 790ms، قدرت —
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 77٪، پایداری 100%، تأخیر 805ms، قدرت —
3. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 71٪، پایداری 100%، تأخیر 1857ms، قدرت 64% (تحقیقات قبلی)

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 77 | 100% | 301 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` | 77 | 100% | 790 | 100% | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 77 | 100% | 805 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 71 | 100% | 1857 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | `tokenharbor/deepseek-v4.1-flash:free` | 67 | 100% | 1429 | 100% | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 6 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 66 | 100% | 783 | 100% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | `gemini/gemini-3.5-flash-lite` | 66 | 100% | 794 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | `tokenharbor/mimo-v2.5:free` | 65 | 100% | 2361 | 57% | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `tokenharbor/mimo-v2.6-flash:free` | 61 | 100% | 1970 | 90% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 10 | `tokenharbor/deepseek-v4-flash:free` | 60 | 100% | 3351 | 100% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 11 | `pollinations/openai` | 50 | 100% | 215 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `pollinations/openai-fast` | 42 | 83% | 244 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | `gemini/gemini-2.5-flash` | 27 | 100% | 776 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `gemini/gemma-4-31b-it` | 22 | 17% | 664 | 0% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `kilo/nvidia/nemotron-3-ultra-550b-a55b:free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `tokenharbor/mimo-v2.6-flash:free`، `tokenharbor/deepseek-v4-flash:free`، `pollinations/openai`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/gpt-6-luna` — HTTP 503
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — HTTP 200
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `zai/glm-4.5-flash` — HTTP 200
- `kilo/nvidia/nemotron-3.5-lightning:free` — HTTP 200
- `tokenrouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 463 · LLM7.io (public catalogue): 0 رایگان از 77

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
