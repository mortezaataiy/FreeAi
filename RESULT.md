# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2027-01-02T11:46:49.167Z
- runId: `2027-01-02T11-35-04Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (28 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 77 (پایداری 100%، سرعت 25) · قدرت 100% (اندازه‌گیری v105) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 584ms

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.5:free — امتیاز 91٪ = سرعت+پایداری 72 (پایداری 100%، سرعت 10) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 131k · تأخیر 1484ms
2. tokenharbor/mimo-v2.6-flash:free — امتیاز 90٪ = سرعت+پایداری 71 (پایداری 100%، سرعت 8) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 131k · تأخیر 1764ms
3. orcarouter/z-ai/glm-5.3-flash-free — امتیاز 90٪ = سرعت+پایداری 71 (پایداری 100%، سرعت 7) · قدرت 100% (اندازه‌گیری v105) · محدودیت 100 (ضریب ~1) · کانتکست 1M → تأیید 16k · تأخیر 2051ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 77 (پایداری 100% · سرعت 25) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 584 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `tokenharbor/mimo-v2.5:free` | **91** | 72 (پایداری 100% · سرعت 10) | 100% ٭ | 100 (~1) | 1.0M → تأیید 131k | 100% | 1484 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 3 | `tokenharbor/mimo-v2.6-flash:free` | **90** | 71 (پایداری 100% · سرعت 8) | 100% ٭ | 100 (~1) | 1.0M → تأیید 131k | 67% | 1764 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | `orcarouter/z-ai/glm-5.3-flash-free` | **90** | 71 (پایداری 100% · سرعت 7) | 100% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 2051 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 5 | `gemini/gemini-3.5-flash-lite` | **89** | 81 (پایداری 100% · سرعت 39) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 372 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `kado/kado` | **87** | 77 (پایداری 100% · سرعت 26) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 560 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 7 | `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` | **86** | 74 (پایداری 100% · سرعت 18) | 84% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 791 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | `tokenharbor/deepseek-v4.1-flash:free` | **83** | 73 (پایداری 100% · سرعت 14) | 75% ٭ | 100 (~1) | 1.0M → تأیید 131k | 100% | 1054 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `tokenharbor/deepseek-v4-flash:free` | **83** | 73 (پایداری 100% · سرعت 12) | 75% ٭ | 100 (~1) | 1M → تأیید 131k | 100% | 1181 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 10 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 144 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `pollinations/openai-fast` | **74** | 98 (پایداری 100% · سرعت 94) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 153 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `gemini/gemini-2.5-flash` | **72** | 80 (پایداری 100% · سرعت 35) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 412 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 13 | `requesty/nvidia/nemotron-3-ultra-550b-a55b` | **71** | 62 (پایداری 83% · سرعت 14) | 100% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 67% | 1015 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 75 (پایداری 100% · سرعت 19) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 772 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 2499 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `zai/glm-4.7-flash` | **57** | 36 (پایداری 50% · سرعت 5) | 34% ٭ | 100 (~1) | ✗ در 66k | 33% | 3026 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `zai/glm-4.6v-flash` | **55** | 35 (پایداری 50% · سرعت 2) | 29% ٭ | 100 (~1) | ✗ در 66k | 0% | 8502 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 18 | `gemini/gemma-4-31b-it` | **54** | 23 (پایداری 33% · سرعت 1) | — ٭ | 100 (1) | ✗ در 66k | 23% | 19510 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 19 | `requesty/google/gemma-4-31b-it` | **52** | 71 (پایداری 100% · سرعت 6) | 34% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2246 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 20 | `zai/glm-4.5-flash` | **52** | 24 (پایداری 33% · سرعت 4) | 33% ٭ | 100 (~1) | 66k ✓ | 0% | 4004 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 21 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **40** | 61 (پایداری 83% · سرعت 11) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 100% | 1340 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenharbor/mimo-v2.5:free`، `tokenharbor/mimo-v2.6-flash:free`، `orcarouter/z-ai/glm-5.3-flash-free`، `gemini/gemini-3.5-flash-lite`، `kado/kado`، `kilo/nvidia/nemotron-3-ultra-550b-a55b:free`، `tokenharbor/deepseek-v4.1-flash:free`، `tokenharbor/deepseek-v4-flash:free`، `pollinations/openai`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-ultra-550b-a55b`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `zai/glm-4.6v-flash`، `requesty/google/gemma-4-31b-it`، `zai/glm-4.5-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 503
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — HTTP 503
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 67

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
