# گزارش رتبه‌بندی مدل‌های رایگان — v035

- runId: `2026-12-18T21-55-14Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
gemini/gemini-2.5-flash-lite — امتیاز 77، پایداری 100%، تأخیر 301ms

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — 77
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 77
3. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 71

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 (پایه) | T2 | قدرت | سقف | سایت | محدودیت رایگان |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | gemini/gemini-2.5-flash-lite | 77 | 100% | 301 | 78% | — | — | ×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 2 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 77 | 100% | 790 | 100% | — | — | ×1 | [kilo.ai](https://kilo.ai) | حدود ۲۰۰ درخواست در ساعت برای هر IP (≈ ۴٬۸۰۰ در روز) |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 77 | 100% | 805 | 100% | — | — | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 71 | 100% | 1857 | 100% | — | 64% ٭ | ×1 | [tokenrouter.com](https://tokenrouter.com) | نامشخص |
| 5 | tokenharbor/deepseek-v4.1-flash:free | 67 | 100% | 1429 | 100% | — | 100% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 6 | orcarouter/deepseek/deepseek-v4.1-flash-1214-free | 66 | 100% | 783 | 100% | — | — | ~×0.85 | [orcarouter.ai](https://orcarouter.ai) | اعلام نشده؛ پلن رایگان Hacker فقط مارک‌آپ صفر دارد و مدل‌های free در عمل 429 می‌دهند |
| 7 | gemini/gemini-3.5-flash-lite | 66 | 100% | 794 | 100% | — | — | ~×0.85 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 8 | tokenharbor/mimo-v2.5:free | 65 | 100% | 2361 | 57% | — | 97% ٭ | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 9 | tokenharbor/mimo-v2.6-flash:free | 61 | 100% | 1970 | 90% | — | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 10 | tokenharbor/deepseek-v4-flash:free | 60 | 100% | 3351 | 100% | — | — | ~×0.85 | [tokenharbor.ai](https://tokenharbor.ai) | سقف روزانه اعلام نشده؛ حساب رایگان ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت (سهمیهٔ مدل‌های free در پنجرهٔ ۷ روزه، بدون عدد) |
| 11 | pollinations/openai | 50 | 100% | 215 | 100% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 12 | pollinations/openai-fast | 42 | 83% | 244 | 67% | — | — | ×0.5 | [pollinations.ai](https://pollinations.ai) | بدون کلید: ۱ درخواست هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز برای هر IP (ریست ۰۰:۰۰ UTC)؛ با حساب: ۲۰ درخواست در دقیقه و ۲٬۰۰۰ در روز |
| 13 | gemini/gemini-2.5-flash | 27 | 100% | 776 | 100% | — | — | ×0.35 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |
| 14 | gemini/gemma-4-31b-it | 22 | 17% | 664 | 0% | — | — | ×1 | [aistudio.google.com](https://aistudio.google.com) | 2.5-flash حدود ۲۰ درخواست/روز؛ 2.5-flash-lite حدود ۵۰۰/روز؛ gemma-4 حدود ۱۴٬۴۰۰/روز |

> T1 (توانایی پایه) = میانگین نرخ موفقیت سه پروب سادهٔ json، استدلال و فارسی.
> ستون «سقف» ضریب سقف رایگان است (AGENTS.md بند ۵). «~×» یعنی سقف روزانه در آن منبع
> اعلام نشده و فرض ۱٬۰۰۰ درخواست در روز به کار رفته؛ «×» بدون «~» از مستندات منبع است.
> امتیاز خام هر مدل در models.json زیر rankScoreBase است.

> این منابع «نامشخص» نمایش داده می‌شوند ولی در امتیاز نامحدود (×1) فرض شده‌اند: tokenrouter

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: gemini/gemini-2.5-flash-lite, kilo/nvidia/nemotron-3-ultra-550b-a55b:free, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, orcarouter/deepseek/deepseek-v4.1-flash-1214-free, gemini/gemini-3.5-flash-lite, tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free, pollinations/openai, pollinations/openai-fast, gemini/gemini-2.5-flash, gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 402 — نیاز به اعتبار/پرداخت
- miarouter/gpt-6-luna: HTTP 503
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: HTTP 200
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: HTTP 200
- kilo/nvidia/nemotron-3.5-super-vl:free: HTTP 200
- zai/glm-4.5-flash: HTTP 200
- kilo/nvidia/nemotron-3.5-lightning:free: HTTP 200
- tokenrouter/z-ai/glm-5.3-flash-free: HTTP 200
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع

## ۵. رادار مدل‌های رایگان

- مدل رایگان تازه در این اجرا: موردی نیست
- کاتالوگ‌های بیرونی: OpenRouter (public catalogue): 14 رایگان از 463 · LLM7.io (public catalogue): 0 رایگان از 77
- منابع بررسی‌شده: 9

