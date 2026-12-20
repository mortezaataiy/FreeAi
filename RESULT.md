# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-20T17:35:00.369Z
- runId: `2026-12-20T17-16-49Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (2 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free — امتیاز 71٪، پایداری 100%، تأخیر 1037ms، قدرت —

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3.5-super-vl:free — امتیاز 71٪، پایداری 100%، تأخیر 1347ms، قدرت —
2. kilo/nvidia/nemotron-3.5-lightning:free — امتیاز 70٪، پایداری 100%، تأخیر 1834ms، قدرت —
3. zai/glm-4.5-flash — امتیاز 70٪، پایداری 100%، تأخیر 13925ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` | 71 | 100% | 1037 | 67% | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 2 | `kilo/nvidia/nemotron-3.5-super-vl:free` | 71 | 100% | 1347 | 90% | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | `kilo/nvidia/nemotron-3.5-lightning:free` | 70 | 100% | 1834 | 100% | — | 1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 4 | `zai/glm-4.5-flash` | 70 | 100% | 13925 | 67% | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 5 | `gemini/gemini-3.5-flash-lite` | 69 | 100% | 382 | 100% | — | 0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | `grexlabs/deepseek/deepseek-v4:free` | 67 | 83% | 1586 | 90% | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | `zai/glm-4.7-flash` | 66 | 83% | 2603 | 100% | — | ~1 | [z.ai](https://z.ai) | سقف روزانه اعلام نشده؛ فقط مدل‌های flash رایگان و محدودیت واقعی 429 کد 1305 (بار سرور) |
| 8 | `grexlabs/moonshotai/kimi-k4:free` | 66 | 83% | 22599 | 90% | — | ~1 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 9 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 62 | 67% | 4163 | 67% | — | 1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 10 | `orcarouter/z-ai/glm-5.3-flash-free` | 60 | 50% | 751 | 0% | — | ~1 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 11 | `gemini/gemma-4-31b-it` | 56 | 17% | 292 | 0% | — | 1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` | 54 | 100% | 985 | 67% | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 13 | `requesty/google/gemma-4-31b-it` | 53 | 100% | 2647 | 100% | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |
| 14 | `gemini/gemini-2.5-flash` | 52 | 100% | 374 | 100% | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 3.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 15 | `requesty/nvidia/nemotron-3.5-lightning-30b-a3b` | 44 | 17% | 146 | 0% | — | 0.5 | [requesty.ai](https://www.requesty.ai) | بدون کارت؛ ۲۰۰ درخواست در روز؛ فقط مدل‌های رایگان؛ ۲۰ RPM |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است. «~» یعنی سقف روزانه‌اش اعلام نشده و ضریب ۱ (بدون جریمه؛ ممکن است نامحدود
> باشد) اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ در میانگین با مقدار پیش‌فرض ۰٫۴ (کمی پایین‌تر از متوسط) حساب شده‌اند: `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`، `kilo/nvidia/nemotron-3.5-super-vl:free`، `kilo/nvidia/nemotron-3.5-lightning:free`، `zai/glm-4.5-flash`، `gemini/gemini-3.5-flash-lite`، `grexlabs/deepseek/deepseek-v4:free`، `zai/glm-4.7-flash`، `grexlabs/moonshotai/kimi-k4:free`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/z-ai/glm-5.3-flash-free`، `gemini/gemma-4-31b-it`، `requesty/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning`، `requesty/google/gemma-4-31b-it`، `gemini/gemini-2.5-flash`، `requesty/nvidia/nemotron-3.5-lightning-30b-a3b`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 400
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `miarouter/deepseek-v4.1-flash-1017` — timeout/شبکه
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — timeout/شبکه
- `miarouter/kimi-k3` — timeout/شبکه
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `pollinations/openai` — 402 — نیاز به اعتبار/پرداخت
- `pollinations/openai-fast` — 402 — نیاز به اعتبار/پرداخت
- `grexlabs/zhipu/glm-5.3:free` — HTTP 200
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/glm-4.7-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.3-flash-free` — HTTP 200
- `aihubmix/coding-glm-5.4-free` — HTTP 200
- `aihubmix/xiaomi-mimo-v2.6-pro-free` — HTTP 200
- `aihubmix/nemotron-3-ultra-550b-a55b-free` — HTTP 400
- `requesty/nvidia/nemotron-3-ultra-550b-a55b` — HTTP 400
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
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 465 · LLM7.io (public catalogue): 0 رایگان از 76

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
