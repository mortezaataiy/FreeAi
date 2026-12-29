# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-29T23:45:29.892Z
- runId: `2026-12-29T23-31-25Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 20) · قدرت 100% (اندازه‌گیری v087) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 1139ms

## ۲. سه پشتیبان
1. zai/glm-4.5-flash — امتیاز 90٪ = سرعت+پایداری 70 (پایداری 100%، سرعت 5) · قدرت 100% (اندازه‌گیری v087) · محدودیت 100 (ضریب ~1) · کانتکست 66k ✓ · تأخیر 4808ms
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 87٪ = سرعت+پایداری 76 (پایداری 100%، سرعت 24) · قدرت 84% (اندازه‌گیری v087) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 33k · تأخیر 945ms
3. kado/kado — امتیاز 87٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 19) · قدرت 100% (اندازه‌گیری v087) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 1197ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 75 (پایداری 100% · سرعت 20) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1139 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `zai/glm-4.5-flash` | **90** | 70 (پایداری 100% · سرعت 5) | 100% ٭ | 100 (~1) | 66k ✓ | 57% | 4808 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 3 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **87** | 76 (پایداری 100% · سرعت 24) | 84% ٭ | 100 (1) | 256k → تأیید 33k | 67% | 945 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `kado/kado` | **87** | 75 (پایداری 100% · سرعت 19) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 1197 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | `gemini/gemini-3.5-flash-lite` | **86** | 73 (پایداری 100% · سرعت 13) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 1799 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **86** | 58 (پایداری 83% · سرعت 2) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 100% | 10268 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 7 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **85** | 72 (پایداری 100% · سرعت 9) | 84% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 2508 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | `orcarouter/z-ai/glm-5.3-flash-free` | **83** | 73 (پایداری 100% · سرعت 13) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1826 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 9 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 230 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `pollinations/openai-fast` | **74** | 98 (پایداری 100% · سرعت 92) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 249 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `kilo/kilo-auto/free` | **73** | 68 (پایداری 83% · سرعت 35) | 50% ٭ | 100 (1) | 256k → تأیید 131k | 57% | 653 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 12 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **71** | 79 (پایداری 100% · سرعت 34) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 677 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `gemini/gemini-2.5-flash` | **70** | 76 (پایداری 100% · سرعت 24) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 950 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 11) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2191 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `zai/glm-4.6v-flash` | **64** | 58 (پایداری 83% · سرعت 3) | 34% ٭ | 100 (~1) | 66k ✓ | 23% | 7506 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 16 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 75 (پایداری 100% · سرعت 20) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 1138 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 17 | `zai/glm-4.7-flash` | **60** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 100 (~1) | 66k ✓ | 67% | 4210 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 18 | `kilo/nvidia/nemotron-3.5-lightning:free` | **56** | 58 (پایداری 83% · سرعت 3) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 67% | 7684 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 19 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **44** | 74 (پایداری 100% · سرعت 16) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 67% | 1463 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `zai/glm-4.5-flash`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kado/kado`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `orcarouter/z-ai/glm-5.3-flash-free`، `pollinations/openai`، `pollinations/openai-fast`، `kilo/kilo-auto/free`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `gemini/gemini-2.5-flash`، `requesty/google/gemma-4-31b-it`، `zai/glm-4.6v-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `zai/glm-4.7-flash`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`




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
- `gemini/gemma-4-31b-it` — timeout/شبکه
- `grexlabs/zhipu/glm-5.3:free` — 403 — دسترسی ممنوع
- `grexlabs/moonshotai/kimi-k4:free` — 403 — دسترسی ممنوع
- `grexlabs/deepseek/deepseek-v4:free` — 403 — دسترسی ممنوع
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `aethercomputee/glm-5.3-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/mimo-2.6-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/deepseek-v4.1-flash` — 429 — محدودیت ظرفیت/نرخ
- `aethercomputee/glm-5.4` — 403 — دسترسی ممنوع
- `aethercomputee/claude-fable-5.2` — 403 — دسترسی ممنوع
- `regolo/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `cloudflare/(none)` — متغیر تنظیم نشده: CLOUDFLARE_ACCOUNT_ID
- `llmtr/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `llmkiwi/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `inferbase/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `bf16/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `uncensoredlabs/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
