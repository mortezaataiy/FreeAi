# گزارش رتبه‌بندی مدل‌های رایگان — v049

- runId: `2026-12-20T12-40-49Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-3.5-flash-lite — امتیاز 71، پایداری 100%، تأخیر 379ms

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 70
2. grexlabs/deepseek/deepseek-v4:free — 70
3. grexlabs/zhipu/glm-5.3:free — 66

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-3.5-flash-lite | 71 | 100% | 379 | 100% | — | — | ~1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 70 | 100% | 22618 | 100% | — | — | 1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | grexlabs/deepseek/deepseek-v4:free | 70 | 100% | 28622 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 4 | grexlabs/zhipu/glm-5.3:free | 66 | 83% | 2855 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 5 | grexlabs/moonshotai/kimi-k4:free | 66 | 83% | 22552 | 90% | — | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | gemini/gemma-4-31b-it | 58 | 50% | 12771 | 0% | — | — | 1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | aihubmix/xiaomi-mimo-v2.6-pro-free | 56 | 67% | 40 | 0% | — | — | 0.5 | [aihubmix.com](https://aihubmix.com) | بدون کارت؛ ۵ درخواست/دقیقه؛ ۱۰۰ درخواست + ۱M توکن در روز به‌ازای هر حساب/مدل (برخی مدل‌ها ۵۰۰ درخواست/روز) |
| 8 | pollinations/openai | 55 | 100% | 217 | 100% | — | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | pollinations/openai-fast | 51 | 83% | 224 | 67% | — | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | aihubmix/coding-glm-5.3-flash-free | 50 | 67% | 95 | 0% | — | — | 0.5 | [aihubmix.com](https://aihubmix.com) | بدون کارت؛ ۵ درخواست/دقیقه؛ ۱۰۰ درخواست + ۱M توکن در روز به‌ازای هر حساب/مدل (برخی مدل‌ها ۵۰۰ درخواست/روز) |
| 11 | gemini/gemini-2.5-flash | 49 | 100% | 514 | 100% | — | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است (AGENTS.md بند ۵). «~» یعنی سقف روزانه در آن منبع اعلام نشده و ضریب ۱
> (بدون جریمه؛ ممکن است نامحدود باشد) به کار رفته؛ بدون «~» عدد از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemini-3.5-flash-lite, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, grexlabs/deepseek/deepseek-v4:free, grexlabs/zhipu/glm-5.3:free, grexlabs/moonshotai/kimi-k4:free, gemini/gemma-4-31b-it, aihubmix/xiaomi-mimo-v2.6-pro-free, pollinations/openai, pollinations/openai-fast, aihubmix/coding-glm-5.3-flash-free, gemini/gemini-2.5-flash

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 200
- kilo/nvidia/nemotron-3.5-lightning:free: HTTP 200
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: HTTP 200
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/z-ai/glm-5.3-flash-free: HTTP 200
- orcarouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: HTTP 200
- zai/glm-4.5-flash: HTTP 200
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 400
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
- منابع بررسی‌شده: 21

