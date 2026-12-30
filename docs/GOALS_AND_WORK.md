# اهداف و کارهای انجام‌شده

## اهداف پروژه

**هدف اصلی:** با قرار دادن مدل‌های رایگان پشت **OmniRoute** (`127.0.0.1:20128`) به‌عنوان یک دروازهٔ واحد، همهٔ آن‌ها را به‌صورت یکسان روی همین سیستم و شبکه تست و مقایسه کنیم تا دقیقاً بفهمیم کدام مدل در عمل بهتر کار می‌کند — هم از نظر **سرعت (و پایداری)**، هم **قدرت**، و هم **نداشتن محدودیت (سقف رایگان بالا)**.

- کشف مدل‌های رایگان در دسترس و بردن آن‌ها پشت OmniRoute.
- تست ماشینی سرعت، پایداری و توانایی مدل‌ها از مسیر یکسان.
- رتبه‌بندی با سه ضریب هم‌وزن: سرعت+پایداری، قدرت، سقف رایگان (نداشتن محدودیت).
- تولید خروجی نسخه‌دار و آمادهٔ استفاده در `rank/versions/vNNN/`.
- نوشتن `RESULT.md` در ریشه بعد از هر اجرا.
- نگه‌داشتن کلیدها فقط در `.env` و چاپ نکردن مقدار آن‌ها.

## OmniRoute

### وضعیت فعلی

- سرور روی `127.0.0.1:20128` فعال است.
- کلید قدیمی OmniRoute نامعتبر بود (HTTP 401).
- یک کلید جدید ساخته شد و در `.env` ذخیره شد.
- مقدار کلید در چت یا فایل‌های کامیت‌شده چاپ نشد.
- `autostart` فعال شد تا سرور بعد از ریستارت سیستم هم بالا بیاید.

### کمبوهای تست‌شده

- `free-daily`: gemini-3.5-flash-lite، پاسخ 200 PONG، حدود 1.5 ثانیه.
- `strong`: tokenharbor/deepseek-v4.1-flash:free، پاسخ 200 PONG، حدود 7.5 ثانیه.

### کانفیگ کمبوها (پیشنهادی و معتبر)

- `comboCooldownWaitEnabled: false`
- `failoverBeforeRetry: true`
- `maxRetries: 0`
- `retryDelayMs: 0`
- `fallbackDelayMs: 0`
- `targetTimeoutMs: 45000`
- `comboTimeoutMs: 120000`
- `hedging: false`
- استراتژی: `priority`

### Failover خودکار `tokenharbor` ← `tokenrouter` (وقتی سهمیهٔ harbor تمام می‌شود)

OmniRoute این جابه‌جایی را به‌صورت **داخلی و خودکار** انجام می‌دهد؛ نیازی به اسکریپت جانبی یا تغییر دستی ندارد، به شرطی که کمبوی `strong` درست چیده شود:

1. **چرا پشت خطای `tokenharbor` نمی‌مانیم؟**
   - با تنظیم `strategy: "priority"` + `comboCooldownWaitEnabled: false` + `failoverBeforeRetry: true` + `maxRetries: 0` + `retryDelayMs: 0` + `fallbackDelayMs: 0`:
   - به‌محض اینکه `tokenharbor` خطای `429` (اتمام سهمیه یا cooldown) بدهد، OmniRoute در لاگ واقعی ظرف **~۲ میلی‌ثانیه** روی مدل بعدی (`tokenrouter`) سوییچ می‌کند.
   - پس از پایان دورهٔ cooldown (توسط `ConnectionRecovery`)، اولین درخواست دوباره `tokenharbor` را امتحان می‌کند؛ اگر سهمیه‌اش برگشته باشد خودکار به آن برمی‌گردد و اگر نه، دوباره فوری به `tokenrouter` می‌رود.
2. **چیدمان پیشنهادی کمبوی `strong`:**
   - ردیف ۱: `tokenharbor/deepseek-v4-flash:free` (کانتکست `1M` — وقتی سهمیه دارد بهترین گزینه برای نشست‌های سنگین)
   - ردیف ۲: `tokenharbor/deepseek-v4.1-flash:free-high` (کانتکست `128K`)
   - ردیف ۳: `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` (کانتکست `128K` — پشتیبان اصلی وقتی `tokenharbor` روی `429` است)
   - مدل‌های با کانتکست خیلی پایین مثل `orcarouter/z-ai/glm-5.3-flash-free` (`~16K`) و `pollen/openai-fast` (`~4K`) نباید جلوی صف `strong` باشند.
3. **نکتهٔ مهم (محدودیت واقعی):**
   - وقتی `tokenharbor` روی `429` است، تنها دلیل گیر کردن درخواست‌ها در `tokenrouter` خودِ سوئیچ نیست؛ بلکه **طول پرامپت بالای `128K`** است که `tokenrouter` آن را با `400` (`> 128000 maximum`) رد می‌کند. در آن شرایط باید طول نشست زیر `128K` نگه داشته شود تا زمان ریست شدن سهمیهٔ `tokenharbor`.

### دستور روشن کردن سرور

```bash
P="$HOME/AppData/Local/Author Software/nvm/installs/v24.21.0/node_modules/omniroute"
PORT=20128 OMNIROUTE_SERVER_HOST=127.0.0.1 node "$P/bin/omniroute.mjs" serve --no-open --daemon
```

### دستور تست کمبوها

```bash
env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u http_proxy -u https_proxy -u all_proxy \
  -u NODE_USE_ENV_PROXY -u NO_PROXY -u no_proxy bash -c '
set -a; . ./.env; set +a
curl --ssl-no-revoke -sS --max-time 120 \
  -H "Authorization: Bearer $OMNIROUTE_API_KEY" \
  -H "Content-Type: application/json" \
  http://127.0.0.1:20128/v1/chat/completions \
  -d "{\"model\":\"free-daily\",\"messages\":[{\"role\":\"user\",\"content\":\"Reply with exactly one word: PONG\"}]}"
'
```

## کارهای انجام‌شده در این جلسه

1. تشخیص دادن که سرور OmniRoute مرده بود (PID قدیمی 12948، پورت 20128 بسته).
2. روشن کردن دوبارهٔ سرور OmniRoute.
3. تشخیص دادن که کلید قدیمی نامعتبر است (HTTP 401).
4. ساخت کلید جدید از طریق API ادمین.
5. به‌روز کردن `.env` با کلید جدید.
6. فعال کردن autostart سرور.
7. تست هر دو کمبو (`free-daily` و `strong`) با پاسخ 200 PONG.
8. نوشتن این مستندات.

## نکتهٔ امنیتی

مقدار کلیدهای API هرگز در چت، کد یا مستندات چاپ نمی‌شود. فقط نام متغیر (`OMNIROUTE_API_KEY`) ذکر می‌شود.
