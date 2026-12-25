# گزارش رتبه‌بندی مدل‌های رایگان — v072

- runId: `2026-12-25T09-33-27Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **91** = میانگین مساوی: سرعت+پایداری **74** (پایداری 100%، سرعت 18) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1.0M → تأیید 16k

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — امتیاز **90** = میانگین مساوی: سرعت+پایداری **71** (پایداری 100%، سرعت 8) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1M → تأیید 16k
2. miarouter/kimi-k3 — امتیاز **90** = میانگین مساوی: سرعت+پایداری **70** (پایداری 100%، سرعت 3) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست ✗ در 66k
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **90** = میانگین مساوی: سرعت+پایداری **69** (پایداری 100%، سرعت 1) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب 1) · کانتکست 1.0M · ✗ در 131k

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **91** | 74 (پایداری 100% · سرعت 18) | 100% | 100 (~1) | 1.0M → تأیید 16k | 100% | 878 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | orcarouter/z-ai/glm-5.3-flash-free | **90** | 71 (پایداری 100% · سرعت 8) | 100% | 100 (~1) | 1M → تأیید 16k | 100% | 1905 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | miarouter/kimi-k3 | **90** | 70 (پایداری 100% · سرعت 3) | 100% | 100 (~1) | ✗ در 66k | 100% | 5000 | [miarouter.online](https://miarouter.online) | اعلام نشده |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | **90** | 69 (پایداری 100% · سرعت 1) | 100% | 100 (1) | 1.0M · ✗ در 131k | 100% | 16871 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | gemini/gemini-3.5-flash-lite | **87** | 77 (پایداری 100% · سرعت 27) | 100% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 588 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | kado/kado | **87** | 76 (پایداری 100% · سرعت 24) | 100% | 85 (0.85) | 66k ✓ | 100% | 672 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 7 | pollinations/openai-fast | **83** | 100 (پایداری 100% · سرعت 100) | 100% | 50 (0.5) | ✗ در 2k | 100% | 159 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **77** | 72 (پایداری 100% · سرعت 12) | 59% | 100 (1) | 256k → تأیید 33k | 67% | 1355 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 9 | zai/glm-4.5-flash | **77** | 70 (پایداری 100% · سرعت 2) | 63% | 100 (~1) | 66k ✓ | 57% | 6781 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 10 | grexlabs/deepseek/deepseek-v4:free | **76** | 60 (پایداری 67% · سرعت 47) | 67% | 100 (~1) | 200k → تأیید 33k | 57% | 341 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 11 | pollinations/openai | **75** | 99 (پایداری 100% · سرعت 98) | 75% | 50 (0.5) | 2k ✓ | 100% | 163 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | grexlabs/zhipu/glm-5.3:free | **73** | 80 (پایداری 100% · سرعت 37) | 38% | 100 (~1) | 200k → تأیید 8k | 100% | 430 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 13 | gemini/gemini-2.5-flash | **70** | 76 (پایداری 100% · سرعت 24) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 653 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | kilo/nvidia/nemotron-3.5-super-vl:free | **69** | 74 (پایداری 100% · سرعت 16) | 34% | 100 (1) | 1M → تأیید 131k | 90% | 968 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 15 | grexlabs/moonshotai/kimi-k4:free | **64** | 57 (پایداری 67% · سرعت 37) | 33% | 100 (~1) | 262k → تأیید 33k | 66% | 429 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 16 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 71 (پایداری 100% · سرعت 8) | 9% | 100 (1) | 1M → تأیید 131k | 100% | 1954 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **60** | 71 (پایداری 100% · سرعت 8) | 59% | 50 (0.5) | 131k → تأیید 33k | 67% | 2124 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 18 | requesty/google/gemma-4-31b-it | **60** | 71 (پایداری 100% · سرعت 6) | 59% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2489 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 19 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **36** | 49 (پایداری 67% · سرعت 10) | 9% | 50 (0.5) | 1.0M → تأیید 131k | 100% | 1651 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری»، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> درون «سرعت+پایداری»: پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵. «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) به کار رفته.
> «کانتکست»: عدد اعلامی از Metadata مدل هنگام اتصال / نتیجهٔ تست واقعی تا همان اندازه (یا نزدیک‌ترین اندازهٔ قابل تست).
> ٭ قدرت از همین اجرا اندازه‌گیری نشده (اندازه‌گیری نسخهٔ قبل یا تحقیقات قبلی یا فرض ۰٫۴).
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter




## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: HTTP 404
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- gemini/gemma-4-31b-it: timeout/شبکه
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 400
- requesty/nvidia/nemotron-3-ultra-550b-a55b: HTTP 502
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 475 · LLM7.io (public catalogue): 0 رایگان از 70
- منابع بررسی‌شده: 22

