# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-28T16:55:05.742Z
- runId: `2026-12-28T16-40-32Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (26 مدل) + `rank/capability.json` (1 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 93٪ = سرعت+پایداری 79 (پایداری 100%، سرعت 33) · قدرت 100% (اندازه‌گیری v084) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 583ms

## ۲. سه پشتیبان
1. kado/kado — امتیاز 87٪ = سرعت+پایداری 77 (پایداری 100%، سرعت 26) · قدرت 100% (اندازه‌گیری v084) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 748ms
2. gemini/gemini-3.5-flash-lite — امتیاز 87٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 20) · قدرت 100% (اندازه‌گیری v084) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 962ms
3. kilo/kilo-auto/free — امتیاز 86٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 20) · قدرت 84% (تحقیقات قبلی) · محدودیت 100 (ضریب 1) · کانتکست 256k (تست‌نشده) · تأخیر 989ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **93** | 79 (پایداری 100% · سرعت 33) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 583 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `kado/kado` | **87** | 77 (پایداری 100% · سرعت 26) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 748 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 3 | `gemini/gemini-3.5-flash-lite` | **87** | 75 (پایداری 100% · سرعت 20) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 962 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | `kilo/kilo-auto/free` | **86** | 75 (پایداری 100% · سرعت 20) | 84% ٭ | 100 (1) | 256k (تست‌نشده) | 90% | 989 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | `orcarouter/z-ai/glm-5.3-flash-free` | **82** | 72 (پایداری 100% · سرعت 11) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1839 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 6 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **82** | 47 (پایداری 67% · سرعت 4) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 67% | 5019 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 7 | `zai/glm-4.5-flash` | **76** | 69 (پایداری 100% · سرعت 1) | 59% ٭ | 100 (~1) | 66k ✓ | 67% | 31523 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 8 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 195 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `pollinations/openai-fast` | **75** | 99 (پایداری 100% · سرعت 97) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 201 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **70** | 75 (پایداری 100% · سرعت 19) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 1007 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 11 | `requesty/google/gemma-4-31b-it` | **69** | 71 (پایداری 100% · سرعت 9) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2271 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | `gemini/gemini-2.5-flash` | **68** | 70 (پایداری 100% · سرعت 5) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 4050 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 13 | `zai/glm-4.6v-flash` | **68** | 70 (پایداری 100% · سرعت 4) | 34% ٭ | 100 (~1) | 66k ✓ | 90% | 4966 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 74 (پایداری 100% · سرعت 15) | 59% ٭ | 50 (0.5) | 131k → تأیید 66k | 57% | 1284 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **61** | 73 (پایداری 100% · سرعت 13) | 9% ٭ | 100 (1) | 256k → تأیید 131k | 90% | 1540 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 70 (پایداری 100% · سرعت 4) | 9% ٭ | 100 (1) | 1M → تأیید 66k | 100% | 5255 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | `zai/glm-4.7-flash` | **56** | 60 (پایداری 83% · سرعت 8) | 9% ٭ | 100 (~1) | 66k ✓ | 33% | 2493 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 18 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **43** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 100% | 3536 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `gemini/gemini-3.5-flash-lite`، `orcarouter/z-ai/glm-5.3-flash-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `zai/glm-4.5-flash`، `pollinations/openai`، `pollinations/openai-fast`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `requesty/google/gemma-4-31b-it`، `gemini/gemini-2.5-flash`، `zai/glm-4.6v-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`

٭ قدرت این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`): `kilo/kilo-auto/free`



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
- `gemini/gemma-4-31b-it` — HTTP 503
- `grexlabs/zhipu/glm-5.3:free` — 403 — دسترسی ممنوع
- `grexlabs/moonshotai/kimi-k4:free` — 403 — دسترسی ممنوع
- `grexlabs/deepseek/deepseek-v4:free` — 403 — دسترسی ممنوع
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
