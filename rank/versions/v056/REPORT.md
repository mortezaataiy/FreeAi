# گزارش رتبه‌بندی مدل‌های رایگان — v056

- runId: `2026-12-21T13-38-17Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-3.5-flash-lite — امتیاز **82** = میانگین مساوی: سرعت+پایداری **87** (پایداری 100%، سرعت 58) · قدرت **75%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k

## ۲. سه پشتیبان
1. zai/glm-4.5-flash — امتیاز **80** = میانگین مساوی: سرعت+پایداری **66** (پایداری 50%، سرعت 100) · قدرت **75%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 66k ✓
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز **77** = میانگین مساوی: سرعت+پایداری **73** (پایداری 100%، سرعت 12) · قدرت **59%** (همین اجرا) · محدودیت **100** (ضریب 1) · کانتکست 256k → تأیید 66k
3. kilo/nvidia/nemotron-3.5-super-vl:free — امتیاز **75** = میانگین مساوی: سرعت+پایداری **74** (پایداری 100%، سرعت 17) · قدرت **50%** (همین اجرا) · محدودیت **100** (ضریب 1) · کانتکست 1M → تأیید 131k

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-3.5-flash-lite | **82** | 87 (پایداری 100% · سرعت 58) | 75% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 460 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | zai/glm-4.5-flash | **80** | 66 (پایداری 50% · سرعت 100) | 75% | 100 (~1) | 66k ✓ | 33% | 266 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 3 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **77** | 73 (پایداری 100% · سرعت 12) | 59% | 100 (1) | 256k → تأیید 66k | 100% | 2221 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | kilo/nvidia/nemotron-3.5-super-vl:free | **75** | 74 (پایداری 100% · سرعت 17) | 50% | 100 (1) | 1M → تأیید 131k | 90% | 1541 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | grexlabs/moonshotai/kimi-k4:free | **73** | 69 (پایداری 100% · سرعت 1) | 50% | 100 (~1) | 262k → تأیید 2k | 90% | 22273 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | grexlabs/deepseek/deepseek-v4:free | **73** | 69 (پایداری 100% · سرعت 1) | 50% | 100 (~1) | 200k → تأیید 4k | 79% | 28583 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | gemini/gemini-2.5-flash | **72** | 80 (پایداری 100% · سرعت 35) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 766 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | grexlabs/zhipu/glm-5.3:free | **69** | 69 (پایداری 100% · سرعت 1) | 38% | 100 (~1) | 200k → تأیید 4k | 68% | 22267 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **62** | 76 (پایداری 100% · سرعت 23) | 59% | 50 (0.5) | 131k → تأیید 33k | 57% | 1164 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 10 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | **62** | 35 (پایداری 50% · سرعت 1) | 50% | 100 (1) | ✗ در 66k | 33% | 24801 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 11 | requesty/google/gemma-4-31b-it | **61** | 72 (پایداری 100% · سرعت 12) | 59% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2290 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 71 (پایداری 100% · سرعت 9) | 9% | 100 (1) | 1M → تأیید 33k | 90% | 3104 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | orcarouter/z-ai/glm-5.3-flash-free | **55** | 66 (پایداری 83% · سرعت 29) | 0% | 100 (~1) | 1M · ✗ در 131k | 67% | 913 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 14 | zai/glm-4.7-flash | **54** | 62 (پایداری 83% · سرعت 15) | 0% | 100 (~1) | ✗ در 33k | 57% | 1722 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 15 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **51** | 54 (پایداری 67% · سرعت 25) | 0% | 100 (~1) | 1.0M · ✗ در 131k | 33% | 1070 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 16 | gemini/gemma-4-31b-it | **51** | 12 (پایداری 17% · سرعت 1) | — ٭ | 100 (1) | — | 0% | 32288 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 17 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **43** | 71 (پایداری 100% · سرعت 6) | 9% | 50 (0.5) | 1.0M → تأیید 131k | 100% | 4501 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری»، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> درون «سرعت+پایداری»: پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵. «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) به کار رفته.
> «کانتکست»: عدد اعلامی از Metadata مدل هنگام اتصال / نتیجهٔ تست واقعی تا همان اندازه (یا نزدیک‌ترین اندازهٔ قابل تست).
> ٭ قدرت از همین اجرا اندازه‌گیری نشده (اندازه‌گیری نسخهٔ قبل یا تحقیقات قبلی یا فرض ۰٫۴).
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter



> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 400
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 468 · LLM7.io (public catalogue): 0 رایگان از 77
- منابع بررسی‌شده: 22

