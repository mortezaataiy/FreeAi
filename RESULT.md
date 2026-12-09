# نتیجهٔ آخرین بررسی

> این فایل بعد از هر اجرا از نو نوشته می‌شود. نسخه‌های تاریخی و کامل در `rank/versions/vNNN/` می‌مانند.

- حالت: **بررسی کن (سریع)**
- زمان: 2026-12-09T11:50:48.425Z
- runId: `2026-12-09T11-40-38Z`
- نسخهٔ پروب: `hard@3`
- وزن‌ها: پایداری 0.55 · سرعت 0.25 · قدرت 0.2
- منبع قدرت: `rank/capability.json` — hard@3 · 2026-12-06 (3 مدل)
- checksum `config.json`: فایلی وجود ندارد (کلیدها فقط از `.env`) — هیچ فایلی نوشته نشد ✅

در این حالت فقط سرعت، پایداری و دسترسی‌پذیری اندازه‌گیری شده و قدرت مدل‌ها از تحقیقات قبلی (`rank/capability.json`) آمده است.

## ۱. بهترین
tokenharbor/mimo-v2.5:free — امتیاز 89٪، پایداری 100%، تأخیر 3210ms، قدرت 97% (تحقیقات قبلی)

## ۲. سه پشتیبان
1. tokenharbor/deepseek-v4.1-flash:free — امتیاز 82٪، پایداری 67%، تأخیر 1869ms، قدرت 100% (تحقیقات قبلی)
2. tokenharbor/mimo-v2.6-flash:free — امتیاز 76٪، پایداری 67%، تأخیر 1964ms، قدرت —
3. tokenharbor/deepseek-v4-flash:free — امتیاز 58٪، پایداری 67%، تأخیر 4759ms، قدرت —

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | قدرت |
|---|---|---|---|---|---|---|
| 1 | `tokenharbor/mimo-v2.5:free` | 89 | 100% | 3210 | 67% | 97% ٭ |
| 2 | `tokenharbor/deepseek-v4.1-flash:free` | 82 | 67% | 1869 | 33% | 100% ٭ |
| 3 | `tokenharbor/mimo-v2.6-flash:free` | 76 | 67% | 1964 | 33% | — |
| 4 | `tokenharbor/deepseek-v4-flash:free` | 58 | 67% | 4759 | 67% | — |
| 5 | `tokenrouter/deepseek/deepseek-v4.1-flash-1017-free` | 50 | 33% | 2415 | 0% | 64% ٭ |
| 6 | `miarouter/gpt-6.1-sol` | 46 | 42% | 3272 | 33% | — |

٭ قدرتِ این مدل‌ها از تحقیقات قبلی آمده (`rank/capability.json`) و در همین اجرا اندازه‌گیری نشده.

> این مدل‌ها نه T2 داشتند نه رکورد قبلی، پس قدرتشان در امتیاز لحاظ نشده: `tokenharbor/mimo-v2.6-flash:free`، `tokenharbor/deepseek-v4-flash:free`، `miarouter/gpt-6.1-sol`


## ۴. مسدود / تست‌نشده
- `xingchiapi/gpt-6.1-sol` — پاسخ نداد
- `tokenrouter/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — 403 — دسترسی ممنوع
- `orcarouter/orcarouter/free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/deepseek/deepseek-v4.1-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/z-ai/glm-5.3-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `orcarouter/deepseek/deepseek-v4-flash-free` — 429 — محدودیت ظرفیت/نرخ
- `mistral/mistral-small-latest` — 402 — نیاز به اعتبار/پرداخت
- `kilo/nvidia/nemotron-3-ultra-550b-a55b:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3.5-lightning:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `kilo/nvidia/nemotron-3.5-super-vl:free` — CLI exit 1 — exit 1: 'C:\Users\morteza.ataee\AppData\Local\Author' is not recognized as an internal or external command, operable program or batch file.
- `miarouter/claude-opus-5-5` — timeout/شبکه

---

اگر بررسی عمیق خواستی: `node rank/run.mjs --mode=deep --emit` (قدرت مدل‌ها همین‌جا اندازه‌گیری می‌شود).
