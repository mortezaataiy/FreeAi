# گزارش رتبه‌بندی مدل‌های رایگان — v036

- runId: `2026-12-19T05-03-08Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — امتیاز 77، پایداری 100%، تأخیر 939ms

## ۲. سه پشتیبان
1. gemini/gemini-3.5-flash-lite — 73
2. tokenharbor/deepseek-v4.1-flash:free — 67
3. orcarouter/deepseek/deepseek-v4.1-flash-1214-free — 66

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 77 | 100% | 939 | 100% | — | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 2 | gemini/gemini-3.5-flash-lite | 73 | 100% | 448 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 3 | tokenharbor/deepseek-v4.1-flash:free | 67 | 100% | 1763 | 100% | — | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 4 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | 66 | 100% | 865 | 100% | — | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 5 | tokenharbor/mimo-v2.5:free | 65 | 100% | 3679 | 90% | — | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 6 | tokenharbor/mimo-v2.6-flash:free | 62 | 100% | 1834 | 90% | — | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 7 | tokenharbor/deepseek-v4-flash:free | 62 | 100% | 1923 | 100% | — | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 8 | gemini/gemini-2.5-flash-lite | 60 | 67% | 312 | 33% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 9 | pollinations/openai | 50 | 100% | 247 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 10 | pollinations/openai-fast | 41 | 83% | 312 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 11 | gemini/gemini-2.5-flash | 29 | 100% | 538 | 100% | — | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 12 | gemini/gemma-4-31b-it | 12 | 17% | 32792 | 0% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, gemini/gemini-3.5-flash-lite, orcarouter/deepseek/deepseek-v4.1-flash-1214-free, tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free, gemini/gemini-2.5-flash-lite, pollinations/openai, pollinations/openai-fast, gemini/gemini-2.5-flash, gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/gpt-6-luna: HTTP 503
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.5-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/scaledown/toolcall-fast:free: HTTP 400
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/liquid/lfm-3-1.7b:free: HTTP 200
- orcarouter/z-ai/glm-5.3-flash-free: HTTP 200
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 200
- kilo/prime-intellect/intellect-4:free: HTTP 200
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: `kilo/prime-intellect/intellect-4:free`، `kilo/scaledown/toolcall-fast:free`، `kilo/liquid/lfm-3-1.7b:free`، `openrouter/prime-intellect/intellect-4:free`
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 15 رایگان از 463 · LLM7.io (public catalogue): 0 رایگان از 77
- منابع بررسی‌شده: 9 · تازه‌ها: kilo (3)

