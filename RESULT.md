# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-17T05:52:46.563Z
- runId: `2026-12-17T05-44-59Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 69٪، پایداری 100%، تأخیر 1971ms، قدرت 64% (تحقیقات قبلی)

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 69٪، پایداری 100%، تأخیر 21195ms، قدرت —
2. tokenharbor/deepseek-v4.1-flash:free — امتیاز 65٪، پایداری 100%، تأخیر 1518ms، قدرت 100% (تحقیقات قبلی)
3. tokenharbor/mimo-v2.5:free — امتیاز 64٪، پایداری 100%، تأخیر 2312ms، قدرت 97% (تحقیقات قبلی)

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 69 | 100% | 1971 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 69 | 100% | 21195 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `tokenharbor/deepseek-v4.1-flash:free` | 65 | 100% | 1518 | 100% | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | `tokenharbor/mimo-v2.5:free` | 64 | 100% | 2312 | 100% | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 5 | `gemini/gemini-3.5-flash-lite` | 63 | 100% | 534 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 61 | 100% | 864 | 100% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | `tokenharbor/deepseek-v4-flash:free` | 60 | 100% | 1792 | 100% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 8 | `tokenharbor/mimo-v2.6-flash:free` | 59 | 100% | 2457 | 90% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `pollinations/openai` | 40 | 100% | 255 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `gemini/gemini-2.5-flash-lite` | 36 | 17% | 91 | 0% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 11 | `pollinations/openai-fast` | 33 | 83% | 304 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `gemini/gemini-2.5-flash` | 26 | 100% | 555 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenharbor/deepseek-v4-flash:free`، `tokenharbor/mimo-v2.6-flash:free`، `pollinations/openai`، `gemini/gemini-2.5-flash-lite`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `kilo/~z-ai/glm-latest:free` — 401 — کلید نامعتبر/غیرمجاز
- `gemini/gemma-4-31b-it` — HTTP 503
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/gpt-6-luna` — 401 — کلید نامعتبر/غیرمجاز
- `kilo/nvidia/nemotron-3.5-lightning:free` — HTTP 200
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `kilo/z-ai/glm-5.3:free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `zai/glm-4.5-flash` — HTTP 200
- `tokenrouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 458 · LLM7.io (public catalogue): 0 رایگان از 78

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
