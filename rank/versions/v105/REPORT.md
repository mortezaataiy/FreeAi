# گزارش رتبه‌بندی مدل‌های رایگان — v105

- runId: `2027-01-02T07-13-13Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **92** = میانگین مساوی: سرعت+پایداری **77** (پایداری 100%، سرعت 25) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1.0M → تأیید 16k

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — امتیاز **90** = میانگین مساوی: سرعت+پایداری **71** (پایداری 100%، سرعت 7) · قدرت **100%** (همین اجرا) · محدودیت **100** (ضریب ~1) · کانتکست 1M → تأیید 16k
2. gemini/gemini-3.5-flash-lite — امتیاز **89** = میانگین مساوی: سرعت+پایداری **82** (پایداری 100%، سرعت 43) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k
3. kado/kado — امتیاز **87** = میانگین مساوی: سرعت+پایداری **75** (پایداری 100%، سرعت 20) · قدرت **100%** (همین اجرا) · محدودیت **85** (ضریب 0.85) · کانتکست 66k ✓

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **92** | 77 (پایداری 100% · سرعت 25) | 100% | 100 (~1) | 1.0M → تأیید 16k | 100% | 626 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | orcarouter/z-ai/glm-5.3-flash-free | **90** | 71 (پایداری 100% · سرعت 7) | 100% | 100 (~1) | 1M → تأیید 16k | 100% | 2175 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | gemini/gemini-3.5-flash-lite | **89** | 82 (پایداری 100% · سرعت 43) | 100% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 362 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | kado/kado | **87** | 75 (پایداری 100% · سرعت 20) | 100% | 85 (0.85) | 66k ✓ | 100% | 765 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | **86** | 73 (پایداری 100% · سرعت 15) | 84% | 100 (1) | 1M → تأیید 131k | 100% | 1051 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | pollinations/openai | **75** | 100 (پایداری 100% · سرعت 100) | 75% | 50 (0.5) | 2k ✓ | 100% | 155 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | pollinations/openai-fast | **75** | 99 (پایداری 100% · سرعت 98) | 75% | 50 (0.5) | ✗ در 2k | 100% | 159 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | gemini/gemini-2.5-flash | **72** | 81 (پایداری 100% · سرعت 39) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 393 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | requesty/nvidia/nemotron-3-ultra-550b-a55b | **71** | 62 (پایداری 83% · سرعت 14) | 100% | 50 (0.5) | 1.0M → تأیید 131k | 67% | 1072 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 10 | requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning | **62** | 75 (پایداری 100% · سرعت 21) | 59% | 50 (0.5) | 131k → تأیید 33k | 67% | 734 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | gemini/gemma-4-31b-it | **62** | 46 (پایداری 67% · سرعت 0) | — ٭ | 100 (1) | ✗ در 66k | 23% | 44999 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 70 (پایداری 100% · سرعت 5) | 9% | 100 (1) | 1M → تأیید 131k | 100% | 3474 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | zai/glm-4.6v-flash | **54** | 32 (پایداری 33% · سرعت 29) | 29% | 100 (~1) | ✗ در 66k | 33% | 538 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | requesty/google/gemma-4-31b-it | **52** | 71 (پایداری 100% · سرعت 6) | 34% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2458 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | requesty/nvidia/nemotron-3.5-lightning-30b-a3b | **43** | 70 (پایداری 100% · سرعت 4) | 9% | 50 (0.5) | 1.0M → تأیید 66k | 100% | 4060 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری»، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> درون «سرعت+پایداری»: پایداری ۰٫۶۸۷۵ و سرعت ۰٫۳۱۲۵. «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) به کار رفته.
> «کانتکست»: عدد اعلامی از Metadata مدل هنگام اتصال / نتیجهٔ تست واقعی تا همان اندازه (یا نزدیک‌ترین اندازهٔ قابل تست).
> ٭ قدرت از همین اجرا اندازه‌گیری نشده (اندازه‌گیری نسخهٔ قبل یا تحقیقات قبلی یا فرض ۰٫۴).
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز ضریب سقفشان ۱ فرض شده است: tokenrouter



> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 503
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: HTTP 503
- tokenharbor/mimo-v2.6-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/deepseek-v4.1-flash:free: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.5:free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/qwen/qwen3-coder-free: 401 — کلید نامعتبر/غیرمجاز
- tokenrouter/deepseek/deepseek-v4.1-flash-1017-free: 401 — کلید نامعتبر/غیرمجاز
- tokenrouter/deepseek/deepseek-v4.1-flash-1214-free: 401 — کلید نامعتبر/غیرمجاز
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 401 — کلید نامعتبر/غیرمجاز
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/kimi-k3: 403 — دسترسی ممنوع
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.5-flash: 429 — محدودیت ظرفیت/نرخ
- grexlabs/zhipu/glm-5.3:free: 403 — دسترسی ممنوع
- grexlabs/moonshotai/kimi-k4:free: 403 — دسترسی ممنوع
- grexlabs/deepseek/deepseek-v4:free: 403 — دسترسی ممنوع
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 404
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 400
- aethercomputee/glm-5.3-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/mimo-2.6-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/deepseek-v4.1-flash: 429 — محدودیت ظرفیت/نرخ
- aethercomputee/glm-5.4: 403 — دسترسی ممنوع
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 67
- منابع بررسی‌شده: 22

