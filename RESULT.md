# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی عمیق**
- زمان: 2026-12-16T07:31:14.712Z
- runId: `2026-12-16T07-31-14Z` (دادهٔ تست از اجرای `2026-12-16T07-09-55Z`)
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: اندازه‌گیری T2 همین اجرا (3 مدل) + تحقیقات قبلی برای 1 مدل
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت قدرت مدل‌ها هم همین‌جا با پروب‌های سخت (T2) اندازه‌گیری شده و جای عدد تحقیقات قبلی را گرفته است.

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 71٪، پایداری 100%، تأخیر 476ms، قدرت —

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — امتیاز 61٪، پایداری 83%، تأخیر 1814ms، قدرت —
2. tokenharbor/deepseek-v4.1-flash:free — امتیاز 49٪، پایداری 67%، تأخیر 10631ms، قدرت 100% (همین اجرا)
3. pollinations/openai — امتیاز 48٪، پایداری 100%، تأخیر 244ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `gemini/gemini-2.5-flash-lite` | 71 | 100% | 476 | 78% | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` | 61 | 83% | 1814 | 67% | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | `tokenharbor/deepseek-v4.1-flash:free` | 49 | 67% | 10631 | 100% | 100% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | `pollinations/openai` | 48 | 100% | 244 | 100% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 5 | `tokenharbor/mimo-v2.6-flash:free` | 40 | 67% | 5057 | 67% | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 6 | `gemini/gemini-3.5-flash-lite` | 40 | 67% | 10621 | 100% | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | `tokenharbor/deepseek-v4-flash:free` | 36 | 67% | 10635 | 100% | 25% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 8 | `tokenharbor/mimo-v2.5:free` | 36 | 67% | 12274 | 100% | 25% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | `pollinations/openai-fast` | 33 | 50% | 217 | 0% | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 28 | 33% | 3980 | 0% | 64% ٭ | ~×0.85 | [tokenrouter.com](https://tokenrouter.com) | اعلام نشده؛ مستندات TokenRouter عدد روزانه نمی‌دهد |
| 11 | `gemini/gemma-4-31b-it` | 23 | 33% | 20606 | 0% | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | `gemini/gemini-2.5-flash` | 21 | 83% | 2296 | 100% | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> ستون «سقف» ضریب سقف رایگان است: امتیاز در آن ضرب می‌شود تا مدلی که سقف روزانهٔ
> کمی دارد رتبهٔ یک نگیرد. «~» یعنی سقف روزانه‌اش اعلام نشده و فرض ۱٬۰۰۰ درخواست در
> روز اعمال شده است؛ بدون «~» عدد از مستندات خود منبع می‌آید. جدول ضریب‌ها در
> AGENTS.md بند ۵ و docs/providers.md است.

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `gemini/gemini-2.5-flash-lite`، `kilo/nvidia/nemotron-3-ultra-550b-a55b:free`، `pollinations/openai`، `tokenharbor/mimo-v2.6-flash:free`، `gemini/gemini-3.5-flash-lite`، `pollinations/openai-fast`، `gemini/gemma-4-31b-it`، `gemini/gemini-2.5-flash`


## ۴. مسدود / تست‌نشده
- `omniroute/kilo-auto/free` — timeout/شبکه
- `mistral/codestral-2508` — 402 — نیاز به اعتبار/پرداخت
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/qwen/qwen3-coder-free` — timeout/شبکه
- `miarouter/deepseek-v4.1-flash-1017-uncensored` — 403 — دسترسی ممنوع
- `miarouter/deepseek-v4.1-flash-1017` — 403 — دسترسی ممنوع
- `orcarouter/deepseek/deepseek-v4-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `zai/glm-4.7-flash` — 429 — محدودیت ظرفیت/نرخ
- `kilo/nvidia/nemotron-3.5-super-vl:free` — پاسخ نداد
- `zai/glm-4.5-flash` — timeout/شبکه
- `orcarouter/orcarouter/free` — timeout/شبکه
- `zai/glm-4.6v-flash` — timeout/شبکه
- `kilo/nvidia/nemotron-3.5-lightning:free` — timeout/شبکه
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — timeout/شبکه
- `orcarouter/deepseek/deepseek-v4.1-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `miarouter/gpt-6-luna` — 401 — کلید نامعتبر/غیرمجاز

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
