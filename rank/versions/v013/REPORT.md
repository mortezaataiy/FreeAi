# گزارش رتبه‌بندی مدل‌های رایگان — v013

- runId: `2026-12-14T12-48-10Z`
- حالت: `deep` (قدرت همین‌جا اندازه‌گیری شده)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 100، پایداری 100%، تأخیر 184ms

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — 73
2. tokenrouter/deepseek/deepseek-v4.1-flash-1017-free — 52
3. tokenharbor/mimo-v2.5:free — 42

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 100 | 100% | 184 | 100% | — | — |
| 2 | tokenharbor/deepseek-v4.1-flash:free | 73 | 100% | 1453 | 100% | 75% | 75% |
| 3 | tokenrouter/deepseek/deepseek-v4.1-flash-1017-free | 52 | 67% | 10743 | 100% | 75% | 75% |
| 4 | tokenharbor/mimo-v2.5:free | 42 | 67% | 10706 | 100% | 25% | 25% |
| 5 | tokenharbor/deepseek-v4-flash:free | 35 | 50% | 10720 | 67% | — | — |
| 10 | pollinations/openai-fast | 12 | 17% | 10731 | 0% | — | — |


> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, tokenharbor/deepseek-v4-flash:free, pollinations/openai-fast

## ۴. مسدود/خطا
- mistral/codestral-2508: 402 — نیاز به اعتبار/پرداخت
- tokenrouter/z-ai/glm-5.3-flash-free: 403 — دسترسی ممنوع
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/deepseek/deepseek-v4-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/gpt-6-luna: 401 — کلید نامعتبر/غیرمجاز
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- miarouter/deepseek-v4.1-flash-1017: 403 — دسترسی ممنوع
- miarouter/deepseek-v4.1-flash-1017-uncensored: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-lightning:free: timeout/شبکه
- orcarouter/z-ai/glm-5.3-flash-free: 429 — محدودیت ظرفیت/نرخ
- kilo/~z-ai/glm-latest:free: timeout/شبکه
- tokenharbor/mimo-v2.6-flash:free: timeout/شبکه
- kilo/z-ai/glm-5.3:free: 429 — محدودیت ظرفیت/نرخ
- kilo/nvidia/nemotron-3.5-super-vl:free: timeout/شبکه
- omniroute/kilo-auto/free: timeout/شبکه
