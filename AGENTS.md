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
- **سقف رایگان بخشی از امتیاز است.** مدلی که خوب پاسخ می‌دهد ولی روزی ۱۰۰ درخواست
  بیشتر نمی‌دهد، «بهترین برای استفادهٔ روزانه» نیست. این ضریب خودکار اعمال می‌شود
  (بند ۵)؛ آن را دستی دور نزن و برای هر منبعی که سقفش را می‌دانی، `limitPerDay` یا
  `modelLimits` را در `rank/providers.json` پر کن. مدل با سقف ناشناخته بی‌سقف حساب
  نمی‌شود: ضریب ۰٫۸۵ (فرض ۱٬۰۰۰/روز) خودکار اعمال می‌شود و در گزارش ستون محدودیت
  همچنان «اعلام نشده» می‌ماند (ستون سقف `~0.85`).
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

سه ضریب مهم داریم و هر سه هم‌وزن‌اند (هرکدام ۱/۳). «سرعت و پایداری» یک ضریب واحدند:

```
performance = 0.6875 × stability + 0.3125 × speedNorm   (نسبت درونی قبلی: ۰٫۵۵ : ۰٫۲۵)
rankScore   = round( 100 × میانگین‌مساوی(performance, capability, limitFactor) )
```

- `stability` = میانگین نرخ موفقیت T0/T1 (۰..۱)
- `speedNorm` = نرمال‌شدهٔ معکوس میانهٔ latency نسبت به سریع‌ترین مدل همان اجرا
- `قدرت` = میانگین امتیاز پروب‌های سخت: در `--mode=deep` اندازه‌گیریِ همین اجرا و در
  `--mode=quick` از `rank/capability.json` (با تاریخ و نسخهٔ پروب). منبعش در
  `capabilitySource` ثبت می‌شود: `measured` | `prior` | `null`.
- اگر نه T2 بود نه رکورد قبلی (`capability` نامعلوم): از میانگین حذف می‌شود و دو ضریب
  دیگر (performance و limitFactor) هرکدام ۱/۲ وزن می‌گیرند:
  `100 × (performance + limitFactor) / 2` و `scoreComplete: false`
- `rankScoreBase` = همان میانگین با `limitFactor = 1` (امتیاز خام بدون جریمهٔ سقف)
- مرتب‌سازی: `rankScore` نزولی → `stability` نزولی → latency صعودی

**`limitFactor` — ضریب سقف رایگان (اجباری):** از `rank/providers.json` می‌آید:
`modelLimits["<model>"]` (سقف همان مدل) و اگر نبود `limitPerDay` (سقف منبع).
تعداد درخواست روزانهٔ واقعی، پله‌ای به ضریب تبدیل می‌شود و این ضریب هم‌وزن با دو ضریب
دیگر در میانگین امتیاز می‌آید:

| درخواست رایگان در روز | ضریب |
|---|---|
| ≥ ۲٬۰۰۰ | ۱٫۰۰ |
| ≥ ۵۰۰ | ۰٫۸۵ |
| ≥ ۱۰۰ | ۰٫۵۰ |
| ≥ ۲۰ | ۰٫۳۵ |
| < ۲۰ | ۰٫۲۰ |
| نامشخص (اعلام‌نشده) | ۰٫۸۵ — با فرض ۱٬۰۰۰ درخواست در روز؛ در جدول `~0.85` |

**«اعلام نشده» یعنی ناشناخته، نه بی‌نهایت.** بیشتر سرویس‌های دروازه‌ای سقف روزانه را
منتشر نمی‌کنند، پس نمی‌شود آن را نامحدود حساب کرد. برای همین وقتی نه `limitPerDay`
هست و نه `modelLimits`، عدد فرضی ۱٬۰۰۰ در روز (`ASSUMED_UNKNOWN_PER_DAY` در
`rank/lib/score.mjs`) به کار می‌رود. در جدول، ستون «محدودیت رایگان» همان
«اعلام نشده» را می‌نویسد و ستون «سقف» ضریب را با `~` نشان می‌دهد تا معلوم باشد
تخمین است. اول جست‌وجو کن؛ اگر عدد مستند پیدا شد، `limitPerDay` را بگذار تا `~` برداشته شود.

**استثنا (`limitUnlimited: true`):** اگر کاربر برای منبعی صریحاً بخواهد سقفش «نامشخص»
نمایش داده شود ولی نامحدود حساب شود (فعلاً `tokenrouter`)، ستون محدودیت همان
«نامشخص» می‌ماند، ولی ضریب ۱ اعمال می‌شود و `limitAssumed: false` است. این استثنا
فقط با تنظیم در `rank/providers.json` است و برای بقیهٔ منابع ناشناخته فرض ۱٬۰۰۰/روز
برقرار است.

مثال ثبت‌شده (۲۰۲۶-۱۲-۱۶): `pollinations/openai` با پایداری ۱۰۰٪ و قدرت ۹۸٪ امتیاز
۹۸٪ گرفت و رتبهٔ یک شد، ولی لایهٔ بی‌کلیدش روزی ۱۰۰ پاسخ برای هر IP می‌دهد؛
با ضریب سقف ۰٫۵۰ امتیازش به‌شدت افت کرد و «بهترین» نشد. **این اشتباه را تکرار نکن:**
کیفیت و سرعت بدون سقف کافی، «بهترین» نمی‌سازد. عدد خام در `models.json` زیر
`rankScoreBase` می‌ماند تا هر دو عدد قابل بازبینی باشد.

**ستون T1 در جدول:** درصد موفقیت در «توانایی پایه» = میانگین سه پروب سادهٔ `json`،
`reason` و `persian`. T0 تست زنده‌بودن/سرعت (`PONG`) است و T2 پروب‌های سخت.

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

### زمان‌بند دائمی ویندوز

`rank/schedule.cmd` پوستهٔ اجرای `rank/daily.sh` برای Task Scheduler است
(لاگ: `rank/logs/scheduler.log`). تسک ساخته شده و هر ۶ ساعت اجرا می‌شود:

```bash
MSYS2_ARG_CONV_EXCL='*' schtasks /Create /TN "FreeAgentsRank" /TR "C:\\...\\rank\\schedule.cmd" /SC HOURLY /MO 6 /F
MSYS2_ARG_CONV_EXCL='*' schtasks /Query /TN "FreeAgentsRank" /V /FO LIST
MSYS2_ARG_CONV_EXCL='*' schtasks /Delete /TN "FreeAgentsRank" /F
```

اگر پروکسی سیستم ناپایدار است، دستورهای شبکه را بدون پروکسی بزن:

```bash
env -u HTTP_PROXY -u HTTPS_PROXY -u ALL_PROXY -u http_proxy -u https_proxy \
    -u all_proxy -u NODE_USE_ENV_PROXY -u NO_PROXY -u no_proxy node rank/run.mjs --mode=quick --emit
```

`daily.sh` خودش همین پاک‌سازی را انجام می‌دهد.

### GitHub Actions، رادار و سایت

- workflow در `.github/workflows/rank.yml` است: هر ۶ ساعت `quick` و روزانه یک بار
  `deep` (کرون `47 2 * * *`)؛ اجرای دستی با `workflow_dispatch` (ورودی‌های `mode`،
  `skip_providers`، `t2_limit`). `omniroute` محلی در Actions skip می‌شود.
- هر اجرا: کشف منابع + اسکن کاتالوگ‌های عمومی `rank/radar-sources.json` (رادار) →
  T0/T1(/T2) → ثبت محدودیت واقعی از هدرهای پاسخ و 429ها → نسخهٔ جدید
  `rank/versions/vNNN/` (شامل `radar.json` و `rateLimit` در `models.json`) →
  کامیت `RESULT.md` و نسخه‌ها → ساخت سایت در `site/` (`node rank/build-site.mjs`) →
  انتشار GitHub Pages (`https://mortezaataiy.github.io/FreeAi/` و `/admin/`).
- کلیدها در Actions از Repository Secrets می‌آیند و در `rank/lib/env.mjs` روی
  `process.env` هم خوانده می‌شوند؛ `.env` محلی اولویت دارد. نام‌ها: همه مثل `keyEnv`
  به‌جز Token Harbor که در Actions `TOKENHARBOR_API_KEY` است.
- پنل ادمین (`site/admin/`) فقط وضعیت موجود/ناموجود کلیدها را از روی متغیرهای محیطی
  می‌سازد و هرگز مقدار کلید را در HTML/JSON/لاگ نمی‌نویسد. `build-site.mjs` خروجی را
  با مقادیر env اسکراب می‌کند.
- فال‌بک: خطای اجرای تست workflow را نمی‌شکند؛ سایت از آخرین نسخهٔ سالم با بنر هشدار
  ساخته می‌شود. کامیت نتایج retry دارد و خطای push مانع انتشار سایت نمی‌شود.
- دستور محلی ساخت سایت: `node rank/build-site.mjs --out=site` (با `--version=vNNN`
  برای نسخهٔ مشخص). خروجی‌های `site/` ignore شده‌اند و در GitHub Pages به‌صورت artifact
  منتشر می‌شوند. `rank/radar-sources.json` را برای افزودن کاتالوگ عمومی جدید ویرایش کن.

---

## ۸) منابع (آخرین وضعیت ثبت‌شده: ۲۰۲۶-۱۲-۱۳)

وضعیت هر منبع در `rank/providers.json` و `rank/agents.json` نگه‌داری می‌شود؛ جزئیات
کلیدها در `docs/providers.md`.

| منبع | نوع اتصال | وضعیت |
|---|---|---|
| Kilo | HTTP keyless (`https://api.kilo.ai/api/gateway`) | سالم؛ CLI در مسیر با فاصله می‌شکند، پس HTTP |
| Pollinations | HTTP keyless (`https://text.pollinations.ai/openai`) | سالم؛ کیفیت پایین ولی پاسخ می‌دهد |
| OmniRoute (محلی) | HTTP `http://127.0.0.1:20128/v1` + `OMNIROUTE_API_KEY` | سالم؛ دو upstream بی‌کلید (Kilo, Pollinations) وصل است |
| Token Harbor | HTTP `/chat/completions` | سالم و سریع‌ترین منبع HTTP (۳/۳ موفق) |
| TokenRouter | HTTP | سالم |
| OrcaRouter | HTTP | کلید معتبر، مدل‌های free → `429 free_rate_limited` |
| MiaRouter | HTTP | ناپایدار: بیشتر مدل‌ها ۴۰۰/۵۰۲/۵۰۳ یا hang |
| Xingchi API | غیرفعال | `codex exec` (headless) → `403 permission_error`؛ فقط کلاینت تعاملی |
| Mistral | HTTP | `/models` سالم، completion → `402` (اعتبار صفر) |
| Z.ai | HTTP | سالم؛ فقط مدل‌های flash رایگان (`glm-4.5-flash`، `glm-4.7-flash`، `glm-4.6v-flash`)؛ بقیه `429` کد 1113 |
| Google AI Studio | HTTP | سالم؛ `gemini-2.5-flash`، `gemini-2.5-flash-lite`، `gemini-3.5-flash-lite` (کلید در `.env`) |

جایگزین‌هایی که بدون لاگین تست شدند: OVHcloud (connect timeout از این شبکه)، AI Horde
(ناپایدار)، MiniMax/GLM/DeepSeek رسمی (بدون کلید endpoint رایگان ندارند).

OmniRoute 3.8.55 فعال است: حساب ادمین محلی ساخته شد، دو node سازگار با OpenAI
(Kilo و Pollinations) با اتصال بی‌کلید وصل شد و یک API key محلی در `.env`
(`OMNIROUTE_API_KEY`) ثبت شد. مدل‌های `kilo-auto/free` و `openai` روی آن `PONG`
برگرداندند. مدل‌های `oc/*` و `aug/*` و `ddgw/*` و `cfp/*` (Cloudflare Playground؛ `503` چون
Playwright می‌خواهد) در کاتالوگش مرده‌اند. دستور تست:
`node rank/run.mjs --provider=omniroute --mode=quick --emit`. جزئیات: `docs/providers.md`.

---

## ۹) تصمیم‌های قطعی

- ایجنت‌های غیر headless (TUI، ادیتور گرافیکی، افزونه) وارد `registry.json` نمی‌شوند؛
  فقط در `rank/agents.json` با `excluded: true` و دلیل نگه داشته می‌شوند.
- مدل tools-only با `specialized: true` جدا می‌ماند و در زنجیرهٔ اصلی نمی‌آید.
- `config.json` کاربر فقط خوانده می‌شود؛ سیستم هیچ فایل کانفیگ کاربر را بازنویسی نمی‌کند.
- اولویت همیشه سرعت و پایداری است، بعد قدرت مدل، و در آخر سقف استفادهٔ رایگان
  به‌عنوان ضریب جریمه. تغییر این اولویت بدون هماهنگی ممنوع.
- هیچ مدلی فقط به‌خاطر کیفیت بالا رتبهٔ یک نمی‌گیرد اگر سقف روزانه‌اش برای استفادهٔ
  روزانه کافی نباشد (`limitFactor` در بند ۵).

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
- **مدل خوبی رتبهٔ یک شد ولی عملاً نمی‌شود استفاده کرد:** سقف روزانه‌اش را در
  `rank/providers.json` ثبت نکردی. `limitPerDay`/`modelLimits` را پر کن و
  `node rank/run.mjs --emit-only --emit` بزن؛ امتیاز اصلاح می‌شود (تست شبکه لازم نیست).
- **همهٔ منابع «اعلام نشده» ضریب `~0.85` گرفتند:** این عمدی است (فرض ۱٬۰۰۰/روز).
  هر منبعی که عدد مستند دارد را پر کن تا ضریب واقعی‌اش جای فرض را بگیرد.

---

## ۱۲) تاریخچهٔ کوتاه

- نسخه‌های `v001`…`v005` در بازهٔ ۲۰۲۶-۱۲-۰۷ ساخته و بعد به آرشیو منتقل شدند؛ در ریپوی
  عمومی فقط کد و قالب‌ها می‌مانند و هر کسی نسخهٔ خودش را می‌سازد.
- بهترین نتایج آن بازه: `tokenharbor/mimo-v2.6-flash:free` (۶۰٪ امتیاز کل، ۸۳٪ امتیاز
  سخت، ~۴٫۱s) و `tokenharbor/deepseek-v4-flash` (پایدار، ~۲٫۳s).
- T2 در آن بازه به‌خاطر قطعی شبکه کامل نشد؛ به همین دلیل `scoreComplete: false` است.
