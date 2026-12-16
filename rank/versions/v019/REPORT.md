# گزارش رتبه‌بندی مدل‌های رایگان — v019

- runId: `2026-12-16T07-09-55Z` (دادهٔ تست از اجرای `2026-12-16T06-48-07Z`)
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 71، پایداری 100%، تأخیر 476ms

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — 61
2. tokenharbor/deepseek-v4.1-flash:free — 57
3. pollinations/openai — 48

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-2.5-flash-lite | 71 | 100% | 476 | 78% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 61 | 83% | 1814 | 67% | — | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | tokenharbor/deepseek-v4.1-flash:free | 57 | 67% | 10631 | 100% | 100% | 100% | — | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 4 | pollinations/openai | 48 | 100% | 244 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 5 | tokenharbor/mimo-v2.6-flash:free | 47 | 67% | 5057 | 67% | — | — | — | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 6 | gemini/gemini-3.5-flash-lite | 46 | 67% | 10621 | 100% | — | — | — | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 7 | tokenharbor/deepseek-v4-flash:free | 42 | 67% | 10635 | 100% | 25% | 25% | — | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 8 | tokenharbor/mimo-v2.5:free | 42 | 67% | 12274 | 100% | 25% | 25% | — | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 9 | pollinations/openai-fast | 33 | 50% | 217 | 0% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 32 | 33% | 3980 | 0% | — | 64% ٭ | — | [tokenrouter.com](https://tokenrouter.com) | اعلام نشده |
| 11 | gemini/gemma-4-31b-it | 23 | 33% | 20606 | 0% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | gemini/gemini-2.5-flash | 21 | 83% | 2296 | 100% | — | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵)؛ «—» یعنی سقف مستند نشده و ضریب
> اعمال نشد. امتیاز خام هر مدل در models.json زیر rankScoreBase است.

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-2.5-flash-lite, kilo/nvidia/nemotron-3-ultra-550b-a55b:free, pollinations/openai, tokenharbor/mimo-v2.6-flash:free, gemini/gemini-3.5-flash-lite, pollinations/openai-fast, gemini/gemma-4-31b-it, gemini/gemini-2.5-flash

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/qwen/qwen3-coder-free: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- zai/glm-4.5-flash: timeout/شبکه
- orcarouter/orcarouter/free: timeout/شبکه
- zai/glm-4.6v-flash: timeout/شبکه
- kilo/nvidia/nemotron-3.5-lightning:free: timeout/شبکه
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: timeout/شبکه
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
