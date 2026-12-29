# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-29T15:12:16.554Z
- runId: `2026-12-29T14-56-19Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 94٪ = سرعت+پایداری 82 (پایداری 100%، سرعت 42) · قدرت 100% (اندازه‌گیری v087) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 600ms

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 86٪ = سرعت+پایداری 74 (پایداری 100%، سرعت 18) · قدرت 84% (اندازه‌گیری v087) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 33k · تأخیر 1444ms
2. kado/kado — امتیاز 86٪ = سرعت+پایداری 73 (پایداری 100%، سرعت 14) · قدرت 100% (اندازه‌گیری v087) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 1844ms
3. zai/glm-4.5-flash — امتیاز 86٪ = سرعت+پایداری 58 (پایداری 83%، سرعت 2) · قدرت 100% (اندازه‌گیری v087) · محدودیت 100 (ضریب ~1) · کانتکست 66k ✓ · تأخیر 14104ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **94** | 82 (پایداری 100% · سرعت 42) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 600 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **86** | 74 (پایداری 100% · سرعت 18) | 84% ٭ | 100 (1) | 256k → تأیید 33k | 90% | 1444 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | `kado/kado` | **86** | 73 (پایداری 100% · سرعت 14) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 1844 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | `zai/glm-4.5-flash` | **86** | 58 (پایداری 83% · سرعت 2) | 100% ٭ | 100 (~1) | 66k ✓ | 67% | 14104 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 5 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **85** | 71 (پایداری 100% · سرعت 9) | 84% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 2963 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `gemini/gemini-3.5-flash-lite` | **85** | 70 (پایداری 100% · سرعت 5) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 5127 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **85** | 56 (پایداری 50% · سرعت 68) | 100% ٭ | 100 (1) | 1.0M · ✗ در 131k | 67% | 375 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 8 | `orcarouter/z-ai/glm-5.3-flash-free` | **82** | 72 (پایداری 100% · سرعت 11) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 2243 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 9 | `kilo/kilo-auto/free` | **76** | 78 (پایداری 100% · سرعت 31) | 50% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 829 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 10 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 254 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `pollinations/openai-fast` | **74** | 98 (پایداری 100% · سرعت 95) | 75% ٭ | 50 (0.5) | ✗ در 2k | 100% | 268 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | `requesty/google/gemma-4-31b-it` | **69** | 72 (پایداری 100% · سرعت 12) | 84% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2167 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `gemini/gemini-2.5-flash` | **69** | 72 (پایداری 100% · سرعت 9) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 2814 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **60** | 72 (پایداری 100% · سرعت 10) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 2611 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 70 (پایداری 100% · سرعت 5) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 100% | 5348 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `zai/glm-4.7-flash` | **54** | 52 (پایداری 33% · سرعت 94) | 9% ٭ | 100 (~1) | 66k ✓ | 33% | 271 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 17 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **44** | 72 (پایداری 100% · سرعت 9) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 33k | 33% | 2921 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kado/kado`، `zai/glm-4.5-flash`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/z-ai/glm-5.3-flash-free`، `kilo/kilo-auto/free`، `pollinations/openai`، `pollinations/openai-fast`، `requesty/google/gemma-4-31b-it`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.7-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`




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
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 479 · LLM7.io (public catalogue): 0 رایگان از 69

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
