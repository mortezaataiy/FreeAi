# گزارش رتبه‌بندی مدل‌های رایگان — v026

- runId: `2026-12-16T15-58-25Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — امتیاز 74، پایداری 100%، تأخیر 998ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — 69
2. tokenharbor/deepseek-v4.1-flash:free — 69
3. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 69

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 74 | 100% | 998 | 100% | — | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | gemini/gemini-3.5-flash-lite | 69 | 100% | 646 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | tokenharbor/deepseek-v4.1-flash:free | 69 | 100% | 975 | 100% | 100% | 100% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 69 | 100% | 19544 | 100% | — | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | 65 | 100% | 1035 | 100% | — | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 6 | tokenharbor/deepseek-v4-flash:free | 64 | 100% | 1361 | 100% | 75% | 75% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 7 | gemini/gemini-2.5-flash-lite | 63 | 67% | 279 | 11% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | tokenharbor/mimo-v2.6-flash:free | 61 | 100% | 2989 | 90% | — | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | tokenharbor/mimo-v2.5:free | 60 | 100% | 7775 | 100% | 75% | 75% | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 10 | pollinations/openai | 48 | 100% | 298 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | gemini/gemma-4-31b-it | 46 | 67% | 22231 | 0% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | pollinations/openai-fast | 44 | 83% | 257 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | gemini/gemini-2.5-flash | 25 | 100% | 2235 | 100% | — | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-3.5-flash-lite, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, orcarouter/deepseek/deepseek-v4.1-flash-1214-free, gemini/gemini-2.5-flash-lite, tokenharbor/mimo-v2.6-flash:free, pollinations/openai, gemini/gemma-4-31b-it, pollinations/openai-fast, gemini/gemini-2.5-flash

## ۴. مسدود/خطا
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: HTTP 200
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 200
- orcarouter/z-ai/glm-5.3-flash-free: HTTP 200
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/z-ai/glm-5.3-flash-free: HTTP 200
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- zai/glm-4.5-flash: 429 — محدودیت ظرفیت/نرخ

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 459 · LLM7.io (public catalogue): 0 رایگان از 80
- منابع بررسی‌شده: 9

