# گزارش رتبه‌بندی مدل‌های رایگان — v044

- runId: `2026-12-20T08-45-58Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 80، پایداری 100%، تأخیر 248ms

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 77
2. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — 68
3. gemini/gemini-3.5-flash-lite — 63

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-2.5-flash-lite | 80 | 100% | 248 | 78% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 77 | 100% | 3001 | 100% | 100% | 100% | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | 68 | 100% | 1026 | 100% | 100% | 100% | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 4 | gemini/gemini-3.5-flash-lite | 63 | 100% | 1220 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | grexlabs/moonshotai/kimi-k4:free | 59 | 100% | 22267 | 90% | — | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | grexlabs/deepseek/deepseek-v4:free | 59 | 100% | 28660 | 90% | — | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | pollinations/openai | 50 | 100% | 199 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | grexlabs/zhipu/glm-5.3:free | 50 | 83% | 3076 | 90% | — | — | ~×0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | gemini/gemma-4-31b-it | 46 | 67% | 25497 | 23% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | pollinations/openai-fast | 44 | 83% | 201 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | gemini/gemini-2.5-flash | 27 | 100% | 1471 | 100% | 100% | 100% | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter


> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-2.5-flash-lite, gemini/gemini-3.5-flash-lite, grexlabs/moonshotai/kimi-k4:free, grexlabs/deepseek/deepseek-v4:free, pollinations/openai, grexlabs/zhipu/glm-5.3:free, gemini/gemma-4-31b-it, pollinations/openai-fast

## ۴. مسدود/خطا
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 200
- kilo/nvidia/nemotron-3.5-lightning:free: HTTP 200
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: HTTP 200
- zai/glm-4.6v-flash: HTTP 200
- orcarouter/z-ai/glm-5.3-flash-free: HTTP 200
- zai/glm-4.5-flash: HTTP 200
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- requesty/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aethercomputee/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- regolo/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- kado/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- cloudflare/(none): متغیر تنظیم نشده: CLOUDFLARE_WORKERS_AI_API_KEY, CLOUDFLARE_ACCOUNT_ID
- llmtr/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- llmkiwi/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- inferbase/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- bf16/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- uncensoredlabs/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 465 · LLM7.io (public catalogue): 0 رایگان از 76
- منابع بررسی‌شده: 22

