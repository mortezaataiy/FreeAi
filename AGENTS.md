# AGENTS.md — راهنمای ایجنت

این فایل برای هر ایجنتی است که در این ریپو کار می‌کند (Codex، Claude Code، OpenCode،
Codebuff، Kilo، Cline، aider …). فارسی بنویس، مسیرها و نام فایل‌ها انگلیسی می‌مانند.

---

## ۰) پروژه چیست

ابزاری که هر کسی روی **سیستم و شبکهٔ خودش** اجرا می‌کند تا بفهمد کدام مدل رایگان برای او
بهتر است. اعداد از تست واقعی همان دستگاه می‌آید، نه از وب.

هدف: **کشف → تست ماشینی → رتبه‌بندی → خروجی نسخه‌دار و آمادهٔ استفاده.**

---

## ۱) قاعدهٔ طلایی

- کلیدها فقط در `.env` یا فایل کانفیگی که خود کاربر با `--config=`/`RANK_CONFIGS` می‌دهد.
  **هرگز** در کد، خروجی، لاگ یا چت چاپ نشوند. در خروجی نسخه‌دار فقط **نام** متغیر می‌آید
  (`tokenEnv`)، نه مقدارش.
- ابزار **هیچ فایل کانفیگی نمی‌سازد**. اگر `config.json` کاربر وجود داشت فقط خوانده
  می‌شود و قبل/بعد از هر اجرا SHA-256 گرفته و در گزارش ثبت می‌شود؛ نبودنش خطا نیست.
- هیچ ایجنتی کلید نمی‌سازد و نمی‌خرد؛ فقط مصرف می‌کند و کمبود را گزارش می‌دهد.
- `_archive/` آرشیو محلی است (ignore شده). برای انتشار عمومی به آن دست نزن و از آن چیزی
  داخل ریپو نکش.

---

## ۲) «بررسی کن» یعنی چه

اگر کاربر گفت «بررسی کن»، این چهار قدم را انجام بده و در پایان **دقیقاً** همان قالب
سه‌بخشی فارسی را بده:

**قدم ۱ — کشف:** `node rank/run.mjs --discover` تا ببینی امروز چه مدل‌های رایگانی از
منابع در دسترس کشف می‌شوند. مدل تازه‌ای پیدا شد؟ در `rank/providers.json` در
`seedModels` همان منبع اضافه‌اش کن.

**قدم ۲ — کلید نبود؟ فقط گزارش کن:** اگر منبعی کلید ندارد، در `.env` ننویس و از کاربر
هم نخواه مقدارش را در چت بگوید. فقط بنویس چه کلیدی لازم است (→ `docs/providers.md`).

**قدم ۳ — تست سریع (حالت «بررسی کن»):** یک اجرای کوتاه بزن که شبکه را هدر ندهد:

```bash
node rank/run.mjs --mode=quick --emit
```

این حالت فقط سرعت/پایداری/دسترسی‌پذیری را اندازه می‌گیرد و قدرت را از
`rank/capability.json` می‌آورد. اگر کاربر «بررسی عمیق» خواست، `--mode=deep --emit` بزن تا
T2 هم همین‌جا اندازه‌گیری شود. لازم نیست همهٔ مدل‌ها تست شوند؛ دو–سه مدل قبلی + هر مدل
تازه کافی است.

**قدم ۴ — خروجی:** `RESULT.md` ریشه را بخوان (هر اجرا از نو نوشته می‌شود؛ نسخهٔ دست‌نخورده
در `rank/versions/vNNN/REPORT.md` است) و در چت این را بده:

```
۱. بهترین ایجنت یا مدل: <نام>
۲. سه مدل یا ایجنت پشتیبان: <۱>، <۲>، <۳>
۳. خلاصهٔ تست‌ها و دلایل:
   - <مدل>: <امتیاز>٪ — <دلیل دقیق>
   - ...
   - موارد مسدود/تست‌نشده: <مدل> — <کد خطا و دلیل>
```

قاعده‌ها:
- ترتیب از بهترین به بدترین، فقط بر اساس نتیجهٔ تست واقعی؛ نظر شخصی ممنوع.
- مدل `specialized: true` (فقط ابزار) را جدا و با برچسب بگو.
- هر چیزی که ۴۰۱/۴۰۲/۴۲۹/کلید-ندارد/`client_not_allowed` خورده، «مسدود» است نه «بد».
- عدد قدرتی که از تحقیقات قبلی آمده (`capabilitySource: "prior"`) را همان‌طور گزارش کن؛
  آن را به‌عنوان اندازه‌گیری امروز جا نزن.
- اگر یک `timeout` مشکوک بود، یک بار دیگر بزن؛ شبکهٔ کاربر ممکن است قطع شده باشد.

---

## ۳) چرخهٔ خودکار (پنج مرحله، همه نسخه‌دار)

```
rank/providers.json ──▶ discover ──▶ rank/runs/<runId>/discovered.json
                                          │
                                     probe (T0 → T1 → T2)
                                          │
                          rank/runs/<runId>/probes/<provider>__<model>.json
                                          │
                                       score / rank
                                          │
              rank/versions/vNNN/{config.json, models.json, registry.json, REPORT.md}
                                          │
              RESULT.md (ریشه؛ هر اجرا بازنویسی) + rank/state/history.json + latest.json
```

امتیاز و نسخه‌دهی در `rank/lib/score.mjs` و `rank/lib/emit.mjs` است. ترتیب مراحل را
عوض نکن؛ هر مرحله به خروجی مرحلهٔ قبل وابسته است.

---

## ۴) سه مرحلهٔ تست

**T0 — زنده‌بودن و سرعت (ارزان):** سه تلاش با پرامپت
`Reply with exactly one word: PONG`؛ تلاش اول استریم (برای تشخیص SSE)، دو تای بعد
غیراستریم. خروجی: `t0Passes/3`، میانهٔ latency، `streamOk`.

**T1 — توانایی پایه:** سه پروب از `probes/suites.mjs`: `json`، `reason`، `persian`.
دروازهٔ عبور به T2: میانگین T1 ≥ ۰٫۴ (قابل تغییر با `--t2-gate`).

**T2 — پروب‌های سخت:** از `probes/hard.mjs` با `probeVersion: "hard@3"`:
`code-hard`، `bug-hunt`، `needle-deep`، `constraint-stack`، `tool-chain`،
`persian-rule`، `long-output`. سقف پیش‌فرض: ۳ مدل برتر هر اجرا (`--t2-limit`).

---

## ۵) امتیاز

```
rankScore = 100 × (0.55 × stability + 0.25 × speedNorm + 0.20 × t2)
```

- `stability` = میانگین نرخ موفقیت T0/T1 (۰..۱)
- `speedNorm` = نرمال‌شدهٔ معکوس میانهٔ latency نسبت به سریع‌ترین مدل همان اجرا
- `قدرت` = میانگین امتیاز پروب‌های سخت: در `--mode=deep` اندازه‌گیریِ همین اجرا و در
  `--mode=quick` از `rank/capability.json` (با تاریخ و نسخهٔ پروب). منبعش در
  `capabilitySource` ثبت می‌شود: `measured` | `prior` | `null`.
- اگر نه T2 بود نه رکورد قبلی: `100 × (0.75 × stability + 0.25 × speedNorm)` و `scoreComplete: false`
- مرتب‌سازی: `rankScore` نزولی → `stability` نزولی → latency صعودی

---

## ۶) نسخه‌دارسازی (الزامی)

- هر اجرا `runId` یکتا می‌گیرد و فقط در `rank/runs/<runId>/` می‌نویسد.
- خروجی مصرفی در `rank/versions/vNNN/` فقط **append** می‌شود؛ نسخهٔ قبلی هرگز بازنویسی
  نمی‌شود. `state/latest.json` فقط اشاره‌گر به آخرین نسخه است.
- مجموعهٔ تست هم نسخه دارد؛ تغییر هر پروب = نسخهٔ جدید، و هر نتیجه به نسخهٔ پروب خودش
  ارجاع می‌دهد.
- در `versions/vNNN/config.json` به‌جای توکن خام `tokenEnv` نوشته می‌شود. فایل حاوی توکن
  (`config.local.json`) فقط با فلگ صریح `--inline` ساخته می‌شود و در `.gitignore` است.
- یک قفل در `rank/state/lock` جلوی اجرای هم‌زمان را می‌گیرد. اگر پروسه مرده و قفل مانده:
  فایل را پاک کن.
- `RESULT.md` در ریشه بعد از هر اجرا **از نو** نوشته می‌شود. نسخه نیست، اشاره‌گر به آخرین
  جواب است و عمداً در `.gitignore` نیست تا قابل کامیت باشد.

---

## ۷) دستورهای اجرا

```bash
node rank/run.mjs --discover                    # فقط کشف و وضعیت منابع
node rank/run.mjs --mode=quick --emit           # «بررسی کن»: سرعت/پایداری + نسخهٔ جدید
node rank/run.mjs --mode=deep --emit            # «بررسی عمیق»: T2 هم همین‌جا
node rank/run.mjs --tier=t0,t1 --emit           # همان quick، با صراحت مرحله‌ها
node rank/run.mjs --t2-only --t2-limit=3 --emit # فقط T2 روی برترین‌های اجرای قبل
node rank/run.mjs --emit-only --emit            # انتشار مجدد نتایج، بدون شبکه
node rank/run.mjs --emit-only --reuse=<runId> --emit
node rank/run.mjs --provider=tokenharbor --models=<m> --emit
node rank/diff.mjs v001..v002                   # مقایسهٔ دو نسخه
node rank/export-available.mjs --from=<runId>   # فایل استفاده‌محور rank/available.json
bash rank/daily.sh                              # اجرای کامل روزانه (T0+T1+T2) با لاگ
```

اگر پروکسی سیستم ناپایدار است، دستورهای شبکه را بدون پروکسی بزن:

```bash
env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u http_proxy -u https_proxy \
    -u all_proxy -u NODE_USE_ENV_PROXY -u NO_PROXY -u no_proxy node rank/run.mjs --mode=quick --emit
```

`daily.sh` خودش همین پاک‌سازی را انجام می‌دهد.

---

## ۸) منابع (آخرین وضعیت ثبت‌شده: ۲۰۲۶-۱۲-۰۷)

وضعیت هر منبع در `rank/providers.json` و `rank/agents.json` نگه‌داری می‌شود؛ جزئیات
کلیدها در `docs/providers.md`.

| منبع | نوع اتصال | وضعیت |
|---|---|---|
| Kilo | `kilo-cli` (`kilo run --format json -m kilo/<model>`) | سالم و keyless؛ هر فراخوانی ۲۰–۴۵s |
| Token Harbor | HTTP `/chat/completions` | سالم و سریع‌ترین منبع HTTP (۳/۳ موفق) |
| TokenRouter | HTTP | سالم |
| OrcaRouter | HTTP | کلید معتبر، مدل‌های free → `429 free_rate_limited` |
| MiaRouter | HTTP | ناپایدار: بیشتر مدل‌ها ۴۰۰/۵۰۲/۵۰۳ یا hang |
| Xingchi API | Responses API از طریق `codex-cli` | فقط Responses و فقط کلاینت‌های whitelist (`client_not_allowed`) |
| Mistral | HTTP | `/models` سالم، completion → `402` (اعتبار صفر) |

مسیر باینری Kilo مخصوص هر دستگاه است و در ریپو ذخیره نمی‌شود:
`KILO_CLI_PATH` (از `.env`) یا `kilo` روی PATH.

---

## ۹) تصمیم‌های قطعی

- ایجنت‌های غیر headless (TUI، ادیتور گرافیکی، افزونه) وارد `registry.json` نمی‌شوند؛
  فقط در `rank/agents.json` با `excluded: true` و دلیل نگه داشته می‌شوند.
- مدل tools-only با `specialized: true` جدا می‌ماند و در زنجیرهٔ اصلی نمی‌آید.
- `config.json` کاربر فقط خوانده می‌شود؛ سیستم هیچ فایل کانفیگ کاربر را بازنویسی نمی‌کند.
- اولویت همیشه سرعت و پایداری است، بعد قدرت مدل. تغییر این اولویت بدون هماهنگی ممنوع.

---

## ۱۰) قالب `registry.json`

در هر نسخه، `rank/versions/vNNN/registry.json` یک **آرایهٔ JSON** است؛ هر عضو یا
`kind: "model"` است یا `kind: "agent"`.

```
rank/agents.json                      # کاتالوگ ایجنت‌ها (دستی)
rank/schema/registry.schema.json      # JSON Schema برای اعتبارسنجی
rank/template/registry.example.json   # نمونهٔ کامل (مدل ok + مدل blocked + ایجنت)
```

فیلدهای مهم مدل: `id` (`provider/model`)، `transport` (`http` | `responses` |
`kilo-cli`)، `access` (`baseUrl`/`endpoint`/`cliPath` و `auth.envVar` = **نام** متغیر)،
`usableBy` / `notUsableBy`، `capabilities`، `scores`، `status` (`ok`|`blocked`|`pending`)
و `probeVersion`.

قاعدهٔ انتخاب ایجنت برای هر مدل:

```
http      → openai-chat      → opencode, aider, crush
responses → openai-responses → codex, opencode
kilo-cli  → kilo-cli         → kilo (فقط)
```

`verified: false` یعنی «از نظر تئوری می‌تواند، ولی واقعاً با این مدل تست نشده».

---

## ۱۱) خرابی‌های رایج

- **`UND_ERR_CONNECT_TIMEOUT` روی همه‌چیز:** اول DNS. در `rank/run.mjs` باید
  `dns.setDefaultResultOrder("ipv4first")` ست شده باشد؛ بعضی دروازه‌های رایگان اول IPv6
  می‌دهند و تا سقف ۱۰ ثانیهٔ undici وصل نمی‌شوند.
- **پروکسی ناپایدار:** همان `env -u …` بند ۷. بدون این، تست‌ها بی‌دلیل fail می‌شوند.
- **`--t2-only`/`--emit-only` می‌گوید اجرای قبلی نیست:** اول یک اجرای معمولی بزن.
- **قفل مانده در `rank/state/lock`:** اگر آن PID زنده نیست، فایل قفل را پاک کن.
- **`kilo` پیدا نمی‌شود:** `npm i -g @kilocode/cli` یا `KILO_CLI_PATH` در `.env`.
- **نتیجه عجیب و متناقض با اجرای قبل:** شبکهٔ کاربر بین دو درخواست قطع/وصل می‌شود؛
  نتیجهٔ `timeout` را به حساب بدبودن مدل نگذار.

---

## ۱۲) تاریخچهٔ کوتاه

- نسخه‌های `v001`…`v005` در بازهٔ ۲۰۲۶-۱۲-۰۷ ساخته و بعد به آرشیو منتقل شدند؛ در ریپوی
  عمومی فقط کد و قالب‌ها می‌مانند و هر کسی نسخهٔ خودش را می‌سازد.
- بهترین نتایج آن بازه: `tokenharbor/mimo-v2.6-flash:free` (۶۰٪ امتیاز کل، ۸۳٪ امتیاز
  سخت، ~۴٫۱s) و `tokenharbor/deepseek-v4-flash` (پایدار، ~۲٫۳s).
- T2 در آن بازه به‌خاطر قطعی شبکه کامل نشد؛ به همین دلیل `scoreComplete: false` است.
