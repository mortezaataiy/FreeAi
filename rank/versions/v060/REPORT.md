# گزارش رتبه‌بندی مدل‌های رایگان — v060

- runId: `2026-12-22T09-36-04Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **93** = میانگین مساوی: سرعت+پایداری **78** (پایداری 100%، سرعت 29) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1.0M → تأیید 16k

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز **92** = میانگین مساوی: سرعت+پایداری **77** (پایداری 100%، سرعت 28) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب 1) · کانتکست 1M → تأیید 131k
2. gemini/gemini-3.5-flash-lite — امتیاز **91** = میانگین مساوی: سرعت+پایداری **89** (پایداری 100%، سرعت 66) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k
3. kado/kado — امتیاز **88** = میانگین مساوی: سرعت+پایداری **80** (پایداری 100%، سرعت 36) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 66k ✓

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **93** | 78 (پایداری 100% · سرعت 29) | 100% | 100 (~1) | 1.0M → تأیید 16k | 100% | 958 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | **92** | 77 (پایداری 100% · سرعت 28) | 100% | 100 (1) | 1M → تأیید 131k | 100% | 994 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | gemini/gemini-3.5-flash-lite | **91** | 89 (پایداری 100% · سرعت 66) | 100% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 418 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | kado/kado | **88** | 80 (پایداری 100% · سرعت 36) | 100% | 85 (0.85) | 66k ✓ | 100% | 768 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | orcarouter/z-ai/glm-5.3-flash-free | **85** | 80 (پایداری 100% · سرعت 35) | 75% | 100 (~1) | 1M → تأیید 16k | 100% | 795 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 6 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **79** | 77 (پایداری 100% · سرعت 27) | 59% | 100 (1) | 256k → تأیید 66k | 100% | 1025 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 7 | grexlabs/deepseek/deepseek-v4:free | **75** | 50 (پایداری 67% · سرعت 13) | 75% | 100 (~1) | 200k → تأیید 131k | 57% | 2128 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | requesty/nvidia/nemotron-3-ultra-550b-a55b | **71** | 80 (پایداری 100% · سرعت 34) | 84% | 50 (0.5) | 1.0M → تأیید 131k | 100% | 799 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 9 | gemini/gemini-2.5-flash | **70** | 75 (پایداری 100% · سرعت 21) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 1309 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | requesty/google/gemma-4-31b-it | **69** | 73 (پایداری 100% · سرعت 13) | 84% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2099 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | kilo/nvidia/nemotron-3.5-super-vl:free | **69** | 72 (پایداری 100% · سرعت 11) | 34% | 100 (1) | 1M → تأیید 131k | 90% | 2460 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 12 | zai/glm-4.5-flash | **68** | 70 (پایداری 100% · سرعت 4) | 34% | 100 (~1) | 66k ✓ | 67% | 7167 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 13 | grexlabs/zhipu/glm-5.3:free | **64** | 74 (پایداری 100% · سرعت 15) | 19% | 100 (~1) | 200k → تأیید 131k | 43% | 1780 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 14 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **62** | 78 (پایداری 100% · سرعت 29) | 58% | 50 (0.5) | 131k → تأیید 33k | 100% | 936 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | kilo/nvidia/nemotron-3.5-lightning:free | **61** | 72 (پایداری 100% · سرعت 11) | 9% | 100 (1) | 1M → تأیید 66k | 67% | 2420 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | gemini/gemma-4-31b-it | **61** | 43 (پایداری 17% · سرعت 100) | — ٭ | 100 (1) | — | 0% | 274 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 17 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **44** | 74 (پایداری 100% · سرعت 15) | 9% | 50 (0.5) | 1.0M → تأیید 66k | 100% | 1795 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری»، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> درون «سرعت+پایداری»: پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵. «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) به کار رفته.
> «کانتکست»: عدد اعلامی از Metadata مدل هنگام اتصال / نتیجهٔ تست واقعی تا همان اندازه (یا نزدیک‌ترین اندازهٔ قابل تست).
> ٭ قدرت از همین اجرا اندازه‌گیری نشده (اندازه‌گیری نسخهٔ قبل یا تحقیقات قبلی یا فرض ۰٫۴).
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter



> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/deepseek/deepseek-v4.1-flash-1214-free: HTTP 503
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- pollinations/openai: 402 — نیاز به اعتبار/پرداخت
- pollinations/openai-fast: 402 — نیاز به اعتبار/پرداخت
- grexlabs/moonshotai/kimi-k4:free: HTTP 200
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 404
- aethercomputee/glm-5.3-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/mimo-2.6-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/deepseek-v4.1-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/glm-5.4: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/claude-fable-5.2: 429 — محدودیت ظرفیت/نرخ
- regolo/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- cloudflare/(none): متغیر تنظیم نشده: CLOUDFLARE_ACCOUNT_ID
- llmtr/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- llmkiwi/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- inferbase/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- bf16/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- uncensoredlabs/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 474 · LLM7.io (public catalogue): 0 رایگان از 77
- منابع بررسی‌شده: 22

