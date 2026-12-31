# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-31T21:10:38.828Z
- runId: `2026-12-31T20-57-20Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 93٪ = سرعت+پایداری 78 (پایداری 100%، سرعت 30) · قدرت 100% (اندازه‌گیری v097) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 575ms

## ۲. سه پشتیبان
1. kilo/kilo-auto/free — امتیاز 87٪ = سرعت+پایداری 76 (پایداری 100%، سرعت 24) · قدرت 84% (اندازه‌گیری v097) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 131k · تأخیر 712ms
2. kilo/nvidia/nemotron-3.5-super-vl:free — امتیاز 87٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 14) · قدرت 88% (اندازه‌گیری v097) · محدودیت 100 (ضریب 1) · کانتکست 1M → تأیید 131k · تأخیر 1269ms
3. kado/kado — امتیاز 86٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 14) · قدرت 100% (اندازه‌گیری v097) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 1212ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **93** | 78 (پایداری 100% · سرعت 30) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 575 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `kilo/kilo-auto/free` | **87** | 76 (پایداری 100% · سرعت 24) | 84% ٭ | 100 (1) | 256k → تأیید 131k | 90% | 712 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **87** | 73 (پایداری 100% · سرعت 14) | 88% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1269 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `kado/kado` | **86** | 73 (پایداری 100% · سرعت 14) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 1212 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **86** | 73 (پایداری 100% · سرعت 14) | 84% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 1244 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `orcarouter/z-ai/glm-5.3-flash-free` | **85** | 72 (پایداری 100% · سرعت 10) | 84% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1840 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | `gemini/gemini-3.5-flash-lite` | **85** | 71 (پایداری 100% · سرعت 6) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 2699 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **82** | 47 (پایداری 67% · سرعت 3) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 67% | 5581 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 9 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 174 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `pollinations/openai-fast` | **74** | 98 (پایداری 100% · سرعت 92) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 189 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `zai/glm-4.6v-flash` | **69** | 73 (پایداری 100% · سرعت 14) | 34% ٭ | 100 (~1) | 66k ✓ | 90% | 1235 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 12 | `requesty/google/gemma-4-31b-it` | **68** | 71 (پایداری 100% · سرعت 7) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2594 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `gemini/gemini-2.5-flash` | **66** | 64 (پایداری 83% · سرعت 23) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 764 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `gemini/gemma-4-31b-it` | **62** | 46 (پایداری 67% · سرعت 1) | — ٭ | 100 (1) | — | 0% | 25597 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 100 (1) | 1M → تأیید 33k | 33% | 2797 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `zai/glm-4.5-flash` | **56** | 35 (پایداری 50% · سرعت 2) | 33% ٭ | 100 (~1) | 66k ✓ | 33% | 10679 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **53** | 44 (پایداری 50% · سرعت 30) | 67% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 33% | 588 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 18 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **52** | 72 (پایداری 100% · سرعت 12) | 34% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 1497 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 19 | `zai/glm-4.7-flash` | **45** | 22 (پایداری 17% · سرعت 33) | 13% ٭ | 100 (~1) | 66k ✓ | 0% | 535 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 20 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **44** | 71 (پایداری 100% · سرعت 8) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 67% | 2238 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/kilo-auto/free`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `kado/kado`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `orcarouter/z-ai/glm-5.3-flash-free`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `pollinations/openai`، `pollinations/openai-fast`، `zai/glm-4.6v-flash`، `requesty/google/gemma-4-31b-it`، `gemini/gemini-2.5-flash`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `grexlabs/zhipu/glm-5.3:free` — 403 — دسترسی ممنوع
- `grexlabs/moonshotai/kimi-k4:free` — 403 — دسترسی ممنوع
- `grexlabs/deepseek/deepseek-v4:free` — 403 — دسترسی ممنوع
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 404
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `aethercomputee/glm-5.3-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/mimo-2.6-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/deepseek-v4.1-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/glm-5.4` — 403 — دسترسی ممنوع
- `aethercomputee/claude-fable-5.2` — 429 — محدودیت ظرفیت/نرخ
- `regolo/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `cloudflare/(none)` — متغیر تنظیم نشده: CLOUDFLARE_ACCOUNT_ID
- `llmtr/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `llmkiwi/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `inferbase/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `bf16/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `uncensoredlabs/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 477 · LLM7.io (public catalogue): 0 رایگان از 67

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
