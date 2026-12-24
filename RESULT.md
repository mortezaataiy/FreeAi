# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-24T06:10:11.169Z
- runId: `2026-12-24T05-57-53Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: آخرین اندازه‌گیری T2 (26 مدل) + `rank/capability.json` (0 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری می‌شود؛ قدرت از آخرین اندازه‌گیری T2 (نسخه‌های قبلی) و در نبود آن از `rank/capability.json` می‌آید. کانتکست هم از آخرین تست معتبر نمایش داده می‌شود.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 92٪ = سرعت+پایداری 75 (پایداری 100%، سرعت 21) · قدرت 100% (اندازه‌گیری v064) · محدودیت 100 (ضریب 1) · کانتکست 1.0M → تأیید 131k · تأخیر 837ms

## ۲. سه پشتیبان
1. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 91٪ = سرعت+پایداری 72 (پایداری 100%، سرعت 10) · قدرت 100% (اندازه‌گیری v064) · محدودیت 100 (ضریب ~1) · کانتکست 1.0M → تأیید 16k · تأخیر 1716ms
2. kado/kado — امتیاز 88٪ = سرعت+پایداری 79 (پایداری 100%، سرعت 33) · قدرت 100% (اندازه‌گیری v064) · محدودیت 85 (ضریب 0.85) · کانتکست 66k ✓ · تأخیر 525ms
3. gemini/gemini-3.5-flash-lite — امتیاز 87٪ = سرعت+پایداری 75 (پایداری 83%، سرعت 57) · قدرت 100% (اندازه‌گیری v064) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 302ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **92** | 75 (پایداری 100% · سرعت 21) | 100% ٭ | 100 (1) | 1.0M → تأیید 131k | 100% | 837 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | **91** | 72 (پایداری 100% · سرعت 10) | 100% ٭ | 100 (~1) | 1.0M → تأیید 16k | 100% | 1716 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 3 | `kado/kado` | **88** | 79 (پایداری 100% · سرعت 33) | 100% ٭ | 85 (0.85) | 66k ✓ | 100% | 525 | [kado.so](https://kado.so) | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر در روز برای هر end-user؛ ۶۰ RPM؛ Sandbox فقط ۵ کاربر/روز — برای agent کدنویسی ساخته نشده |
| 4 | `gemini/gemini-3.5-flash-lite` | **87** | 75 (پایداری 83% · سرعت 57) | 100% ٭ | 85 (0.85) | 1.0M · ✗ در 131k | 67% | 302 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **85** | 71 (پایداری 100% · سرعت 7) | 84% ٭ | 100 (1) | 256k → تأیید 131k | 57% | 2392 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `pollinations/openai` | **83** | 100 (پایداری 100% · سرعت 100) | 100% ٭ | 50 (0.5) | 2k ✓ | 100% | 172 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | `pollinations/openai-fast` | **82** | 96 (پایداری 100% · سرعت 88) | 100% ٭ | 50 (0.5) | ✗ در 2k | 100% | 195 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **82** | 71 (پایداری 100% · سرعت 7) | 75% ٭ | 100 (1) | 1M → تأیید 131k | 90% | 2338 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 9 | `orcarouter/z-ai/glm-5.3-flash-free` | **82** | 71 (پایداری 100% · سرعت 7) | 75% ٭ | 100 (~1) | 1M → تأیید 16k | 100% | 2540 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 10 | `grexlabs/moonshotai/kimi-k4:free` | **72** | 59 (پایداری 83% · سرعت 5) | 58% ٭ | 100 (~1) | 262k → تأیید 16k | 79% | 3455 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 11 | `grexlabs/zhipu/glm-5.3:free` | **71** | 71 (پایداری 100% · سرعت 6) | 44% ٭ | 100 (~1) | 200k → تأیید 131k | 90% | 3122 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 12 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **70** | 74 (پایداری 100% · سرعت 18) | 84% ٭ | 50 (0.5) | 131k → تأیید 33k | 100% | 975 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `grexlabs/deepseek/deepseek-v4:free` | **69** | 58 (پایداری 83% · سرعت 2) | 50% ٭ | 100 (~1) | 200k → تأیید 4k | 77% | 9470 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 14 | `gemini/gemini-2.5-flash` | **68** | 68 (پایداری 83% · سرعت 35) | 100% ٭ | 35 (0.35) | 1.0M → تأیید 131k | 100% | 497 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | `requesty/google/gemma-4-31b-it` | **60** | 71 (پایداری 100% · سرعت 8) | 59% ٭ | 50 (0.5) | 262k · ✗ در 131k | 100% | 2298 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 16 | `kilo/nvidia/nemotron-3.5-lightning:free` | **60** | 70 (پایداری 100% · سرعت 4) | 9% ٭ | 100 (1) | 1M → تأیید 131k | 33% | 4748 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 17 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **43** | 70 (پایداری 100% · سرعت 3) | 9% ٭ | 50 (0.5) | 1.0M → تأیید 66k | 67% | 6070 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `kado/kado`، `gemini/gemini-3.5-flash-lite`، `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `pollinations/openai`، `pollinations/openai-fast`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `orcarouter/z-ai/glm-5.3-flash-free`، `grexlabs/moonshotai/kimi-k4:free`، `grexlabs/zhipu/glm-5.3:free`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `grexlabs/deepseek/deepseek-v4:free`، `gemini/gemini-2.5-flash`، `requesty/google/gemma-4-31b-it`، `kilo/nvidia/nemotron-3.5-lightning:free`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`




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
- `miarouter/kimi-k3` — HTTP 503
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.5-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `gemini/gemma-4-31b-it` — timeout/شبکه
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 200
- `requesty/nvidia/nemotron-3-ultra-550b-a55b` — HTTP 404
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 476 · LLM7.io (public catalogue): 0 رایگان از 67

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
