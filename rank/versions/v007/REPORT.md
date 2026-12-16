# گزارش رتبه‌بندی مدل‌های رایگان — v007

- runId: `2026-12-13T12-26-26Z`
- حالت: `quick` (سرعت/پایداری؛ قدرت از rank/capability.json)
- probeVersion: `hard@3`
- وزن‌ها: سرعت 0.25 · پایداری 0.55 · قدرت 0.2
- checksum `config.json` قبل/بعد: فایلی وجود ندارد و نوشته نشد ✅

## ۱. بهترین
pollinations/openai — امتیاز 77، پایداری 67%، تأخیر 298ms

## ۲. سه پشتیبان
1. kilo/nvidia/nemotron-3-ultra-550b-a55b:free — 67
2. pollinations/openai-fast — 46

## ۳. جدول کامل
| # | مدل | امتیاز | پایداری | تأخیر (ms) | T1 | T2 | قدرت |
|---|---|---|---|---|---|---|---|
| 1 | pollinations/openai | 77 | 67% | 298 | 33% | — | — |
| 2 | kilo/nvidia/nemotron-3-ultra-550b-a55b:free | 67 | 83% | 953 | 67% | — | — |
| 3 | pollinations/openai-fast | 46 | 33% | 404 | 33% | — | — |


> این مدل‌ها نه T2 دادند نه رکورد قبلی دارند؛ امتیازشان فقط بر پایهٔ سرعت/پایداری است: pollinations/openai, kilo/nvidia/nemotron-3-ultra-550b-a55b:free, pollinations/openai-fast

## ۴. مسدود/خطا
- kilo/nvidia/nemotron-3.5-lightning:free: پاسخ نداد
- kilo/nvidia/nemotron-3.5-super-vl:free: پاسخ نداد
- kilo/nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free: پاسخ نداد
- xingchiapi/gpt-6: timeout/شبکه
- xingchiapi/gpt-5.6: timeout/شبکه
