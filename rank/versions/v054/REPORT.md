# گزارش رتبه‌بندی مدل‌های رایگان — v054

- runId: `2026-12-21T05-28-53Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
orcarouter/z-ai/glm-5.3-flash-free — امتیاز 73، پایداری 100%، تأخیر 823ms

## ۲. سه پشتیبان
1. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — 72
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — 72
3. kilo/nvidia/nemotron-3.5-super-vl:free — 71

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | orcarouter/z-ai/glm-5.3-flash-free | 73 | 100% | 823 | 100% | — | — | ~1 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | 72 | 100% | 1044 | 100% | — | — | ~1 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | 72 | 100% | 1227 | 57% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | kilo/nvidia/nemotron-3.5-super-vl:free | 71 | 100% | 1925 | 90% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | kilo/nvidia/nemotron-3.5-lightning:free | 71 | 100% | 2706 | 100% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | zai/glm-4.5-flash | 70 | 100% | 15428 | 67% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 7 | grexlabs/moonshotai/kimi-k4:free | 70 | 100% | 22263 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | gemini/gemini-3.5-flash-lite | 65 | 100% | 2931 | 100% | — | — | 0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | zai/glm-4.6v-flash | 65 | 33% | 246 | 0% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 10 | grexlabs/zhipu/glm-5.3:free | 62 | 67% | 22562 | 67% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 11 | gemini/gemma-4-31b-it | 59 | 17% | 295 | 0% | — | — | 1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | grexlabs/deepseek/deepseek-v4:free | 58 | 50% | 29231 | 67% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 13 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | 55 | 100% | 1156 | 100% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | requesty/google/gemma-4-31b-it | 54 | 100% | 2346 | 100% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | 51 | 83% | 1505 | 100% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 16 | gemini/gemini-2.5-flash | 49 | 100% | 2495 | 100% | — | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است (AGENTS.md بند ۵). «~» یعنی سقف روزانه در آن منبع اعلام نشده و ضریب ۱
> (بدون جریمه؛ ممکن است نامحدود باشد) به کار رفته؛ بدون «~» عدد از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: orcarouter/z-ai/glm-5.3-flash-free, orcarouter/deepseek/deepseek-v4.1-flash-1214-free, kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, kilo/nvidia/nemotron-3.5-super-vl:free, kilo/nvidia/nemotron-3.5-lightning:free, zai/glm-4.5-flash, grexlabs/moonshotai/kimi-k4:free, gemini/gemini-3.5-flash-lite, zai/glm-4.6v-flash, grexlabs/zhipu/glm-5.3:free, gemini/gemma-4-31b-it, grexlabs/deepseek/deepseek-v4:free, requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning, requesty/google/gemma-4-31b-it, requesty/nvidia/nemotron-3.5-lightning-30b-a3b, gemini/gemini-2.5-flash

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 466 · LLM7.io (public catalogue): 0 رایگان از 76
- منابع بررسی‌شده: 22

