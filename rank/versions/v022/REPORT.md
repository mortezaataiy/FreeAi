# گزارش رتبه‌بندی مدل‌های رایگان — v022

- runId: `2026-12-16T12-48-37Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 76، پایداری 100%، تأخیر 6430ms

## ۲. سه پشتیبان
1. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 74
2. gemini/gemini-2.5-flash-lite — 71
3. gemini/gemini-3.5-flash-lite — 60

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 76 | 100% | 6430 | 100% | 100% | 100% | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 74 | 100% | 1030 | 100% | 75% | 75% | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 3 | gemini/gemini-2.5-flash-lite | 71 | 100% | 377 | 78% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 4 | gemini/gemini-3.5-flash-lite | 60 | 100% | 2643 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 5 | pollinations/openai | 48 | 100% | 213 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 6 | pollinations/openai-fast | 44 | 83% | 179 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 7 | gemini/gemini-2.5-flash | 25 | 100% | 849 | 100% | 50% | 50% | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter


> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-2.5-flash-lite, gemini/gemini-3.5-flash-lite, pollinations/openai, pollinations/openai-fast

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- tokenharbor/mimo-v2.5:free: 403 — دسترسی ممنوع
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenharbor/deepseek-v4.1-flash:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-1214-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- tokenharbor/deepseek-v4-flash:free: 403 — دسترسی ممنوع
- tokenharbor/mimo-v2.6-flash:free: 403 — دسترسی ممنوع
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- zai/glm-4.5-flash: timeout/شبکه
- gemini/gemma-4-31b-it: timeout/شبکه
- tokenrouter/z-ai/glm-5.3-flash-free: timeout/شبکه
