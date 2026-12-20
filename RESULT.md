# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-20T11:49:02.393Z
- runId: `2026-12-20T11-33-29Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: سه ضریب مساوی ۱/۳ — سرعت+پایداری ۱/۳ (پایداری 0.6875 · سرعت 0.3125) · قدرت ۱/۳ · سقف ۱/۳
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (2 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 81٪، پایداری 83%، تأخیر 257ms، قدرت —

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — امتیاز 79٪، پایداری 100%، تأخیر 1062ms، قدرت —
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 79٪، پایداری 83%، تأخیر 20468ms، قدرت —
3. pollinations/openai — امتیاز 75٪، پایداری 100%، تأخیر 161ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 81 | 83% | 257 | 44% | — | 0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `gemini/gemini-3.5-flash-lite` | 79 | 100% | 1062 | 100% | — | ~0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 79 | 83% | 20468 | 100% | — | 1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | `pollinations/openai` | 75 | 100% | 161 | 100% | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 5 | `grexlabs/zhipu/glm-5.3:free` | 72 | 83% | 3135 | 57% | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 6 | `grexlabs/moonshotai/kimi-k4:free` | 71 | 83% | 22853 | 90% | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 7 | `grexlabs/deepseek/deepseek-v4:free` | 71 | 83% | 28716 | 90% | — | ~0.85 | [grexlabs.in](https://www.grexlabs.in) | بدون کلید و ثبت‌نام برای شناسه‌های :free؛ ادعای رسمی «unlimited fair use» (سقف روزانه عددی اعلام نشده) |
| 8 | `pollinations/openai-fast` | 69 | 83% | 169 | 67% | — | 0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `gemini/gemma-4-31b-it` | 56 | 17% | 45001 | 0% | — | 1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `gemini/gemini-2.5-flash` | 54 | 100% | 1338 | 100% | — | 0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است و در میانگین مساوی سه ضریب (سرعت+پایداری، قدرت، سقف)
> هم‌وزن است. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز اعمال شده
> است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در AGENTS.md بند ۵ و
> docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی ضریب سقفشان ۱ فرض شده است: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> قدرت این مدل‌ها نامعلوم است (نه T2 داشتند نه رکورد قبلی)؛ امتیازشان میانگین مساوی «سرعت+پایداری» و «سقف» است (بدون ضریب قدرت): `gemini/gemini-2.5-flash-lite`، `gemini/gemini-3.5-flash-lite`، `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `pollinations/openai`، `grexlabs/zhipu/glm-5.3:free`، `grexlabs/moonshotai/kimi-k4:free`، `grexlabs/deepseek/deepseek-v4:free`، `pollinations/openai-fast`، `gemini/gemma-4-31b-it`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `kilo/nvidia/nemotron-3.5-super-vl:free` — HTTP 200
- `kilo/nvidia/nemotron-3.5-lightning:free` — HTTP 200
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — HTTP 400
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — HTTP 200
- `tokenharbor/mimo-v2.6-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/deepseek-v4.1-flash:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenharbor/mimo-v2.5:free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.5-flash` — HTTP 200
- `zai/glm-4.6v-flash` — HTTP 200
- `freeinference/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `aihubmix/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
- `requesty/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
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
