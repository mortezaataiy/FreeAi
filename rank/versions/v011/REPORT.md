# گزارش رتبه‌بندی مدل‌های رایگان — v011

- runId: `2026-12-13T14-28-21Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai-fast — امتیاز 89، پایداری 83%، تأخیر 267ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 79
2. tokenharbor/mimo-v2.5:free — 78
3. tokenharbor/deepseek-v4-flash:free — 73

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai-fast | 89 | 83% | 267 | 67% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 79 | 100% | 1670 | 100% | — | 100% ٭ |
| 3 | tokenharbor/mimo-v2.5:free | 78 | 100% | 2126 | 90% | — | 97% ٭ |
| 4 | tokenharbor/deepseek-v4-flash:free | 73 | 100% | 1990 | 100% | — | — |
| 5 | tokenharbor/mimo-v2.6-flash:free | 72 | 100% | 2966 | 90% | — | — |
| 6 | pollinations/openai | 72 | 67% | 324 | 33% | — | — |
| 7 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 71 | 100% | 4172 | 100% | — | — |
| 8 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 60 | 83% | 4095 | 67% | — | 64% ٭ |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai-fast, tokenharbor/deepseek-v4-flash:free, tokenharbor/mimo-v2.6-flash:free, pollinations/openai, kilo/nvidia/nemotron-3-ultra-550b-a55b:free

## ۴. مسدود/خطا
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/qwen/qwen3-coder-free: HTTP 404
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: timeout/شبکه
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: پاسخ نداد
- omniroute/kilo-auto/free: timeout/شبکه
