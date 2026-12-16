# گزارش رتبه‌بندی مدل‌های رایگان — v016

- runId: `2026-12-16T05-24-07Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 98، پایداری 100%، تأخیر 262ms

## ۲. سه پشتیبان
1. pollinations/openai-fast — 89
2. tokenrouter/deepseek/deepseek-v4.1-flash-1214-free — 79
3. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 73

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 98 | 100% | 262 | 100% | — | — |
| 2 | pollinations/openai-fast | 89 | 83% | 246 | 67% | — | — |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 79 | 100% | 773 | 100% | — | — |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 73 | 100% | 1293 | 100% | — | 64% ٭ |
| 5 | tokenharbor/deepseek-v4-flash:free | 72 | 100% | 2153 | 100% | — | — |
| 6 | tokenharbor/mimo-v2.6-flash:free | 71 | 100% | 2883 | 90% | — | — |
| 7 | tokenharbor/mimo-v2.5:free | 68 | 83% | 2082 | 57% | — | 97% ٭ |
| 8 | gemini/gemini-2.5-flash | 60 | 83% | 3323 | 100% | — | — |
| 9 | tokenharbor/deepseek-v4.1-flash:free | 60 | 67% | 1678 | 67% | — | 100% ٭ |
| 10 | gemini/gemini-2.5-flash-lite | 47 | 67% | 10596 | 78% | — | — |
| 17 | gemini/gemma-4-31b-it | 23 | 33% | 26922 | 23% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, pollinations/openai-fast, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free, tokenharbor/deepseek-v4-flash:free, tokenharbor/mimo-v2.6-flash:free, gemini/gemini-2.5-flash, gemini/gemini-2.5-flash-lite, gemini/gemma-4-31b-it

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.7-flash: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- zai/glm-4.5-flash: 429 — محدودیت ظرفیت/نرخ
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- zai/glm-4.6v-flash: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- gemini/gemini-3.5-flash-lite: timeout/شبکه
- tokenrouter/z-ai/glm-5.3-flash-free: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
