# گزارش رتبه‌بندی مدل‌های رایگان — v015

- runId: `2026-12-16T05-07-33Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 100، پایداری 100%، تأخیر 306ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 78
2. tokenharbor/mimo-v2.6-flash:free — 74
3. tokenharbor/deepseek-v4-flash:free — 73

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 100 | 100% | 306 | 100% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 78 | 100% | 2655 | 100% | — | 100% ٭ |
| 3 | tokenharbor/mimo-v2.6-flash:free | 74 | 100% | 1935 | 100% | — | — |
| 4 | tokenharbor/deepseek-v4-flash:free | 73 | 100% | 2058 | 100% | — | — |
| 5 | tokenharbor/mimo-v2.5:free | 69 | 83% | 2210 | 67% | — | 97% ٭ |
| 6 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 65 | 83% | 1174 | 67% | — | 64% ٭ |
| 7 | pollinations/openai-fast | 57 | 67% | 834 | 67% | — | — |
| 8 | tokenrouter/deepseek/deepseek-v4.1-flash-1214-free | 52 | 67% | 1563 | 67% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free, pollinations/openai-fast, tokenrouter/deepseek/deepseek-v4.1-flash-1214-free

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- tokenrouter/z-ai/glm-5.3-flash-free: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
