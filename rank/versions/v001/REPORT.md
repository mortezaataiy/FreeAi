# گزارش رتبه‌بندی مدل‌های رایگان — v001

- runId: `2026-12-08T14-11-24Z` (دادهٔ تست از اجرای `2026-12-08T13-31-53Z`)
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
tokenharbor/deepseek-v4.1-flash:free — امتیاز 100، پایداری 100%، تأخیر 1254ms

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.5:free — 92
2. tokenharbor/mimo-v2.6-flash:free — 91
3. tokenharbor/deepseek-v4-flash:free — 91

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | tokenharbor/deepseek-v4.1-flash:free | 100 | 100% | 1254 | 100% | — | 100% ٭ |
| 2 | tokenharbor/mimo-v2.5:free | 92 | 100% | 1772 | 100% | — | 97% ٭ |
| 3 | tokenharbor/mimo-v2.6-flash:free | 91 | 100% | 1770 | 100% | — | — |
| 4 | tokenharbor/deepseek-v4-flash:free | 91 | 100% | 1775 | 100% | — | — |

٭ قدرت از تحقیقات قبلی (rank/capability.json) آمده و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: tokenharbor/mimo-v2.6-flash:free, tokenharbor/deepseek-v4-flash:free

## ۴. مسدود/خطا
- xingchiapi/gpt-6.1-sol: پاسخ نداد
- kilo/nvidia/nemotron-3.5-lightning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-ultra-550b-a55b:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- kilo/nvidia/nemotron-3.5-super-vl:free: CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: 403 — دسترسی ممنوع
- orcarouter/orcarouter/free: 429 — محدودیت ظرفیت/نرخ
- mistral/mistral-small-latest: 402 — نیاز به اعتبار/پرداخت
- orcarouter/deepseek/deepseek-v4.1-flash-free: 429 — محدودیت ظرفیت/نرخ
- tokenrouter/deepseek/deepseek-v4.1-flash-1017-free: timeout/شبکه
- miarouter/(none): کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)
