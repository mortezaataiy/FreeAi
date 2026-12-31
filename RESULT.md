# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-31T03:00:44.660Z
- runId: `2026-12-31T02-50-23Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 95٪ = سرعت+پایداری 84 (پایداری 100%، سرعت 48) · قدرت 100% (اندازه‌گیری v092) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 619ms

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 90٪ = سرعت+پایداری 69 (پایداری 67%، سرعت 73) · قدرت 100% (اندازه‌گیری v092) · محدودیت 100 (ضریب 1) · کانتکست 1.0M → تأیید 131k · تأخیر 412ms
2. kado/kado — امتیاز 89٪ = سرعت+پایداری 83 (پایداری 100%، سرعت 45) · قدرت 100% (اندازه‌گیری v092) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 664ms
3. kilo/kilo-auto/free — امتیاز 85٪ = سرعت+پایداری 80 (پایداری 100%، سرعت 37) · قدرت 75% (اندازه‌گیری v092) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 131k · تأخیر 813ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **95** | 84 (پایداری 100% · سرعت 48) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 619 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **90** | 69 (پایداری 67% · سرعت 73) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 412 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `kado/kado` | **89** | 83 (پایداری 100% · سرعت 45) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 664 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | `kilo/kilo-auto/free` | **85** | 80 (پایداری 100% · سرعت 37) | 75% ٭ | 100 (1) | 256k → تأیید 131k | 90% | 813 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | `gemini/gemini-3.5-flash-lite` | **85** | 71 (پایداری 100% · سرعت 6) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 4638 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **77** | 73 (پایداری 100% · سرعت 13) | 59% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2374 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 7 | `pollinations/openai-fast` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 299 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `pollinations/openai` | **74** | 98 (پایداری 100% · سرعت 94) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 318 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `gemini/gemini-2.5-flash` | **73** | 84 (پایداری 100% · سرعت 50) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 596 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **72** | 83 (پایداری 100% · سرعت 44) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 677 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **70** | 77 (پایداری 100% · سرعت 25) | 34% ٭ | 100 (1) | 256k → تأیید 33k | 57% | 1208 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 12 | `zai/glm-4.6v-flash` | **60** | 32 (پایداری 33% · سرعت 30) | 47% ٭ | 100 (~1) | 66k ✓ | 0% | 989 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 13 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **59** | 76 (پایداری 100% · سرعت 22) | 52% ٭ | 50 (0.5) | 131k → تأیید 33k | 57% | 1337 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `kilo/nvidia/nemotron-3.5-lightning:free` | **57** | 61 (پایداری 83% · سرعت 12) | 9% ٭ | 100 (1) | 1M → تأیید 66k | 33% | 2551 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 15 | `gemini/gemma-4-31b-it` | **54** | 23 (پایداری 33% · سرعت 1) | — ٭ | 100 (1) | — | 0% | 45000 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 16 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **40** | 59 (پایداری 83% · سرعت 7) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 100% | 4493 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `kilo/kilo-auto/free`، `gemini/gemini-3.5-flash-lite`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `pollinations/openai-fast`، `pollinations/openai`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `zai/glm-4.6v-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.5-flash` — 429 — محدودیت ظرفیت/نرخ
- `grexlabs/zhipu/glm-5.3:free` — 403 — دسترسی ممنوع
- `grexlabs/moonshotai/kimi-k4:free` — 403 — دسترسی ممنوع
- `grexlabs/deepseek/deepseek-v4:free` — 403 — دسترسی ممنوع
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 404
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `requesty/google/gemma-4-31b-it` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 68

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
