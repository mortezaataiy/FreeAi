# گزارش رتبه‌بندی مدل‌های رایگان — v065

- runId: `2026-12-23T13-39-30Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **92** = میانگین مساوی: سرعت+پایداری **75** (پایداری 100%، سرعت 21) · قدرت **100%** (اندازه‌گیری v064) · محدودیت **100** (ضریب 1) · کانتکست 1.0M → تأیید 131k

## ۲. سه پشتیبان
1. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز **91** = میانگین مساوی: سرعت+پایداری **74** (پایداری 100%، سرعت 16) · قدرت **100%** (اندازه‌گیری v064) · محدودیت **100** (ضریب ~1) · کانتکست 1.0M → تأیید 16k
2. gemini/gemini-3.5-flash-lite — امتیاز **89** = میانگین مساوی: سرعت+پایداری **82** (پایداری 100%، سرعت 43) · قدرت **100%** (اندازه‌گیری v064) · محدودیت **85** (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k
3. kado/kado — امتیاز **87** = میانگین مساوی: سرعت+پایداری **76** (پایداری 100%، سرعت 22) · قدرت **100%** (اندازه‌گیری v064) · محدودیت **85** (ضریب 0.85) · کانتکست 66k ✓

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | **92** | 75 (پایداری 100% · سرعت 21) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 1129 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | **91** | 74 (پایداری 100% · سرعت 16) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1435 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | gemini/gemini-3.5-flash-lite | **89** | 82 (پایداری 100% · سرعت 43) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 545 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | kado/kado | **87** | 76 (پایداری 100% · سرعت 22) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 1048 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free | **87** | 76 (پایداری 100% · سرعت 22) | 84% ٭ | 100 (1) | 256k → تأیید 131k | 67% | 1086 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | orcarouter/z-ai/glm-5.3-flash-free | **83** | 73 (پایداری 100% · سرعت 13) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1779 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | kilo/nvidia/nemotron-3.5-super-vl:free | **82** | 71 (پایداری 100% · سرعت 8) | 75% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 3060 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | **81** | 57 (پایداری 83% · سرعت 1) | 84% ٭ | 100 (1) | 1M → تأیید 131k | 67% | 40034 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 9 | pollinations/openai | **79** | 86 (پایداری 100% · سرعت 56) | 100% ٭ | 50 (0.5) | 2k ✓ | 100% | 419 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | gemini/gemini-2.5-flash | **72** | 80 (پایداری 100% · سرعت 35) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 669 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 11 | pollinations/openai-fast | **72** | 66 (پایداری 50% · سرعت 100) | 100% ٭ | 50 (0.5) | ✗ در 2k | 67% | 235 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | gemini/gemma-4-31b-it | **63** | 49 (پایداری 33% · سرعت 83) | — ٭ | 100 (1) | — | 0% | 283 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 13 | kilo/nvidia/nemotron-3.5-lightning:free | **60** | 72 (پایداری 100% · سرعت 9) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2594 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 14 | requesty/nvidia/nemotron-3-ultra-550b-a55b | **56** | 35 (پایداری 50% · سرعت 0) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 0% | 52627 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | zai/glm-4.7-flash | **45** | 36 (پایداری 50% · سرعت 7) | 0% ٭ | 100 (~1) | ✗ در 33k | 33% | 3554 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |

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
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/kimi-k3: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.5-flash: timeout/شبکه
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- grexlabs/zhipu/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- grexlabs/moonshotai/kimi-k4:free: 429 — محدودیت ظرفیت/نرخ
- grexlabs/deepseek/deepseek-v4:free: 429 — محدودیت ظرفیت/نرخ
- freeinference/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- aihubmix/glm-4.7-flash-free: HTTP 200
- aihubmix/coding-glm-5.3-flash-free: HTTP 200
- aihubmix/coding-glm-5.4-free: HTTP 200
- aihubmix/xiaomi-mimo-v2.6-pro-free: HTTP 200
- aihubmix/nemotron-3-ultra-550b-a55b-free: HTTP 200
- requesty/nvidia/nemotron-3.5-lightning-30b-a3b: 429 — محدودیت ظرفیت/نرخ
- requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning: 429 — محدودیت ظرفیت/نرخ
- requesty/google/gemma-4-31b-it: 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 474 · LLM7.io (public catalogue): 0 رایگان از 72
- منابع بررسی‌شده: 22

