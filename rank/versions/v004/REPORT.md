# گزارش رتبه‌بندی مدل‌های رایگان — v004

- runId: `2026-12-09T11-40-38Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/mimo-v2.5:free — امتیاز 89، پایداری 100%، تأخیر 3210ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 82
2. tokenharbor/mimo-v2.6-flash:free — 76
3. tokenharbor/deepseek-v4-flash:free — 58

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/mimo-v2.5:free | 89 | 100% | 3210 | 67% | — | 97% ٭ |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 82 | 67% | 1869 | 33% | — | 100% ٭ |
| 3 | tokenharbor/mimo-v2.6-flash:free | 76 | 67% | 1964 | 33% | — | — |
| 4 | tokenharbor/deepseek-v4-flash:free | 58 | 67% | 4759 | 67% | — | — |
| 5 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 50 | 33% | 2415 | 0% | — | 64% ٭ |
| 6 | miarouter/gpt-6.1-sol | 46 | 42% | 3272 | 33% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free, miarouter/gpt-6.1-sol

## ۴. مسدود/خطا
- xingchiapi/gpt-6.1-sol: پاسخ نداد
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- mistral/mistral-small-latest: 402 — نیاز به اعتبار/پرداخت
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-lightning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-super-vl:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- miarouter/claude-opus-5-5: timeout/شبکه
