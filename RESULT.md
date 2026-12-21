# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی عمیق**
- زمان: 2026-12-21T15:41:28.447Z
- runId: `2026-12-21T14-45-17Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: اندازه‌گیری T2 همین اجرا (13 مدل) + اندازه‌گیری نسخه‌های قبل (8 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت قدرت همهٔ مدل‌های سالم با پروب‌های سخت (T2) و محدودیت کانتکست آن‌ها هم در همین اجرا تست و اندازه‌گیری شده است.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 90٪ = سرعت+پایداری 70 (پایداری 100%، سرعت 4) · قدرت 100% (همین اجرا) · محدودیت 100 (ضریب 1) · کانتکست 1.0M · ✗ در 131k · تأخیر 13906ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز 89٪ = سرعت+پایداری 82 (پایداری 83%، سرعت 80) · قدرت 100% (همین اجرا) · محدودیت 85 (ضریب 0.85) · کانتکست 1.0M · ✗ در 131k · تأخیر 744ms
2. kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 82٪ = سرعت+پایداری 86 (پایداری 100%، سرعت 55) · قدرت 59% (همین اجرا) · محدودیت 100 (ضریب 1) · کانتکست 256k → تأیید 131k · تأخیر 1074ms
3. grexlabs/zhipu/glm-5.3:free — امتیاز 80٪ = سرعت+پایداری 64 (پایداری 83%، سرعت 20) · قدرت 75% (همین اجرا) · محدودیت 100 (ضریب ~1) · کانتکست 200k → تأیید 8k · تأخیر 2946ms

## ۳. جدول کامل
| # | مدل | امتیاز | سرعت+پایداری | قدرت | محدودیت | کانتکست | T1 (پایه) | تأخیر (ms) | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | **90** | 70 (پایداری 100% · سرعت 4) | 100% | 100 (1) | 1.0M · ✗ در 131k | 100% | 13906 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `gemini/gemini-3.5-flash-lite` | **89** | 82 (پایداری 83% · سرعت 80) | 100% | 85 (0.85) | 1.0M · ✗ در 131k | 100% | 744 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | **82** | 86 (پایداری 100% · سرعت 55) | 59% | 100 (1) | 256k → تأیید 131k | 100% | 1074 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `grexlabs/zhipu/glm-5.3:free` | **80** | 64 (پایداری 83% · سرعت 20) | 75% | 100 (~1) | 200k → تأیید 8k | 90% | 2946 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 5 | `kilo/nvidia/nemotron-3.5-super-vl:free` | **79** | 78 (پایداری 100% · سرعت 28) | 59% | 100 (1) | 1M → تأیید 131k | 90% | 2084 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 6 | `gemini/gemini-2.5-flash` | **78** | 100 (پایداری 100% · سرعت 100) | 100% | 35 (0.35) | 1.0M → تأیید 131k | 100% | 594 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `zai/glm-4.5-flash` | **78** | 71 (پایداری 100% · سرعت 7) | 63% | 100 (~1) | 66k ✓ | 67% | 8936 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 8 | `grexlabs/deepseek/deepseek-v4:free` | **76** | 58 (پایداری 83% · سرعت 2) | 70% | 100 (~1) | 200k → تأیید 4k | 90% | 28789 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | `grexlabs/moonshotai/kimi-k4:free` | **75** | 58 (پایداری 83% · سرعت 3) | 67% | 100 (~1) | 262k → تأیید 16k | 90% | 22372 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 10 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | **73** | 85 (پایداری 100% · سرعت 52) | 84% | 50 (0.5) | 131k → تأیید 33k | 100% | 1149 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 11 | `kilo/nvidia/nemotron-3.5-lightning:free` | **63** | 79 (پایداری 100% · سرعت 32) | 9% | 100 (1) | 1M → تأیید 131k | 100% | 1851 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 12 | `requesty/google/gemma-4-31b-it` | **62** | 77 (پایداری 100% · سرعت 27) | 59% | 50 (0.5) | 262k · ✗ در 131k | 100% | 2205 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `zai/glm-4.7-flash` | **47** | 41 (پایداری 17% · سرعت 93) | 0% ٭ | 100 (~1) | ✗ در 33k | 0% | 640 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 14 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | **45** | 76 (پایداری 100% · سرعت 24) | 9% | 50 (0.5) | 1.0M → تأیید 66k | 67% | 2505 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> امتیاز = میانگین مساوی سه امتیاز ۰..۱۰۰: «سرعت+پایداری» (پایداری ۰٫۶۸۷۵ · سرعت ۰٫۳۱۲۵)، «قدرت» (T2) و «محدودیت» (ضریب سقف × ۱۰۰).
> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
> «کانتکست» = سقف اعلامی استخراج‌شده از Metadata اتصال / نتیجهٔ تست واقعی تا همان اندازه؛ «→ تأیید X» یعنی عدد اعلامی بزرگ‌تر از بازهٔ تست‌شده بوده.
> ستون «محدودیت» ضریب سقف رایگان × ۱۰۰ است؛ «~» یعنی سقف روزانه اعلام نشده و ضریب ۱ (بدون جریمه) اعمال شده؛ بدون «~» عدد از مستندات منبع است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرت این مدل‌ها از اندازه‌گیری نسخه‌های قبلی آمده و در همین اجرا تکرار نشده: `zai/glm-4.7-flash`




## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 400
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — timeout/شبکه
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — timeout/شبکه
- `miarouter/kimi-k3` — timeout/شبکه
- `mistral/voxtral-mini-transcribe-3-1` — HTTP 400
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `gemini/gemma-4-31b-it` — HTTP 503
- `pollinations/openai` — 402 — نیاز به اعتبار/پرداخت
- `pollinations/openai-fast` — 402 — نیاز به اعتبار/پرداخت
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `requesty/nvidia/nemotron-3-ultra-550b-a55b` — HTTP 503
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

- مدل رایگان تازه در این اجرا: `mistral/voxtral-mini-transcribe-3-1`، `mistral/voxtral-mini-transcribe-realtime-3-1`، `mistral/voxtral-small-transcribe-3-1`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 468 · LLM7.io (public catalogue): 0 رایگان از 77

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
