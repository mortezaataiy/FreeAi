# گزارش رتبه‌بندی مدل‌های رایگان — v018

- runId: `2026-12-16T06-48-07Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 97، پایداری 100%، تأخیر 244ms

## ۲. سه پشتیبان
1. gemini/gemini-2.5-flash-lite — 83
2. pollinations/openai-fast — 66
3. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — 61

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 97 | 100% | 244 | 100% | — | — | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 2 | gemini/gemini-2.5-flash-lite | 83 | 100% | 476 | 78% | — | — | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | pollinations/openai-fast | 66 | 50% | 217 | 0% | — | — | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 4 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 61 | 83% | 1814 | 67% | — | — | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP |
| 5 | gemini/gemini-2.5-flash | 60 | 83% | 2296 | 100% | — | — | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | tokenharbor/deepseek-v4.1-flash:free | 57 | 67% | 10631 | 100% | 100% | 100% | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 7 | tokenharbor/mimo-v2.6-flash:free | 47 | 67% | 5057 | 67% | — | — | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 8 | gemini/gemini-3.5-flash-lite | 46 | 67% | 10621 | 100% | — | — | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | tokenharbor/deepseek-v4-flash:free | 42 | 67% | 10635 | 100% | 25% | 25% | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 10 | tokenharbor/mimo-v2.5:free | 42 | 67% | 12274 | 100% | 25% | 25% | [tokenharbor.ai](https://tokenharbor.ai) | اعلام نشده |
| 11 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 32 | 33% | 3980 | 0% | — | 64% ٭ | [tokenrouter.com](https://tokenrouter.com) | اعلام نشده |
| 12 | gemini/gemma-4-31b-it | 23 | 33% | 20606 | 0% | — | — | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, gemini/gemini-2.5-flash-lite, pollinations/openai-fast, kilo/nvidia/nemotron-3-ultra-550b-a55b:free, gemini/gemini-2.5-flash, tokenharbor/mimo-v2.6-flash:free, gemini/gemini-3.5-flash-lite, gemini/gemma-4-31b-it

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
