# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی عمیق**
- زمان: 2026-12-20T09:06:33.558Z
- runId: `2026-12-20T08-45-58Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: اندازه‌گیری T2 همین اجرا (3 مدل) + تحقیقات قبلی برای 2 مدل
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت قدرت مدل‌ها هم همین‌جا با پروب‌های سخت (T2) اندازه‌گیری شده و جای عدد تحقیقات قبلی را گرفته است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 80٪، پایداری 100%، تأخیر 248ms، قدرت —

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 77٪، پایداری 100%، تأخیر 3001ms، قدرت 100% (همین اجرا)
2. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 68٪، پایداری 100%، تأخیر 1026ms، قدرت 100% (همین اجرا)
3. gemini/gemini-3.5-flash-lite — امتیاز 63٪، پایداری 100%، تأخیر 1220ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 80 | 100% | 248 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 77 | 100% | 3001 | 100% | 100% | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 68 | 100% | 1026 | 100% | 100% | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 4 | `gemini/gemini-3.5-flash-lite` | 63 | 100% | 1220 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `grexlabs/moonshotai/kimi-k4:free` | 59 | 100% | 22267 | 90% | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | `grexlabs/deepseek/deepseek-v4:free` | 59 | 100% | 28660 | 90% | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | `pollinations/openai` | 50 | 100% | 199 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `grexlabs/zhipu/glm-5.3:free` | 50 | 83% | 3076 | 90% | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | `gemini/gemma-4-31b-it` | 46 | 67% | 25497 | 23% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `pollinations/openai-fast` | 44 | 83% | 201 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `gemini/gemini-2.5-flash` | 27 | 100% | 1471 | 100% | 100% | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `gemini/gemini-3.5-flash-lite`، `grexlabs/moonshotai/kimi-k4:free`، `grexlabs/deepseek/deepseek-v4:free`، `pollinations/openai`، `grexlabs/zhipu/glm-5.3:free`، `gemini/gemma-4-31b-it`، `pollinations/openai-fast`


## ۴. مسدود / تست‌نشده
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 400
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `kilo/nvidia/nemotron-3.5-lightning:free` — HTTP 200
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — HTTP 200
- `zai/glm-4.6v-flash` — HTTP 200
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `zai/glm-4.5-flash` — HTTP 200
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — timeout/شبکه
- `miarouter/kimi-k3` — timeout/شبکه
- `miarouter/deepseek-v4.1-flash-1017` — timeout/شبکه
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `requesty/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aethercomputee/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `regolo/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `kado/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `cloudflare/(none)` — متغیر تنظیم نشده: CLOUDFLARE_WORKERS_AI_API_KEY, CLOUDFLARE_ACCOUNT_ID
- `llmtr/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `llmkiwi/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `inferbase/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `bf16/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `uncensoredlabs/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 465 · LLM7.io (public catalogue): 0 رایگان از 76

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
