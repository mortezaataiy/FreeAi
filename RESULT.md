# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-22T23:15:00.734Z
- runId: `2026-12-22T22-59-48Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (24 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز 93٪ = سرعت+پایداری 78 (پایداری 100%، سرعت 29) · قدرت 100% (اندازه‌گیری v060) · محدودیت 100 (ضریب 1) · کانتکست 1M → تأیید 131k · تأخیر 935ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز 90٪ = سرعت+پایداری 85 (پایداری 100%، سرعت 53) · قدرت 100% (اندازه‌گیری v060) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 524ms
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 90٪ = سرعت+پایداری 70 (پایداری 100%، سرعت 3) · قدرت 100% (اندازه‌گیری v057) · محدودیت 100 (ضریب 1) · کانتکست 1.0M · ✗ در 131k · تأخیر 10426ms
3. kado/kado — امتیاز 89٪ = سرعت+پایداری 82 (پایداری 100%، سرعت 42) · قدرت 100% (اندازه‌گیری v060) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 650ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` | **93** | 78 (پایداری 100% · سرعت 29) | 100% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 935 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 2 | `gemini/gemini-3.5-flash-lite` | **90** | 85 (پایداری 100% · سرعت 53) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 524 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **90** | 70 (پایداری 100% · سرعت 3) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 100% | 10426 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `kado/kado` | **89** | 82 (پایداری 100% · سرعت 42) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 650 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **78** | 76 (پایداری 100% · سرعت 23) | 59% ٭ | 100 (1) | 256k → تأیید 66k | 100% | 1199 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `gemini/gemini-2.5-flash` | **72** | 81 (پایداری 100% · سرعت 40) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 681 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **70** | 76 (پایداری 100% · سرعت 24) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 1134 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 8 | `miarouter/kimi-k3` | **70** | 70 (پایداری 100% · سرعت 5) | — ٭ | 100 (~1) | — | 100% | 5426 | [miarouter.online](https://miarouter.online) | اعلام نشده |
| 9 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 11) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2627 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 10 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **69** | 72 (پایداری 100% · سرعت 10) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 2675 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 11 | `zai/glm-4.5-flash` | **68** | 69 (پایداری 100% · سرعت 2) | 34% ٭ | 100 (~1) | 66k ✓ | 67% | 15097 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 12 | `zai/glm-4.6v-flash` | **65** | 54 (پایداری 33% · سرعت 100) | — ٭ | 100 (~1) | — | 33% | 275 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 13 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 74 (پایداری 100% · سرعت 17) | 58% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 1586 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 71 (پایداری 100% · سرعت 7) | 9% ٭ | 100 (1) | 1M → تأیید 66k | 67% | 4099 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 15 | `gemini/gemma-4-31b-it` | **51** | 12 (پایداری 17% · سرعت 1) | — ٭ | 100 (1) | — | 0% | 28797 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 16 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **44** | 74 (پایداری 100% · سرعت 16) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 100% | 1768 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `kilo/nvidia/nemotron-3-ultra-550b-a55b:free`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `requesty/google/gemma-4-31b-it`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `zai/glm-4.5-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `miarouter/kimi-k3`، `zai/glm-4.6v-flash`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `pollinations/openai` — 402 — نیاز به اعتبار/پرداخت
- `pollinations/openai-fast` — 402 — نیاز به اعتبار/پرداخت
- `grexlabs/zhipu/glm-5.3:free` — 429 — محدودیت ظرفیت/نرخ
- `grexlabs/moonshotai/kimi-k4:free` — 429 — محدودیت ظرفیت/نرخ
- `grexlabs/deepseek/deepseek-v4:free` — 429 — محدودیت ظرفیت/نرخ
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 404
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 474 · LLM7.io (public catalogue): 0 رایگان از 76

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
