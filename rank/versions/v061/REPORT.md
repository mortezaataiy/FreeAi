# گزارش رتبه‌بندی مدل‌های رایگان — v061

- runId: `2026-12-22T13-54-22Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-3.5-flash-lite — امتیاز **95** = میانگین مساوی: سرعت+پایداری **100** (پایداری 100%، سرعت 100) · قدرت **100%** (اندازه‌گیری v060) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز **93** = میانگین مساوی: سرعت+پایداری **79** (پایداری 100%، سرعت 32) · قدرت **100%** (اندازه‌گیری v060) · محدودیت **100** (ضریب 1) · کانتکست 1M → تأیید 131k
2. kado/kado — امتیاز **92** = میانگین مساوی: سرعت+پایداری **91** (پایداری 100%، سرعت 71) · قدرت **100%** (اندازه‌گیری v060) · محدودیت **85** (ضریب 0.85) · کانتکست 66k ✓
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **90** = میانگین مساوی: سرعت+پایداری **69** (پایداری 67%، سرعت 75) · قدرت **100%** (اندازه‌گیری v057) · محدودیت **100** (ضریب 1) · کانتکست 1.0M · ✗ در 131k

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-3.5-flash-lite | **95** | 100 (پایداری 100% · سرعت 100) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 428 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | **93** | 79 (پایداری 100% · سرعت 32) | 100% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 1328 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | kado/kado | **92** | 91 (پایداری 100% · سرعت 71) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 606 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | **90** | 69 (پایداری 67% · سرعت 75) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 33% | 571 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **79** | 77 (پایداری 100% · سرعت 28) | 59% ٭ | 100 (1) | 256k → تأیید 66k | 90% | 1549 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | gemini/gemini-2.5-flash | **75** | 90 (پایداری 100% · سرعت 69) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 620 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | requesty/google/gemma-4-31b-it | **70** | 74 (پایداری 100% · سرعت 18) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2384 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 8 | kilo/nvidia/nemotron-3.5-super-vl:free | **70** | 74 (پایداری 100% · سرعت 17) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2487 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 9 | orcarouter/z-ai/glm-5.3-flash-free | **70** | 36 (پایداری 33% · سرعت 43) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 0% | 1008 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 10 | requesty/nvidia/nemotron-3-ultra-550b-a55b | **69** | 72 (پایداری 83% · سرعت 47) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 915 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **64** | 83 (پایداری 100% · سرعت 46) | 58% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 937 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 71 (پایداری 100% · سرعت 8) | 9% ٭ | 100 (1) | 1M → تأیید 66k | 100% | 5152 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | zai/glm-4.5-flash | **57** | 36 (پایداری 50% · سرعت 5) | 34% ٭ | 100 (~1) | 66k ✓ | 33% | 9434 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | gemini/gemma-4-31b-it | **51** | 12 (پایداری 17% · سرعت 2) | — ٭ | 100 (1) | — | 0% | 21630 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **40** | 60 (پایداری 83% · سرعت 8) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 67% | 5582 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری»، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> درون «سرعت+پایداری»: پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵. «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) به کار رفته.
> «کانتکست»: عدد اعلامی از Metadata مدل هنگام اتصال / نتیجهٔ تست واقعی تا همان اندازه (یا نزدیک‌ترین اندازهٔ قابل تست).
> ٭ قدرت از همین اجرا اندازه‌گیری نشده (اندازه‌گیری نسخهٔ قبل یا تحقیقات قبلی یا فرض ۰٫۴).
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter

٭ قدرت بعضی مدل‌ها از اندازه‌گیری نسخهٔ قبل آمده و در همین اجرا تکرار نشده است.


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: timeout/شبکه
- miarouter/kimi-k3: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- pollinations/openai: 402 — نیاز به اعتبار/پرداخت
- pollinations/openai-fast: 402 — نیاز به اعتبار/پرداخت
- grexlabs/zhipu/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- grexlabs/moonshotai/kimi-k4:free: 429 — محدودیت ظرفیت/نرخ
- grexlabs/deepseek/deepseek-v4:free: 429 — محدودیت ظرفیت/نرخ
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

- مدل رایگان تازه در این اجرا: `openrouter/particle-ai/particle-1:free`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 16 رایگان از 475 · LLM7.io (public catalogue): 0 رایگان از 77
- منابع بررسی‌شده: 22

