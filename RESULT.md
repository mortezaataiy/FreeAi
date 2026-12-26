# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-26T13:14:30.106Z
- runId: `2026-12-26T12-55-26Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 76 (پایداری 100%، سرعت 23) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 1104ms

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.5:free — امتیاز 91٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 13) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 131k · تأخیر 1934ms
2. tokenharbor/mimo-v2.6-flash:free — امتیاز 91٪ = سرعت+پایداری 72 (پایداری 100%، سرعت 12) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 131k · تأخیر 2217ms
3. kado/kado — امتیاز 90٪ = سرعت+پایداری 84 (پایداری 100%، سرعت 48) · قدرت 100% (اندازه‌گیری v076) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 528ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 76 (پایداری 100% · سرعت 23) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1104 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `tokenharbor/mimo-v2.5:free` | **91** | 73 (پایداری 100% · سرعت 13) | 100% ٭ | 100 (~1) | 1.0M → تأیید 131k | 90% | 1934 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 3 | `tokenharbor/mimo-v2.6-flash:free` | **91** | 72 (پایداری 100% · سرعت 12) | 100% ٭ | 100 (~1) | 1.0M → تأیید 131k | 100% | 2217 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | `kado/kado` | **90** | 84 (پایداری 100% · سرعت 48) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 528 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 5 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **90** | 69 (پایداری 100% · سرعت 1) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 25140 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 6 | `gemini/gemini-3.5-flash-lite` | **86** | 73 (پایداری 100% · سرعت 14) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 1785 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `tokenharbor/deepseek-v4.1-flash:free` | **84** | 77 (پایداری 100% · سرعت 27) | 75% ٭ | 100 (~1) | 1.0M → تأیید 131k | 100% | 929 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 8 | `tokenharbor/deepseek-v4-flash:free` | **83** | 73 (پایداری 100% · سرعت 14) | 75% ٭ | 100 (~1) | 1M → تأیید 131k | 100% | 1891 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `pollinations/openai-fast` | **82** | 96 (پایداری 100% · سرعت 89) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 288 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `orcarouter/z-ai/glm-5.3-flash-free` | **79** | 62 (پایداری 83% · سرعت 15) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 67% | 1738 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 11 | `zai/glm-4.6v-flash` | **77** | 55 (پایداری 67% · سرعت 29) | 75% ٭ | 100 (~1) | 66k ✓ | 57% | 890 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 12 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 255 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | `grexlabs/zhipu/glm-5.3:free` | **72** | 63 (پایداری 83% · سرعت 18) | 54% ٭ | 100 (~1) | 200k → تأیید 16k | 43% | 1460 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 14 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **69** | 74 (پایداری 100% · سرعت 17) | 34% ٭ | 100 (1) | 256k → تأیید 131k | 57% | 1525 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 15 | `gemini/gemini-2.5-flash` | **69** | 72 (پایداری 100% · سرعت 10) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 2478 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 16 | `zai/glm-4.5-flash` | **69** | 58 (پایداری 83% · سرعت 2) | 50% ٭ | 100 (~1) | 66k ✓ | 33% | 13033 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `grexlabs/moonshotai/kimi-k4:free` | **68** | 64 (پایداری 83% · سرعت 21) | 42% ٭ | 100 (~1) | 262k → تأیید 8k | 43% | 1234 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 18 | `grexlabs/deepseek/deepseek-v4:free` | **63** | 63 (پایداری 83% · سرعت 18) | 25% ٭ | 100 (~1) | 200k → تأیید 16k | 78% | 1431 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 19 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **61** | 75 (پایداری 100% · سرعت 19) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 1380 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 20 | `kilo/nvidia/nemotron-3.5-lightning:free` | **61** | 73 (پایداری 100% · سرعت 13) | 9% ٭ | 100 (1) | 1M → تأیید 16k | 100% | 1913 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 21 | `requesty/google/gemma-4-31b-it` | **61** | 72 (پایداری 100% · سرعت 11) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2252 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 22 | `gemini/gemma-4-31b-it` | **58** | 35 (پایداری 50% · سرعت 1) | — ٭ | 100 (1) | — | 23% | 39415 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 23 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **32** | 36 (پایداری 50% · سرعت 6) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 33% | 4592 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenharbor/mimo-v2.5:free`، `tokenharbor/mimo-v2.6-flash:free`، `kado/kado`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `tokenharbor/deepseek-v4.1-flash:free`، `tokenharbor/deepseek-v4-flash:free`، `pollinations/openai-fast`، `orcarouter/z-ai/glm-5.3-flash-free`، `zai/glm-4.6v-flash`، `pollinations/openai`، `grexlabs/zhipu/glm-5.3:free`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `gemini/gemini-2.5-flash`، `zai/glm-4.5-flash`، `grexlabs/moonshotai/kimi-k4:free`، `grexlabs/deepseek/deepseek-v4:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/google/gemma-4-31b-it`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3.5-super-vl:free` — timeout/شبکه
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 404
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/kimi-k3` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 477 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
