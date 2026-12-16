# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-16T15:48:40.882Z
- runId: `2026-12-16T15-39-18Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 70٪، پایداری 100%، تأخیر 1043ms، قدرت 64% (تحقیقات قبلی)

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 70٪، پایداری 100%، تأخیر 2799ms، قدرت —
2. tokenharbor/deepseek-v4.1-flash:free — امتیاز 64٪، پایداری 100%، تأخیر 7996ms، قدرت 100% (تحقیقات قبلی)
3. tokenharbor/mimo-v2.5:free — امتیاز 63٪، پایداری 100%، تأخیر 7619ms، قدرت 97% (تحقیقات قبلی)

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 70 | 100% | 1043 | 100% | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` | 70 | 100% | 2799 | 100% | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | `tokenharbor/deepseek-v4.1-flash:free` | 64 | 100% | 7996 | 100% | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | `tokenharbor/mimo-v2.5:free` | 63 | 100% | 7619 | 100% | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 5 | `orcarouter/deepseek/deepseek-v4.1-flash-1214-free` | 60 | 100% | 1220 | 100% | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 6 | `tokenharbor/deepseek-v4-flash:free` | 59 | 100% | 2395 | 100% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 7 | `tokenharbor/mimo-v2.6-flash:free` | 59 | 100% | 3184 | 100% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 8 | `pollinations/openai` | 40 | 100% | 252 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 9 | `gemini/gemini-2.5-flash-lite` | 36 | 17% | 86 | 0% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 10 | `pollinations/openai-fast` | 34 | 83% | 250 | 67% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | `gemini/gemini-2.5-flash` | 25 | 100% | 1439 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `gemini/gemma-4-31b-it` | 23 | 33% | 23008 | 0% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی (T0 تست PONG و سرعت است؛ T2 پروب‌های سخت).
>
> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.
>
> این منابع در ستون محدودیت «نامشخص» هستند ولی در امتیاز نامحدود (×1) فرض شده‌اند: `tokenrouter`.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`، `orcarouter/deepseek/deepseek-v4.1-flash-1214-free`، `tokenharbor/deepseek-v4-flash:free`، `tokenharbor/mimo-v2.6-flash:free`، `pollinations/openai`، `gemini/gemini-2.5-flash-lite`، `pollinations/openai-fast`، `gemini/gemini-2.5-flash`، `gemini/gemma-4-31b-it`


## ۴. مسدود / تست‌نشده
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 402 — نیاز به اعتبار/پرداخت
- `mistral/mistral-medium` — 402 — نیاز به اعتبار/پرداخت
- `zai/glm-4.6v-flash` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.5-flash` — 429 — محدودیت ظرفیت/نرخ
- `kilo/scaledown/toolcall-fast:free` — HTTP 400
- `kilo/upstage/solar-mini-4-5-free` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/gpt-6.2-sol` — 401 — کلید نامعتبر/غیرمجاز
- `miarouter/gpt-6.2-astra` — 401 — کلید نامعتبر/غیرمجاز
- `orcarouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `kilo/openrouter/free` — HTTP 200
- `gemini/gemini-3.5-flash-lite` — HTTP 503
- `tokenrouter/z-ai/glm-5.3-flash-free` — HTTP 200
- `miarouter/gpt-6.3-astra` — HTTP 503
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `kilo/scaledown/toolcall:free` — HTTP 400

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: `kilo/upstage/solar-mini-4-5-free`، `kilo/scaledown/toolcall-fast:free`، `kilo/scaledown/toolcall:free`، `kilo/openrouter/free`، `kilo/recursive/flint-v1.1`، `kilo/subquadratic/subq-savant-1.4`، `kilo/stealth/glyph-cluster`، `miarouter/gpt-6.2-astra`، `miarouter/gpt-6.2-sol`، `miarouter/gpt-6.3-astra`، `miarouter/Matilda-Noxious-II`، `mistral/mistral-code-latest`، `mistral/mistral-code-fim-latest`، `mistral/ministral-14b-2512`، `mistral/ministral-14b-latest`، `mistral/ministral-3b-2512`، `mistral/ministral-3b-latest`، `mistral/ministral-8b-2512`، `mistral/ministral-8b-latest`، `mistral/mistral-medium-latest`، `mistral/mistral-medium`، `mistral/mistral-medium-3-5`، `mistral/mistral-medium-3.5`، `mistral/mistral-medium-3`، `mistral/mistral-medium-2604`، `mistral/mistral-vibe-cli-latest`، `mistral/mistral-vibe-cli-with-tools`، `mistral/magistral-medium-latest`، `mistral/mistral-small-2603`، `mistral/mistral-vibe-cli-fast`، `mistral/magistral-small-latest`، `mistral/voxtral-small-2507`، `mistral/voxtral-small-latest`، `mistral/voxtral-mini-2602`، `mistral/voxtral-mini-latest`، `mistral/voxtral-mini-transcribe-3`، `mistral/voxtral-mini-transcribe-3-0`، `mistral/voxtral-mini-transcribe-realtime-2602`، `mistral/voxtral-mini-realtime-2602`، `mistral/voxtral-mini-realtime-latest`، `mistral/voxtral-mini-transcribe-realtime-3`، `mistral/voxtral-mini-transcribe-realtime-3-0`، `mistral/voxtral-small-transcribe-3`، `mistral/voxtral-small-transcribe-3-0`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 459 · LLM7.io (public catalogue): 0 رایگان از 80

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
