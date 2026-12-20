# گزارش رتبه‌بندی مدل‌های رایگان — v048

- runId: `2026-12-20T12-04-56Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-3.5-flash-lite — امتیاز 79، پایداری 100%، تأخیر 1695ms

## ۲. سه پشتیبان
1. pollinations/openai — 75
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 73
3. grexlabs/zhipu/glm-5.3:free — 72

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-3.5-flash-lite | 79 | 100% | 1695 | 100% | — | — | ~0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | pollinations/openai | 75 | 100% | 189 | 100% | — | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 73 | 67% | 8460 | 67% | — | — | 1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | grexlabs/zhipu/glm-5.3:free | 72 | 83% | 2857 | 68% | — | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 5 | grexlabs/moonshotai/kimi-k4:free | 71 | 83% | 22672 | 90% | — | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | grexlabs/deepseek/deepseek-v4:free | 71 | 83% | 28743 | 79% | — | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | gemini/gemini-2.5-flash-lite | 70 | 50% | 285 | 0% | — | — | 0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | pollinations/openai-fast | 69 | 83% | 191 | 67% | — | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | gemini/gemini-2.5-flash | 58 | 100% | 513 | 100% | — | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | gemini/gemma-4-31b-it | 56 | 17% | 26152 | 0% | — | — | 1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است (AGENTS.md بند ۵). «~» یعنی سقف روزانه در آن منبع اعلام نشده و فرض ۱٬۰۰۰
> درخواست در روز به کار رفته؛ بدون «~» عدد از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ امتیازشان میانگین مساوی «سرعت+پایداری» و «سقف» است (بدون ضریب قدرت): gemini/gemini-3.5-flash-lite, pollinations/openai, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, grexlabs/zhipu/glm-5.3:free, grexlabs/moonshotai/kimi-k4:free, grexlabs/deepseek/deepseek-v4:free, gemini/gemini-2.5-flash-lite, pollinations/openai-fast, gemini/gemini-2.5-flash, gemini/gemma-4-31b-it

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
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- miarouter/gpt-6.2-sol: HTTP 503
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.5-flash: HTTP 200
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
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

- مدل رایگان تازه در این اجرا: `miarouter/gpt-6.2-astra`، `miarouter/gpt-6.2-sol`، `miarouter/claude-sonnet-5-5`، `miarouter/gpt-6.3-astra`، `miarouter/kimi-k3`، `miarouter/deepseek-v4.1-flash-1017-uncensored`، `miarouter/Matilda-Noxious-II`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 465 · LLM7.io (public catalogue): 0 رایگان از 76
- منابع بررسی‌شده: 22 · تازه‌ها: miarouter (7)

