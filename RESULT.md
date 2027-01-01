# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2027-01-01T13:05:16.536Z
- runId: `2027-01-01T12-54-52Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (28 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 94٪ = سرعت+پایداری 82 (پایداری 100%، سرعت 42) · قدرت 100% (اندازه‌گیری v100) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 551ms

## ۲. سه پشتیبان
1. kado/kado — امتیاز 88٪ = سرعت+پایداری 79 (پایداری 100%، سرعت 33) · قدرت 100% (اندازه‌گیری v100) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 686ms
2. gemini/gemini-3.5-flash-lite — امتیاز 86٪ = سرعت+پایداری 74 (پایداری 100%، سرعت 18) · قدرت 100% (اندازه‌گیری v100) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 1281ms
3. kilo/kilo-auto/free — امتیاز 85٪ = سرعت+پایداری 80 (پایداری 100%، سرعت 35) · قدرت 75% (اندازه‌گیری v100) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 131k · تأخیر 660ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **94** | 82 (پایداری 100% · سرعت 42) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 551 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `kado/kado` | **88** | 79 (پایداری 100% · سرعت 33) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 686 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 3 | `gemini/gemini-3.5-flash-lite` | **86** | 74 (پایداری 100% · سرعت 18) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 1281 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | `kilo/kilo-auto/free` | **85** | 80 (پایداری 100% · سرعت 35) | 75% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 660 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 5 | `orcarouter/z-ai/glm-5.3-flash-free` | **83** | 73 (پایداری 100% · سرعت 12) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1852 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 6 | `pollinations/openai` | **74** | 96 (پایداری 100% · سرعت 88) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 261 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | `pollinations/openai-fast` | **74** | 96 (پایداری 100% · سرعت 88) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 261 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **73** | 69 (پایداری 67% · سرعت 75) | 100% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 306 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 9 | `gemini/gemini-2.5-flash` | **69** | 71 (پایداری 100% · سرعت 7) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 3240 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `zai/glm-4.6v-flash` | **68** | 70 (پایداری 100% · سرعت 4) | 34% ٭ | 100 (~1) | 66k ✓ | 57% | 5746 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 11 | `requesty/google/gemma-4-31b-it` | **60** | 72 (پایداری 100% · سرعت 10) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2227 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 12 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 71 (پایداری 100% · سرعت 8) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 67% | 2959 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | `zai/glm-4.7-flash` | **59** | 64 (پایداری 50% · سرعت 95) | 13% ٭ | 100 (~1) | 66k ✓ | 33% | 241 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | `zai/glm-4.5-flash` | **59** | 43 (پایداری 17% · سرعت 100) | 33% ٭ | 100 (~1) | 66k ✓ | 0% | 229 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 15 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **54** | 76 (پایداری 100% · سرعت 24) | 34% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 956 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 16 | `gemini/gemma-4-31b-it` | **51** | 13 (پایداری 17% · سرعت 3) | — ٭ | 100 (1) | ✗ در 66k | 0% | 6902 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 17 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **43** | 70 (پایداری 100% · سرعت 5) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 100% | 4338 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `gemini/gemini-3.5-flash-lite`، `kilo/kilo-auto/free`، `orcarouter/z-ai/glm-5.3-flash-free`، `pollinations/openai`، `pollinations/openai-fast`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `gemini/gemini-2.5-flash`، `zai/glm-4.6v-flash`، `requesty/google/gemma-4-31b-it`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `zai/glm-4.5-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 503
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — HTTP 503
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/qwen/qwen3-coder-free` — 401 — کلید نامعتبر/غیرمجاز
- `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` — 401 — کلید نامعتبر/غیرمجاز
- `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` — 401 — کلید نامعتبر/غیرمجاز
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 401 — کلید نامعتبر/غیرمجاز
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
- `aethercomputee/glm-5.4` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 477 · LLM7.io (public catalogue): 0 رایگان از 67

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
