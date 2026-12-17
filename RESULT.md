# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی عمیق**
- زمان: 2026-12-17T09:07:48.870Z
- runId: `2026-12-17T08-55-22Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: اندازه‌گیری T2 همین اجرا (3 مدل) + تحقیقات قبلی برای 3 مدل
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت قدرت مدل‌ها هم همین‌جا با پروب‌های سخت (T2) اندازه‌گیری شده و جای عدد تحقیقات قبلی را گرفته است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 75٪، پایداری 100%، تأخیر 393ms، قدرت —

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 72٪، پایداری 100%، تأخیر 1533ms، قدرت 64% (تحقیقات قبلی)
2. gemini/gemini-3.5-flash-lite — امتیاز 71٪، پایداری 100%، تأخیر 521ms، قدرت —
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 69٪، پایداری 100%، تأخیر 16442ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 75 | 100% | 393 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 72 | 100% | 1533 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `gemini/gemini-3.5-flash-lite` | 71 | 100% | 521 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 69 | 100% | 16442 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | `tokenharbor/deepseek-v4.1-flash:free` | 67 | 100% | 1412 | 100% | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 6 | `tokenharbor/mimo-v2.5:free` | 66 | 100% | 1870 | 100% | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 7 | `kilo/z-ai/glm-5.3:free` | 65 | 100% | 1155 | 100% | 25% | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | `tokenharbor/mimo-v2.6-flash:free` | 65 | 100% | 3265 | 100% | 95% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 64 | 100% | 1187 | 100% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 10 | `tokenharbor/deepseek-v4-flash:free` | 63 | 100% | 1743 | 100% | 75% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 11 | `pollinations/openai` | 48 | 100% | 282 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `pollinations/openai-fast` | 44 | 83% | 249 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | `gemini/gemini-2.5-flash` | 27 | 100% | 1048 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `pollinations/openai`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `kilo/~z-ai/glm-latest:free` — 401 — کلید نامعتبر/غیرمجاز
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.5-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/gpt-6-luna` — 401 — کلید نامعتبر/غیرمجاز
- `kilo/nvidia/nemotron-3.5-lightning:free` — HTTP 200
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `gemini/gemma-4-31b-it` — timeout/شبکه
- `tokenrouter/z-ai/glm-5.3-flash-free` — timeout/شبکه

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 458 · LLM7.io (public catalogue): 0 رایگان از 78

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
