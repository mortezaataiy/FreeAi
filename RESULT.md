# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-25T23:02:15.569Z
- runId: `2026-12-25T22-48-52Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (26 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 91٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 14) · قدرت 100% (اندازه‌گیری v072) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 1049ms

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — امتیاز 90٪ = سرعت+پایداری 71 (پایداری 100%، سرعت 8) · قدرت 100% (اندازه‌گیری v072) · محدودیت 100 (ضریب ~1) · کانتکست 1M → تأیید 16k · تأخیر 1868ms
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 90٪ = سرعت+پایداری 69 (پایداری 100%، سرعت 1) · قدرت 100% (اندازه‌گیری v072) · محدودیت 100 (ضریب 1) · کانتکست 1.0M · ✗ در 131k · تأخیر 21470ms
3. gemini/gemini-3.5-flash-lite — امتیاز 89٪ = سرعت+پایداری 81 (پایداری 100%، سرعت 38) · قدرت 100% (اندازه‌گیری v072) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 396ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **91** | 73 (پایداری 100% · سرعت 14) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1049 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `orcarouter/z-ai/glm-5.3-flash-free` | **90** | 71 (پایداری 100% · سرعت 8) | 100% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1868 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **90** | 69 (پایداری 100% · سرعت 1) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 100% | 21470 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `gemini/gemini-3.5-flash-lite` | **89** | 81 (پایداری 100% · سرعت 38) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 396 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `kado/kado` | **88** | 79 (پایداری 100% · سرعت 32) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 469 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 6 | `pollinations/openai-fast` | **83** | 99 (پایداری 100% · سرعت 96) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 159 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **77** | 72 (پایداری 100% · سرعت 10) | 59% ٭ | 100 (1) | 256k → تأیید 33k | 90% | 1551 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | `zai/glm-4.5-flash` | **77** | 70 (پایداری 100% · سرعت 3) | 63% ٭ | 100 (~1) | 66k ✓ | 67% | 4976 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 9 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 152 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `gemini/gemini-2.5-flash` | **72** | 80 (پایداری 100% · سرعت 35) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 437 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 11 | `zai/glm-4.6v-flash` | **71** | 72 (پایداری 100% · سرعت 10) | — ٭ | 100 (~1) | — | 90% | 1534 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 12 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **68** | 71 (پایداری 100% · سرعت 7) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2082 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 73 (پایداری 100% · سرعت 15) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 1033 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `requesty/google/gemma-4-31b-it` | **60** | 71 (پایداری 100% · سرعت 6) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2357 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2586 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `zai/glm-4.7-flash` | **57** | 70 (پایداری 100% · سرعت 5) | 0% ٭ | 100 (~1) | ✗ در 33k | 100% | 3369 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `gemini/gemma-4-31b-it` | **54** | 23 (پایداری 33% · سرعت 1) | — ٭ | 100 (1) | — | 0% | 11218 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 18 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **36** | 48 (پایداری 67% · سرعت 7) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 33% | 2133 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/z-ai/glm-5.3-flash-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `kado/kado`، `pollinations/openai-fast`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `zai/glm-4.5-flash`، `pollinations/openai`، `gemini/gemini-2.5-flash`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `requesty/google/gemma-4-31b-it`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `zai/glm-4.6v-flash`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 404
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 401 — کلید نامعتبر/غیرمجاز
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — 403 — دسترسی ممنوع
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 476 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
