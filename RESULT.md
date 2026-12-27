# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-27T05:48:27.512Z
- runId: `2026-12-27T05-37-23Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (27 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 94٪ = سرعت+پایداری 82 (پایداری 100%، سرعت 41) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 548ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز 89٪ = سرعت+پایداری 84 (پایداری 100%، سرعت 47) · قدرت 100% (اندازه‌گیری v076) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 473ms
2. kado/kado — امتیاز 89٪ = سرعت+پایداری 81 (پایداری 100%، سرعت 40) · قدرت 100% (اندازه‌گیری v076) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 555ms
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 84٪ = سرعت+پایداری 51 (پایداری 67%، سرعت 18) · قدرت 100% (اندازه‌گیری v076) · محدودیت 100 (ضریب 1) · کانتکست 1.0M → تأیید 131k · تأخیر 1242ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **94** | 82 (پایداری 100% · سرعت 41) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 548 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 2 | `gemini/gemini-3.5-flash-lite` | **89** | 84 (پایداری 100% · سرعت 47) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 473 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `kado/kado` | **89** | 81 (پایداری 100% · سرعت 40) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 555 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **84** | 51 (پایداری 67% · سرعت 18) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 67% | 1242 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | `pollinations/openai-fast` | **83** | 98 (پایداری 100% · سرعت 95) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 236 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 6 | `orcarouter/z-ai/glm-5.3-flash-free` | **82** | 72 (پایداری 100% · سرعت 11) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 1971 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | `pollinations/openai` | **75** | 100 (پایداری 100% · سرعت 100) | 75% ٭ | 50 (0.5) | 2k ✓ | 100% | 223 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `gemini/gemini-2.5-flash` | **75** | 90 (پایداری 100% · سرعت 68) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 327 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | `zai/glm-4.6v-flash` | **74** | 48 (پایداری 67% · سرعت 8) | 75% ٭ | 100 (~1) | 66k ✓ | 67% | 2822 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 10 | `zai/glm-4.5-flash` | **73** | 70 (پایداری 100% · سرعت 4) | 50% ٭ | 100 (~1) | 66k ✓ | 57% | 5577 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 11 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **70** | 74 (پایداری 100% · سرعت 17) | 34% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 1294 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 12 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **69** | 74 (پایداری 100% · سرعت 15) | 34% ٭ | 100 (1) | 256k → تأیید 131k | 100% | 1451 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 13 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **62** | 75 (پایداری 100% · سرعت 21) | 59% ٭ | 50 (0.5) | 131k → تأیید 33k | 57% | 1052 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `requesty/google/gemma-4-31b-it` | **60** | 72 (پایداری 100% · سرعت 10) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2199 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 15 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 72 (پایداری 100% · سرعت 10) | 9% ٭ | 100 (1) | 1M → تأیید 16k | 100% | 2351 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 16 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **43** | 71 (پایداری 100% · سرعت 6) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 131k | 90% | 3873 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `gemini/gemini-3.5-flash-lite`، `kado/kado`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `pollinations/openai-fast`، `orcarouter/z-ai/glm-5.3-flash-free`، `pollinations/openai`، `gemini/gemini-2.5-flash`، `zai/glm-4.6v-flash`، `zai/glm-4.5-flash`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `requesty/google/gemma-4-31b-it`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`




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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 482 · LLM7.io (public catalogue): 0 رایگان از 71

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
