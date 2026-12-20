# گزارش رتبه‌بندی مدل‌های رایگان — v050

- runId: `2026-12-20T13-06-42Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-3.5-flash-lite — امتیاز 80، پایداری 100%، تأخیر 484ms

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — 75
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — 74
3. kilo/nvidia/nemotron-3.5-super-vl:free — 72

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-3.5-flash-lite | 80 | 100% | 484 | 100% | — | — | ~1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | orcarouter/z-ai/glm-5.3-flash-free | 75 | 100% | 980 | 100% | — | — | ~1 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | 74 | 100% | 1020 | 57% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | kilo/nvidia/nemotron-3.5-super-vl:free | 72 | 100% | 2156 | 90% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | zai/glm-4.5-flash | 71 | 100% | 4652 | 57% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 6 | kilo/nvidia/nemotron-3.5-lightning:free | 70 | 100% | 6014 | 100% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 7 | grexlabs/deepseek/deepseek-v4:free | 70 | 100% | 29004 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 66 | 83% | 10963 | 100% | — | — | 1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 9 | grexlabs/zhipu/glm-5.3:free | 66 | 83% | 23868 | 57% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 10 | grexlabs/moonshotai/kimi-k4:free | 62 | 67% | 23695 | 57% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 11 | zai/glm-4.7-flash | 60 | 50% | 2804 | 0% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 12 | gemini/gemini-2.5-flash | 58 | 100% | 464 | 100% | — | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 13 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | 57 | 100% | 1235 | 90% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | requesty/google/gemma-4-31b-it | 55 | 100% | 2625 | 100% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | 55 | 100% | 2948 | 67% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است (AGENTS.md بند ۵). «~» یعنی سقف روزانه در آن منبع اعلام نشده و ضریب ۱
> (بدون جریمه؛ ممکن است نامحدود باشد) به کار رفته؛ بدون «~» عدد از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemini-3.5-flash-lite, orcarouter/z-ai/glm-5.3-flash-free, kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, kilo/nvidia/nemotron-3.5-super-vl:free, zai/glm-4.5-flash, kilo/nvidia/nemotron-3.5-lightning:free, grexlabs/deepseek/deepseek-v4:free, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, grexlabs/zhipu/glm-5.3:free, grexlabs/moonshotai/kimi-k4:free, zai/glm-4.7-flash, gemini/gemini-2.5-flash, requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning, requesty/google/gemma-4-31b-it, requesty/nvidia/nemotron-3.5-lightning-30b-a3b

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- gemini/gemma-4-31b-it: timeout/شبکه
- pollinations/openai: 402 — نیاز به اعتبار/پرداخت
- pollinations/openai-fast: 402 — نیاز به اعتبار/پرداخت
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 400
- requesty/nvidia/nemotron-3-ultra-550b-a55b: HTTP 400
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
- منابع بررسی‌شده: 21

