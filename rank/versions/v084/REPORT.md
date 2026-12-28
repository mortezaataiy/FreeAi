# گزارش رتبه‌بندی مدل‌های رایگان — v084

- runId: `2026-12-28T10-26-16Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **92** = میانگین مساوی: سرعت+پایداری **75** (پایداری 100%، سرعت 21) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1.0M → تأیید 16k

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز **87** = میانگین مساوی: سرعت+پایداری **78** (پایداری 100%، سرعت 28) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k
2. kado/kado — امتیاز **87** = میانگین مساوی: سرعت+پایداری **77** (پایداری 100%، سرعت 25) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 66k ✓
3. orcarouter/z-ai/glm-5.3-flash-free — امتیاز **82** = میانگین مساوی: سرعت+پایداری **71** (پایداری 100%، سرعت 8) · قدرت **75%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1M → تأیید 16k

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **92** | 75 (پایداری 100% · سرعت 21) | 100% | 100 (~1) | 1.0M → تأیید 16k | 100% | 734 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | gemini/gemini-3.5-flash-lite | **87** | 78 (پایداری 100% · سرعت 28) | 100% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 547 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | kado/kado | **87** | 77 (پایداری 100% · سرعت 25) | 100% | 85 (0.85) | 66k ✓ | 100% | 610 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | orcarouter/z-ai/glm-5.3-flash-free | **82** | 71 (پایداری 100% · سرعت 8) | 75% | 100 (~1) | 1M → تأیید 16k | 100% | 1882 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 5 | zai/glm-4.5-flash | **76** | 69 (پایداری 100% · سرعت 2) | 59% | 100 (~1) | 66k ✓ | 67% | 8734 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 6 | pollinations/openai-fast | **75** | 100 (پایداری 100% · سرعت 100) | 75% | 50 (0.5) | ✗ در 2k | 100% | 153 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | pollinations/openai | **74** | 98 (پایداری 100% · سرعت 94) | 75% | 50 (0.5) | 2k ✓ | 100% | 163 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | gemini/gemini-2.5-flash | **71** | 78 (پایداری 100% · سرعت 28) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 543 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | kilo/nvidia/nemotron-3.5-super-vl:free | **69** | 72 (پایداری 100% · سرعت 12) | 34% | 100 (1) | 1M → تأیید 131k | 100% | 1328 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 10 | requesty/google/gemma-4-31b-it | **68** | 71 (پایداری 100% · سرعت 6) | 84% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2664 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **61** | 72 (پایداری 100% · سرعت 11) | 59% | 50 (0.5) | 131k → تأیید 66k | 100% | 1364 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **61** | 72 (پایداری 100% · سرعت 11) | 9% | 100 (1) | 256k → تأیید 131k | 100% | 1386 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 71 (پایداری 100% · سرعت 6) | 9% | 100 (1) | 1M → تأیید 66k | 67% | 2582 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 14 | zai/glm-4.7-flash | **56** | 58 (پایداری 83% · سرعت 1) | 9% | 100 (~1) | 66k ✓ | 100% | 15345 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **43** | 71 (پایداری 100% · سرعت 7) | 9% | 50 (0.5) | 1.0M → تأیید 33k | 67% | 2234 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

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
- tokenrouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: HTTP 500
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/kimi-k3: 403 — دسترسی ممنوع
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- gemini/gemma-4-31b-it: HTTP 503
- grexlabs/zhipu/glm-5.3:free: 403 — دسترسی ممنوع
- grexlabs/moonshotai/kimi-k4:free: 403 — دسترسی ممنوع
- grexlabs/deepseek/deepseek-v4:free: 403 — دسترسی ممنوع
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 400
- requesty/nvidia/nemotron-3-ultra-550b-a55b: HTTP 503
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 482 · LLM7.io (public catalogue): 0 رایگان از 70
- منابع بررسی‌شده: 22

