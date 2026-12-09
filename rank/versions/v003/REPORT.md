# گزارش رتبه‌بندی مدل‌های رایگان — v003

- runId: `2026-12-09T11-21-45Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/mimo-v2.6-flash:free — امتیاز 97، پایداری 100%، تأخیر 1844ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 91
2. tokenharbor/deepseek-v4-flash:free — 65
3. tokenharbor/mimo-v2.5:free — 52

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/mimo-v2.6-flash:free | 97 | 100% | 1844 | 100% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 91 | 83% | 1655 | 67% | — | 100% ٭ |
| 3 | tokenharbor/deepseek-v4-flash:free | 65 | 67% | 2769 | 33% | — | — |
| 4 | tokenharbor/mimo-v2.5:free | 52 | 50% | 8192 | 33% | — | 97% ٭ |
| 5 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 35 | 33% | 10621 | 33% | — | 64% ٭ |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free

## ۴. مسدود/خطا
- xingchiapi/gpt-6.1-sol: پاسخ نداد
- kilo/nvidia/nemotron-3.5-lightning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- tokenrouter/qwen/qwen3-coder-free: timeout/شبکه
- miarouter/claude-opus-5-5: timeout/شبکه
- miarouter/gpt-6.1-sol: timeout/شبکه
