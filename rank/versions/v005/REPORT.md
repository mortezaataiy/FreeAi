# گزارش رتبه‌بندی مدل‌های رایگان — v005

- runId: `2026-12-12T05-33-12Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/deepseek-v4-flash:free — امتیاز 100، پایداری 100%، تأخیر 1764ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 96
2. tokenharbor/mimo-v2.6-flash:free — 94
3. tokenharbor/mimo-v2.5:free — 64

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/deepseek-v4-flash:free | 100 | 100% | 1764 | 100% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 96 | 100% | 2057 | 100% | — | 100% ٭ |
| 3 | tokenharbor/mimo-v2.6-flash:free | 94 | 100% | 2174 | 90% | — | — |
| 4 | tokenharbor/mimo-v2.5:free | 64 | 67% | 5764 | 67% | — | 97% ٭ |
| 5 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 57 | 67% | 6130 | 67% | — | 64% ٭ |
| 6 | miarouter/gpt-6-luna | 41 | 50% | 8320 | 0% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenharbor/deepseek-v4-flash:free, tokenharbor/mimo-v2.6-flash:free, miarouter/gpt-6-luna

## ۴. مسدود/خطا
- xingchiapi/gpt-6.1-sol: پاسخ نداد
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-lightning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-super-vl:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: 402 — نیاز به اعتبار/پرداخت
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
