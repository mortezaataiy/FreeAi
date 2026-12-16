# گزارش رتبه‌بندی مدل‌های رایگان — v014

- runId: `2026-12-15T06-48-05Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 89، پایداری 83%، تأخیر 192ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 79
2. tokenharbor/deepseek-v4-flash:free — 68
3. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 61

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 89 | 83% | 192 | 67% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 79 | 100% | 1370 | 100% | 100% | 100% |
| 3 | tokenharbor/deepseek-v4-flash:free | 68 | 100% | 1812 | 100% | 50% | 50% |
| 4 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 61 | 100% | 815 | 100% | 0% | 0% |
| 5 | pollinations/openai-fast | 51 | 67% | 1251 | 67% | — | — |
| 6 | tokenharbor/mimo-v2.6-flash:free | 47 | 67% | 3811 | 67% | — | — |
| 7 | tokenharbor/mimo-v2.5:free | 47 | 50% | 10748 | 33% | — | 97% ٭ |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, pollinations/openai-fast, tokenharbor/mimo-v2.6-flash:free

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/z-ai/glm-5.3-flash-free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/~z-ai/glm-latest:free: 401 — کلید نامعتبر/غیرمجاز
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/gpt-6.1-sol: timeout/شبکه
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
