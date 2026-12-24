# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-24T23:01:24.894Z
- runId: `2026-12-24T22-49-19Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (26 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 77 (پایداری 100%، سرعت 25) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 909ms

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 19) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب 1) · کانتکست 1.0M → تأیید 131k · تأخیر 1222ms
2. orcarouter/z-ai/glm-5.3-flash-free — امتیاز 91٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 13) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب ~1) · کانتکست 1M → تأیید 16k · تأخیر 1799ms
3. gemini/gemini-3.5-flash-lite — امتیاز 88٪ = سرعت+پایداری 78 (پایداری 100%، سرعت 30) · قدرت 100% (اندازه‌گیری v068) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 774ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 77 (پایداری 100% · سرعت 25) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 909 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 75 (پایداری 100% · سرعت 19) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 1222 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `orcarouter/z-ai/glm-5.3-flash-free` | **91** | 73 (پایداری 100% · سرعت 13) | 100% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1799 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 4 | `gemini/gemini-3.5-flash-lite` | **88** | 78 (پایداری 100% · سرعت 30) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 774 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `kado/kado` | **85** | 71 (پایداری 100% · سرعت 7) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 3470 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 6 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **84** | 77 (پایداری 100% · سرعت 25) | 75% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 911 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 7 | `pollinations/openai` | **83** | 100 (پایداری 100% · سرعت 100) | 100% ٭ | 50 (0.5) | 2k ✓ | 100% | 228 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `pollinations/openai-fast` | **83** | 100 (پایداری 100% · سرعت 99) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 230 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **78** | 74 (پایداری 100% · سرعت 17) | 59% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 1312 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 10 | `zai/glm-4.5-flash` | **74** | 71 (پایداری 100% · سرعت 6) | 50% ٭ | 100 (~1) | 66k ✓ | 67% | 3707 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 11 | `gemini/gemini-2.5-flash` | **71** | 79 (پایداری 100% · سرعت 32) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 704 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `zai/glm-4.6v-flash` | **71** | 74 (پایداری 100% · سرعت 18) | — ٭ | 100 (~1) | — | 90% | 1253 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 13 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 9) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2469 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `gemini/gemma-4-31b-it` | **62** | 46 (پایداری 67% · سرعت 1) | — ٭ | 100 (1) | — | 23% | 16270 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 75 (پایداری 100% · سرعت 20) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 1151 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 16 | `kilo/nvidia/nemotron-3.5-lightning:free` | **61** | 73 (پایداری 100% · سرعت 13) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 67% | 1698 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | `zai/glm-4.7-flash` | **57** | 72 (پایداری 100% · سرعت 11) | 0% ٭ | 100 (~1) | ✗ در 33k | 100% | 2065 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 18 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **36** | 47 (پایداری 67% · سرعت 5) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 33% | 4921 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/z-ai/glm-5.3-flash-free`، `gemini/gemini-3.5-flash-lite`، `kado/kado`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `pollinations/openai`، `pollinations/openai-fast`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `zai/glm-4.5-flash`، `gemini/gemini-2.5-flash`، `requesty/google/gemma-4-31b-it`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `zai/glm-4.6v-flash`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 404
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — HTTP 503
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `grexlabs/zhipu/glm-5.3:free` — 429 — محدودیت ظرفیت/نرخ
- `grexlabs/moonshotai/kimi-k4:free` — 429 — محدودیت ظرفیت/نرخ
- `grexlabs/deepseek/deepseek-v4:free` — 429 — محدودیت ظرفیت/نرخ
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `requesty/nvidia/nemotron-3-ultra-550b-a55b` — HTTP 503
- `aethercomputee/glm-5.3-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/mimo-2.6-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/deepseek-v4.1-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/glm-5.4` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 475 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
