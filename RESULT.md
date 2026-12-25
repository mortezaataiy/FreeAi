# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-25T06:05:48.519Z
- runId: `2026-12-25T05-53-25Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (26 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 77 (پایداری 100%، سرعت 26) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 987ms

## ۲. سه پشتیبان
1. orcarouter/z-ai/glm-5.3-flash-free — امتیاز 91٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 13) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب ~1) · کانتکست 1M → تأیید 16k · تأخیر 1943ms
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 91٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 13) · قدرت 100% (اندازه‌گیری v068) · محدودیت 100 (ضریب 1) · کانتکست 1.0M → تأیید 131k · تأخیر 2033ms
3. miarouter/kimi-k3 — امتیاز 90٪ = سرعت+پایداری 71 (پایداری 100%، سرعت 6) · قدرت 100% (اندازه‌گیری v064) · محدودیت 100 (ضریب ~1) · کانتکست 66k ✓ · تأخیر 4296ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 77 (پایداری 100% · سرعت 26) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 987 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `orcarouter/z-ai/glm-5.3-flash-free` | **91** | 73 (پایداری 100% · سرعت 13) | 100% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1943 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **91** | 73 (پایداری 100% · سرعت 13) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 2033 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `miarouter/kimi-k3` | **90** | 71 (پایداری 100% · سرعت 6) | 100% ٭ | 100 (~1) | 66k ✓ | 100% | 4296 | [miarouter.online](https://miarouter.online) | اعلام نشده |
| 5 | `kado/kado` | **89** | 83 (پایداری 100% · سرعت 46) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 562 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 6 | `pollinations/openai-fast` | **83** | 100 (پایداری 100% · سرعت 100) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 260 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **83** | 74 (پایداری 100% · سرعت 17) | 75% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1541 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 8 | `pollinations/openai` | **82** | 95 (پایداری 100% · سرعت 85) | 100% ٭ | 50 (0.5) | 2k ✓ | 100% | 306 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `gemini/gemini-3.5-flash-lite` | **82** | 61 (پایداری 83% · سرعت 11) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 2280 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **78** | 74 (پایداری 100% · سرعت 18) | 59% ٭ | 100 (1) | 256k → تأیید 131k | 90% | 1460 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 11 | `grexlabs/moonshotai/kimi-k4:free` | **74** | 64 (پایداری 83% · سرعت 20) | 58% ٭ | 100 (~1) | 262k → تأیید 16k | 43% | 1307 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 12 | `zai/glm-4.5-flash` | **73** | 70 (پایداری 100% · سرعت 3) | 50% ٭ | 100 (~1) | 66k ✓ | 67% | 9066 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 13 | `gemini/gemini-2.5-flash` | **70** | 75 (پایداری 83% · سرعت 56) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 464 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 12) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2213 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `grexlabs/zhipu/glm-5.3:free` | **69** | 63 (پایداری 83% · سرعت 17) | 44% ٭ | 100 (~1) | 200k → تأیید 131k | 43% | 1545 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 16 | `zai/glm-4.6v-flash` | **67** | 61 (پایداری 83% · سرعت 12) | — ٭ | 100 (~1) | — | 57% | 2264 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **62** | 77 (پایداری 100% · سرعت 27) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 90% | 973 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 18 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 72 (پایداری 100% · سرعت 9) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 2983 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 19 | `grexlabs/deepseek/deepseek-v4:free` | **60** | 52 (پایداری 67% · سرعت 18) | 30% ٭ | 100 (~1) | 200k → تأیید 16k | 57% | 1443 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 20 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **44** | 71 (پایداری 100% · سرعت 8) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 100% | 3363 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 21 | `zai/glm-4.7-flash` | **43** | 30 (پایداری 17% · سرعت 60) | 0% ٭ | 100 (~1) | ✗ در 33k | 0% | 431 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/z-ai/glm-5.3-flash-free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `miarouter/kimi-k3`، `kado/kado`، `pollinations/openai-fast`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `pollinations/openai`، `gemini/gemini-3.5-flash-lite`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `grexlabs/moonshotai/kimi-k4:free`، `zai/glm-4.5-flash`، `gemini/gemini-2.5-flash`، `requesty/google/gemma-4-31b-it`، `grexlabs/zhipu/glm-5.3:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `grexlabs/deepseek/deepseek-v4:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`، `zai/glm-4.7-flash`


> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `zai/glm-4.6v-flash`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 404
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `gemini/gemma-4-31b-it` — timeout/شبکه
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 475 · LLM7.io (public catalogue): 0 رایگان از 70

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
