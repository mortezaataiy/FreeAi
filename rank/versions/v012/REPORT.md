# گزارش رتبه‌بندی مدل‌های رایگان — v012

- runId: `2026-12-14T06-48-12Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai-fast — امتیاز 77، پایداری 67%، تأخیر 257ms

## ۲. سه پشتیبان
1. pollinations/openai — 62
2. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 62
3. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — 50

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai-fast | 77 | 67% | 257 | 33% | — | — |
| 2 | pollinations/openai | 62 | 83% | 576 | 100% | 25% | 25% |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 62 | 83% | 2007 | 67% | — | 64% ٭ |
| 4 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 50 | 67% | 1846 | 33% | — | — |
| 5 | tokenharbor/deepseek-v4.1-flash:free | 49 | 67% | 2465 | 67% | 50% | 50% |
| 6 | tokenharbor/mimo-v2.6-flash:free | 49 | 67% | 2486 | 33% | — | — |
| 7 | tokenharbor/mimo-v2.5:free | 48 | 50% | 10603 | 57% | — | 97% ٭ |
| 8 | tokenharbor/deepseek-v4-flash:free | 42 | 67% | 7799 | 67% | 25% | 25% |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai-fast, kilo/nvidia/nemotron-3-ultra-550b-a55b:free, tokenharbor/mimo-v2.6-flash:free

## ۴. مسدود/خطا
- omniroute/kilo-auto/free: timeout/شبکه
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- kilo/nvidia/nemotron-3.5-lightning:free: timeout/شبکه
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: timeout/شبکه
