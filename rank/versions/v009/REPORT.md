# گزارش رتبه‌بندی مدل‌های رایگان — v009

- runId: `2026-12-13T12-51-56Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/deepseek-v4.1-flash:free — امتیاز 78، پایداری 100%، تأخیر 1528ms

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.5:free — 77
2. pollinations/openai — 77
3. tokenharbor/deepseek-v4-flash:free — 72

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/deepseek-v4.1-flash:free | 78 | 100% | 1528 | 100% | — | 100% ٭ |
| 2 | tokenharbor/mimo-v2.5:free | 77 | 100% | 2036 | 90% | — | 97% ٭ |
| 3 | pollinations/openai | 77 | 67% | 209 | 33% | — | — |
| 4 | tokenharbor/deepseek-v4-flash:free | 72 | 100% | 1999 | 100% | — | — |
| 5 | pollinations/openai-fast | 56 | 67% | 619 | 33% | — | — |
| 6 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 50 | 67% | 7688 | 67% | — | 64% ٭ |
| 7 | tokenharbor/mimo-v2.6-flash:free | 49 | 67% | 2184 | 23% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, tokenharbor/deepseek-v4-flash:free, pollinations/openai-fast, tokenharbor/mimo-v2.6-flash:free

## ۴. مسدود/خطا
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: timeout/شبکه
- kilo/nvidia/nemotron-3.5-lightning:free: timeout/شبکه
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: timeout/شبکه
- kilo/nvidia/nemotron-3.5-super-vl:free: timeout/شبکه
