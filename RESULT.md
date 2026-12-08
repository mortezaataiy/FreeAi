# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-08T14:11:24.495Z
- runId: `2026-12-08T14-11-24Z` (دادهٔ تست از اجرای `2026-12-08T13-31-53Z`)
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
tokenharbor/deepseek-v4.1-flash:free — امتیاز 100٪، پایداری 100%، تأخیر 1254ms، قدرت 100% (تحقیقات قبلی)

## ۲. سه پشتیبان
1. tokenharbor/mimo-v2.5:free — امتیاز 92٪، پایداری 100%، تأخیر 1772ms، قدرت 97% (تحقیقات قبلی)
2. tokenharbor/mimo-v2.6-flash:free — امتیاز 91٪، پایداری 100%، تأخیر 1770ms، قدرت —
3. tokenharbor/deepseek-v4-flash:free — امتیاز 91٪، پایداری 100%، تأخیر 1775ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | قدرت |
|---|---|---|---|---|---|---|
| 1 | `tokenharbor/deepseek-v4.1-flash:free` | 100 | 100% | 1254 | 100% | 100% ٭ |
| 2 | `tokenharbor/mimo-v2.5:free` | 92 | 100% | 1772 | 100% | 97% ٭ |
| 3 | `tokenharbor/mimo-v2.6-flash:free` | 91 | 100% | 1770 | 100% | — |
| 4 | `tokenharbor/deepseek-v4-flash:free` | 91 | 100% | 1775 | 100% | — |

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `tokenharbor/mimo-v2.6-flash:free`، `tokenharbor/deepseek-v4-flash:free`


## ۴. مسدود / تست‌نشده
- `xingchiapi/gpt-6.1-sol` — پاسخ نداد
- `kilo/nvidia/nemotron-3.5-lightning:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3.5-super-vl:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 429 — محدودیت ظرفیت/نرخ
- `mistral/mistral-small-latest` — 402 — نیاز به اعتبار/پرداخت
- `orcarouter/deepseek/deepseek-v4.1-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` — timeout/شبکه
- `miarouter/(none)` — کلید تنظیم نشده (در .env یا کانفیگ صریح نیست)

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
