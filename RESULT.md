# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-22T00:54:48.241Z
- runId: `2026-12-22T00-29-16Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (21 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 100٪ = سرعت+پایداری 100 (پایداری 100%، سرعت 100) · قدرت 100% (اندازه‌گیری v044) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M · ✗ در 131k · تأخیر 977ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز 91٪ = سرعت+پایداری 88 (پایداری 100%، سرعت 63) · قدرت 100% (اندازه‌گیری v057) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 1560ms
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 91٪ = سرعت+پایداری 74 (پایداری 100%، سرعت 17) · قدرت 100% (اندازه‌گیری v057) · محدودیت 100 (ضریب 1) · کانتکست 1.0M · ✗ در 131k · تأخیر 5852ms
3. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 82٪ = سرعت+پایداری 87 (پایداری 100%، سرعت 57) · قدرت 59% (اندازه‌گیری v057) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 131k · تأخیر 1723ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **100** | 100 (پایداری 100% · سرعت 100) | 100% ٭ | 100 (~1) | 1.0M · ✗ در 131k | 100% | 977 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `gemini/gemini-3.5-flash-lite` | **91** | 88 (پایداری 100% · سرعت 63) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 1560 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **91** | 74 (پایداری 100% · سرعت 17) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 100% | 5852 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **82** | 87 (پایداری 100% · سرعت 57) | 59% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 1723 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **79** | 79 (پایداری 100% · سرعت 32) | 59% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 3093 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `zai/glm-4.5-flash` | **79** | 74 (پایداری 100% · سرعت 17) | 63% ٭ | 100 (~1) | 66k ✓ | 57% | 5872 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 7 | `grexlabs/moonshotai/kimi-k4:free` | **79** | 70 (پایداری 100% · سرعت 4) | 67% ٭ | 100 (~1) | 262k → تأیید 16k | 79% | 22248 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | `grexlabs/zhipu/glm-5.3:free` | **78** | 59 (پایداری 83% · سرعت 4) | 75% ٭ | 100 (~1) | 200k → تأیید 8k | 90% | 23102 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | `grexlabs/deepseek/deepseek-v4:free` | **76** | 58 (پایداری 83% · سرعت 3) | 70% ٭ | 100 (~1) | 200k → تأیید 4k | 90% | 28975 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 10 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **74** | 87 (پایداری 100% · سرعت 58) | 84% ٭ | 50 (0.5) | 131k → تأیید 33k | 67% | 1683 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | `gemini/gemini-2.5-flash` | **72** | 81 (پایداری 100% · سرعت 41) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 2415 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `kilo/nvidia/nemotron-3.5-lightning:free` | **65** | 84 (پایداری 100% · سرعت 50) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 1972 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | `requesty/google/gemma-4-31b-it` | **64** | 82 (پایداری 100% · سرعت 42) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2312 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `gemini/gemma-4-31b-it` | **63** | 48 (پایداری 67% · سرعت 5) | — ٭ | 100 (1) | — | 23% | 18173 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | `zai/glm-4.7-flash` | **54** | 61 (پایداری 83% · سرعت 13) | 0% ٭ | 100 (~1) | ✗ در 33k | 57% | 7413 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 16 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **46** | 79 (پایداری 100% · سرعت 32) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 100% | 3049 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `zai/glm-4.5-flash`، `grexlabs/moonshotai/kimi-k4:free`، `grexlabs/zhipu/glm-5.3:free`، `grexlabs/deepseek/deepseek-v4:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `gemini/gemini-2.5-flash`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/google/gemma-4-31b-it`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 404
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — timeout/شبکه
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — timeout/شبکه
- `miarouter/kimi-k3` — timeout/شبکه
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `pollinations/openai` — 402 — نیاز به اعتبار/پرداخت
- `pollinations/openai-fast` — 402 — نیاز به اعتبار/پرداخت
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `requesty/nvidia/nemotron-3-ultra-550b-a55b` — HTTP 404
- `aethercomputee/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `regolo/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `kado/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `cloudflare/(none)` — متغیر تنظیم نشده: CLOUDFLARE_WORKERS_AI_API_KEY, CLOUDFLARE_ACCOUNT_ID
- `llmtr/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `llmkiwi/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `inferbase/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `bf16/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `uncensoredlabs/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 474 · LLM7.io (public catalogue): 0 رایگان از 77

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
