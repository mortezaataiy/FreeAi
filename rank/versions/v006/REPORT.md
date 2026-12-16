# گزارش رتبه‌بندی مدل‌های رایگان — v006

- runId: `2026-12-13T10-27-20Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/deepseek-v4-flash:free — امتیاز 88، پایداری 100%، تأخیر 2114ms

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.6-flash:free — 76
2. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 74
3. tokenharbor/deepseek-v4.1-flash:free — 73

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/deepseek-v4-flash:free | 88 | 100% | 2114 | 100% | — | — |
| 2 | tokenharbor/mimo-v2.6-flash:free | 76 | 83% | 2189 | 67% | — | — |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 74 | 83% | 2151 | 67% | — | 64% ٭ |
| 4 | tokenharbor/deepseek-v4.1-flash:free | 73 | 50% | 1325 | 33% | — | 100% ٭ |
| 5 | tokenharbor/mimo-v2.5:free | 60 | 67% | 7946 | 67% | — | 97% ٭ |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenharbor/deepseek-v4-flash:free, tokenharbor/mimo-v2.6-flash:free

## ۴. مسدود/خطا
- xingchiapi/gpt-6: پاسخ نداد
- xingchiapi/gpt-5.6: پاسخ نداد
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-lightning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- miarouter/deepseek-v4.1-flash-1017: 401 — کلید نامعتبر/غیرمجاز
- miarouter/deepseek-v4.1-flash-1017-uncensored: 401 — کلید نامعتبر/غیرمجاز
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
