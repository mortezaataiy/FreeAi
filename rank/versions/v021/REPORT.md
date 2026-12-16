# گزارش رتبه‌بندی مدل‌های رایگان — v021

- runId: `2026-12-16T12-14-10Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 73، پایداری 100%، تأخیر 1283ms

## ۲. سه پشتیبان
1. gemini/gemini-2.5-flash-lite — 72
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 70
3. gemini/gemini-3.5-flash-lite — 61

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 73 | 100% | 1283 | 100% | — | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | gemini/gemini-2.5-flash-lite | 72 | 100% | 490 | 89% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 70 | 100% | 7713 | 100% | — | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | gemini/gemini-3.5-flash-lite | 61 | 100% | 2327 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | gemini/gemma-4-31b-it | 58 | 50% | 333 | 23% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 6 | pollinations/openai | 50 | 100% | 255 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | pollinations/openai-fast | 44 | 83% | 259 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 8 | gemini/gemini-2.5-flash | 26 | 100% | 1865 | 100% | — | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-2.5-flash-lite, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, gemini/gemini-3.5-flash-lite, gemini/gemma-4-31b-it, pollinations/openai, pollinations/openai-fast, gemini/gemini-2.5-flash

## ۴. مسدود/خطا
- tokenharbor/deepseek-v4.1-flash:free: 403 — دسترسی ممنوع
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- tokenharbor/mimo-v2.5:free: 403 — دسترسی ممنوع
- omniroute/kilo-auto/free: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- tokenharbor/mimo-v2.6-flash:free: 403 — دسترسی ممنوع
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- tokenharbor/deepseek-v4-flash:free: 403 — دسترسی ممنوع
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- zai/glm-4.5-flash: پاسخ نداد
- tokenrouter/z-ai/glm-5.3-flash-free: پاسخ نداد
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.7-flash: timeout/شبکه
- orcarouter/z-ai/glm-5.3-flash-free: timeout/شبکه
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
