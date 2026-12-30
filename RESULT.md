# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-30T06:25:05.119Z
- runId: `2026-12-30T06-11-37Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 94٪ = سرعت+پایداری 83 (پایداری 100%، سرعت 45) · قدرت 100% (اندازه‌گیری v087) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 554ms

## ۲. سه پشتیبان
1. kado/kado — امتیاز 90٪ = سرعت+پایداری 85 (پایداری 100%، سرعت 53) · قدرت 100% (اندازه‌گیری v087) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 470ms
2. gemini/gemini-3.5-flash-lite — امتیاز 88٪ = سرعت+پایداری 79 (پایداری 100%، سرعت 32) · قدرت 100% (اندازه‌گیری v087) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 782ms
3. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 87٪ = سرعت+پایداری 77 (پایداری 100%، سرعت 25) · قدرت 84% (اندازه‌گیری v087) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 33k · تأخیر 999ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **94** | 83 (پایداری 100% · سرعت 45) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 554 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `kado/kado` | **90** | 85 (پایداری 100% · سرعت 53) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 470 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 3 | `gemini/gemini-3.5-flash-lite` | **88** | 79 (پایداری 100% · سرعت 32) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 782 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **87** | 77 (پایداری 100% · سرعت 25) | 84% ٭ | 100 (1) | 256k → تأیید 33k | 67% | 999 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **87** | 76 (پایداری 100% · سرعت 23) | 84% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1109 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `zai/glm-4.5-flash` | **86** | 59 (پایداری 83% · سرعت 4) | 100% ٭ | 100 (~1) | 66k ✓ | 67% | 6579 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 7 | `orcarouter/z-ai/glm-5.3-flash-free` | **83** | 73 (پایداری 100% · سرعت 13) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1981 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 8 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **80** | 39 (پایداری 33% · سرعت 53) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 33% | 474 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 9 | `kilo/kilo-auto/free` | **76** | 78 (پایداری 100% · سرعت 29) | 50% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 874 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 10 | `pollinations/openai-fast` | **74** | 98 (پایداری 100% · سرعت 94) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 265 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `pollinations/openai` | **73** | 94 (پایداری 100% · سرعت 82) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 304 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 12) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2181 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `gemini/gemini-2.5-flash` | **68** | 70 (پایداری 100% · سرعت 4) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 5989 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **68** | 71 (پایداری 83% · سرعت 44) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 67% | 568 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `zai/glm-4.6v-flash` | **67** | 66 (پایداری 50% · سرعت 100) | 34% ٭ | 100 (~1) | 66k ✓ | 57% | 250 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 16 | `kilo/nvidia/nemotron-3.5-lightning:free` | **61** | 74 (پایداری 100% · سرعت 15) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1621 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **58** | 65 (پایداری 83% · سرعت 25) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 985 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 18 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **36** | 48 (پایداری 67% · سرعت 7) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 67% | 3446 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `gemini/gemini-3.5-flash-lite`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `zai/glm-4.5-flash`، `orcarouter/z-ai/glm-5.3-flash-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/kilo-auto/free`، `pollinations/openai-fast`، `pollinations/openai`، `requesty/google/gemma-4-31b-it`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `zai/glm-4.6v-flash`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`




## ۴. مسدود / تست‌نشده
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — HTTP 500
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
