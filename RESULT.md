# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-23T06:10:25.382Z
- runId: `2026-12-23T05-54-10Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (24 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 93٪ = سرعت+پایداری 78 (پایداری 100%، سرعت 30) · قدرت 100% (اندازه‌گیری v057) · محدودیت 100 (ضریب 1) · کانتکست 1.0M · ✗ در 131k · تأخیر 760ms

## ۲. سه پشتیبان
1. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 91٪ = سرعت+پایداری 74 (پایداری 100%، سرعت 16) · قدرت 100% (اندازه‌گیری v060) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 1420ms
2. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز 91٪ = سرعت+پایداری 74 (پایداری 100%، سرعت 16) · قدرت 100% (اندازه‌گیری v060) · محدودیت 100 (ضریب 1) · کانتکست 1M → تأیید 131k · تأخیر 1476ms
3. gemini/gemini-3.5-flash-lite — امتیاز 88٪ = سرعت+پایداری 80 (پایداری 100%، سرعت 34) · قدرت 100% (اندازه‌گیری v060) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 668ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **93** | 78 (پایداری 100% · سرعت 30) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 100% | 760 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **91** | 74 (پایداری 100% · سرعت 16) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1420 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` | **91** | 74 (پایداری 100% · سرعت 16) | 100% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 1476 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `gemini/gemini-3.5-flash-lite` | **88** | 80 (پایداری 100% · سرعت 34) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 668 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `kado/kado` | **87** | 76 (پایداری 100% · سرعت 23) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 1019 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 6 | `orcarouter/z-ai/glm-5.3-flash-free` | **83** | 73 (پایداری 100% · سرعت 13) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1789 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | `grexlabs/deepseek/deepseek-v4:free` | **82** | 70 (پایداری 100% · سرعت 2) | 75% ٭ | 100 (~1) | 200k → تأیید 131k | 79% | 9428 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | `grexlabs/moonshotai/kimi-k4:free` | **79** | 71 (پایداری 100% · سرعت 7) | 67% ٭ | 100 (~1) | 262k → تأیید 16k | 90% | 3118 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **78** | 75 (پایداری 100% · سرعت 20) | 59% ٭ | 100 (1) | 256k → تأیید 66k | 67% | 1127 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 10 | `gemini/gemini-2.5-flash` | **73** | 85 (پایداری 100% · سرعت 53) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 434 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 11 | `miarouter/kimi-k3` | **70** | 69 (پایداری 100% · سرعت 1) | — ٭ | 100 (~1) | — | 100% | 20296 | [miarouter.online](https://miarouter.online) | اعلام نشده |
| 12 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **70** | 77 (پایداری 67% · سرعت 100) | 84% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 230 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **69** | 73 (پایداری 100% · سرعت 13) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1776 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 14 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 10) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2359 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 74 (پایداری 100% · سرعت 18) | 58% ٭ | 50 (0.5) | 131k → تأیید 33k | 67% | 1292 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 16 | `kilo/nvidia/nemotron-3.5-lightning:free` | **61** | 73 (پایداری 100% · سرعت 14) | 9% ٭ | 100 (1) | 1M → تأیید 66k | 67% | 1626 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | `grexlabs/zhipu/glm-5.3:free` | **59** | 60 (پایداری 83% · سرعت 7) | 19% ٭ | 100 (~1) | 200k → تأیید 131k | 57% | 3229 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 18 | `gemini/gemma-4-31b-it` | **58** | 35 (پایداری 50% · سرعت 1) | — ٭ | 100 (1) | — | 23% | 25226 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 19 | `zai/glm-4.5-flash` | **49** | 12 (پایداری 17% · سرعت 1) | 34% ٭ | 100 (~1) | 66k ✓ | 0% | 45000 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 20 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **43** | 71 (پایداری 100% · سرعت 7) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 100% | 3269 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 21 | `zai/glm-4.7-flash` | **42** | 26 (پایداری 33% · سرعت 9) | 0% ٭ | 100 (~1) | ✗ در 33k | 0% | 2461 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/nvidia/nemotron-3-ultra-550b-a55b:free`، `gemini/gemini-3.5-flash-lite`، `kado/kado`، `orcarouter/z-ai/glm-5.3-flash-free`، `grexlabs/deepseek/deepseek-v4:free`، `grexlabs/moonshotai/kimi-k4:free`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `requesty/google/gemma-4-31b-it`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `grexlabs/zhipu/glm-5.3:free`، `zai/glm-4.5-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`، `zai/glm-4.7-flash`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `miarouter/kimi-k3`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `pollinations/openai` — 402 — نیاز به اعتبار/پرداخت
- `pollinations/openai-fast` — 402 — نیاز به اعتبار/پرداخت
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
