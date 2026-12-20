# گزارش رتبه‌بندی مدل‌های رایگان — v051

- runId: `2026-12-20T14-54-12Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
kilo/nvidia/nemotron-3.5-super-vl:free — امتیاز 80، پایداری 100%، تأخیر 968ms

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — 79
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — 77
3. gemini/gemini-3.5-flash-lite — 74

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | kilo/nvidia/nemotron-3.5-super-vl:free | 80 | 100% | 968 | 90% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 2 | orcarouter/z-ai/glm-5.3-flash-free | 79 | 100% | 1063 | 100% | — | — | ~1 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | 77 | 100% | 1344 | 90% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | gemini/gemini-3.5-flash-lite | 74 | 100% | 1071 | 100% | — | — | 0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | zai/glm-4.7-flash | 74 | 100% | 2438 | 90% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 6 | kilo/nvidia/nemotron-3.5-lightning:free | 72 | 100% | 3766 | 33% | — | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 7 | grexlabs/zhipu/glm-5.3:free | 69 | 83% | 2961 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | grexlabs/moonshotai/kimi-k4:free | 66 | 83% | 22242 | 34% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | grexlabs/deepseek/deepseek-v4:free | 66 | 83% | 29766 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 10 | zai/glm-4.6v-flash | 66 | 67% | 2540 | 67% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 11 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | 60 | 100% | 1392 | 90% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | requesty/google/gemma-4-31b-it | 58 | 100% | 2177 | 100% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | zai/glm-4.5-flash | 58 | 50% | 30403 | 0% | — | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | gemini/gemini-2.5-flash | 56 | 100% | 1259 | 100% | — | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | 55 | 100% | 4107 | 90% | — | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است (AGENTS.md بند ۵). «~» یعنی سقف روزانه در آن منبع اعلام نشده و ضریب ۱
> (بدون جریمه؛ ممکن است نامحدود باشد) به کار رفته؛ بدون «~» عدد از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: kilo/nvidia/nemotron-3.5-super-vl:free, orcarouter/z-ai/glm-5.3-flash-free, kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free, gemini/gemini-3.5-flash-lite, zai/glm-4.7-flash, kilo/nvidia/nemotron-3.5-lightning:free, grexlabs/zhipu/glm-5.3:free, grexlabs/moonshotai/kimi-k4:free, grexlabs/deepseek/deepseek-v4:free, zai/glm-4.6v-flash, requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning, requesty/google/gemma-4-31b-it, zai/glm-4.5-flash, gemini/gemini-2.5-flash, requesty/nvidia/nemotron-3.5-lightning-30b-a3b

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- miarouter/gpt-6.2-sol: HTTP 503
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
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

- مدل رایگان تازه در این اجرا: `miarouter/gpt-6.2-astra`، `miarouter/gpt-6.2-sol`، `miarouter/claude-sonnet-5-5`، `miarouter/gpt-6.3-astra`، `miarouter/kimi-k3`، `miarouter/deepseek-v4.1-flash-1017-uncensored`، `miarouter/Matilda-Noxious-II`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 465 · LLM7.io (public catalogue): 0 رایگان از 76
- منابع بررسی‌شده: 22 · تازه‌ها: miarouter (7)

