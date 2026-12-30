# منابع و کلیدها

این فایل می‌گوید هر منبع چیست، چه کلیدی می‌خواهد، از کجا بگیریم و امروز چه وضعی دارد.
وضعیت ماشینی هر منبع در `rank/providers.json` است؛ این فایل توضیح انسانی همان است.

## قانون کلید

- کلیدها فقط در `.env` (کنار همین ریپو) می‌مانند. `.env` و `config.json` (اگر خودت داشته باشی) در `.gitignore` هستند.
- کلید را در چت، در کامیت، در لاگ یا در خروجی نسخه‌دار نگذار. در خروجی‌ها فقط **نام**
  متغیر (`tokenEnv`) می‌آید.
- کلیدت را با ما به اشتراک نگذار — فقط فایل را پر کن و بگو «کلیدها را گذاشتم».

```bash
cp .env.example .env
# مقدارها را داخل .env بگذار
node rank/run.mjs --discover   # تأیید می‌کند کلیدها دیده می‌شوند (بدون چاپ مقدارشان)
```

### کلیدها در GitHub Actions و پنل ادمین

در GitHub Actions فایل `.env` وجود ندارد؛ کلیدها از **Repository Secrets** خوانده
می‌شوند و workflow آن‌ها را به متغیرهای محیطی نگاشت می‌کند:

- مسیر: `Settings → Secrets and variables → Actions → New repository secret`
- نام secret دقیقاً همان `keyEnv` جدول منابع است، **به‌جز** Token Harbor که در `.env`
  با حرف کوچک `tokenharbor_API_KEY` است ولی در Actions باید با حروف بزرگ
  `TOKENHARBOR_API_KEY` ثبت شود (workflow هر دو را ست می‌کند).
- نام کلیدهای منابع غیرفعال (اختیاری) هم در workflow نگاشت شده‌اند تا اگر بعداً آن‌ها را
  اضافه کردی، پنل ادمین فوراً تیک بخورد.
- صفحهٔ ادمین `https://mortezaataiy.github.io/FreeAi/admin/` لیست می‌کند کدام کلیدها
  موجودند (✅) و کدام‌ها نیستند (❌) و آموزش اضافه‌کردنشان را کنار هر ردیف می‌گذارد.
  این صفحه فقط نام متغیر و وضعیت موجود/ناموجود را نشان می‌دهد؛ مقدار کلیدها هرگز
  خوانده یا منتشر نمی‌شود.
- منابع محلی مانند `omniroute` (`127.0.0.1`) در اجرای ابری skip می‌شوند؛ در پنل ادمین
  با برچسب «محلی» مشخص می‌شوند.

---

## سقف رایگان در امتیاز (مهم)

سقف روزانه بخشی از امتیاز است، نه یک ستون تزئینی در جدول. هر منبعی که سقفش را
می‌دانی باید عددش را در `rank/providers.json` داشته باشد:

- `limitPerDay`: تعداد درخواست رایگان در روز برای همهٔ مدل‌های آن منبع.
- `modelLimits`: سقف جدا برای مدل‌های خاص همان منبع (اولویت دارد).

`rank/lib/score.mjs` این عدد را پله‌ای به `limitFactor` تبدیل می‌کند (≥۲٬۰۰۰ → ۱،
≥۵۰۰ → ۰٫۸۵، ≥۱۰۰ → ۰٫۵، ≥۲۰ → ۰٫۳۵، کمتر از ۲۰ → ۰٫۲) و این ضریب به‌عنوان یکی از
سه ضریب هم‌وزن در میانگین امتیاز می‌آید. جدول کامل و دلیلش در `AGENTS.md` بند ۵ است.

**وقتی عدد روزانه اعلام نشده:** «اعلام نشده» جریمه ندارد؛ ممکن است به معنی نامحدود
باشد. سیستم ضریب ۱ می‌دهد و در جدول ستون «محدودیت رایگان» همان «اعلام نشده» می‌ماند و
ستون «سقف» با `~` (مثل `~1`) نشان می‌دهد عدد مستند نیست.
اگر بعداً عدد مستند پیدا شد، `limitPerDay` را بگذار تا علامت `~` خودش برداشته شود و
ضریب واقعی پله‌ای اعمال شود.

**استثنای `limitUnlimited`:** برای `tokenrouter` به‌درخواست کاربر `limitUnlimited: true`
گذاشته شده است: ستون محدودیت «نامشخص» می‌ماند ولی در امتیاز ضریب ۱ (نامحدود) اعمال
می‌شود و `~` ندارد. این فقط برای همین منبع است، نه یک قاعدهٔ کلی.

**ستون T1 در جدول:** T1 یعنی «توانایی پایه»؛ میانگین نرخ موفقیت سه پروب سادهٔ `json`،
استدلال و فارسی. T0 تست زنده‌بودن (`PONG`) و سرعت است و T2 پروب‌های سخت.

**کانتکست:** موقع کشف، سقف کانتکست از Metadata پاسخ `/models` استخراج می‌شود
(`context_window`، `context_length`، `max_context_length`، `max_model_len`،
`max_input_tokens` و اگر نبود از متن `description`/`name`) و در `contextDeclared` هر مدل
ذخیره می‌شود. در حالت deep برای هر مدل سالم یک تست عملی هم اجرا می‌شود: یک کلید پنهان
نزدیک انتهای متن بلند قرار می‌گیرد و مدل باید آن را برگرداند؛ ابتدا تا `min(0.85×اعلامی، 131072)`
توکن و اگر خطای طول/محدودیت داد پله‌های کوچک‌تر (۶۵k، ۳۲k، ۱۶k، ۸k، ۴k، ۲k) امتحان
می‌شوند. نتیجه در `context` ذخیره و در سایت/گزارش به‌صورت «اعلامی → تأیید X» نمایش داده
می‌شود. `--context-max=...` سقف عملی تست را عوض می‌کند.

### آنچه در وب پیدا شد (۲۰۲۶-۱۲-۱۶)

| منبع | سقف روزانه پیدا شد؟ | مدرک |
|---|---|---|
| Token Harbor | فقط ساعتی | `tokenharbor.ai/docs/api/rate-limits`: حساب رایگان ۶۰ درخواست/دقیقه، ۱٬۸۰۰/ساعت؛ ۱۰۰/دقیقه و ۳٬۰۰۰/ساعت برای هر IP؛ سهمیهٔ مدل‌های `:free` در پنجرهٔ ۷ روزه است و عددش منتشر نشده |
| OrcaRouter | نه | صفحهٔ قیمتش فقط می‌گوید پلن رایگان «Hacker» مارک‌آپ صفر دارد؛ رایگان به معنی توکن پرداختی، نه سهمیهٔ روزانه |
| TokenRouter | نه | مستنداتش عدد نرخ نمی‌دهد |
| MiaRouter | نه | سایت فقط توضیح دروازه است |
| Z.ai | نه | مستندات فقط کلید و مدل را می‌گوید؛ سقف free flash منتشر نشده |
| Google AI Studio | بله (برای سه مدل) | Flash ≈۲۰/روز، Flash-Lite ≈۵۰۰/روز، Gemma 4 ≈۱۴٬۴۰۰/روز — همان اعداد `modelLimits` |

چرا: در اجرای ۲۰۲۶-۱۲-۱۶ مدل `pollinations/openai` با کیفیت ۹۸٪ رتبهٔ یک شد، در حالی که
لایهٔ بی‌کلید Pollinations روزی ۱۰۰ پاسخ برای هر IP می‌دهد. چنین مدلی نمی‌تواند انتخاب
اصلی برای کار روزانه باشد. بعد از اعمال ضریب ۰٫۵، امتیازش ۴۹٪ شد و رتبهٔ یک به منبعی
رسید که سقف کافی دارد.

---

## منابع فعال

| منبع | اتصال | کلید | وضعیت امروز |
|---|---|---|---|
| `kilo` | HTTP (keyless) | ندارد | سالم؛ فقط مدل‌های `:free` که واقعاً جواب می‌دهند |
| `tokenharbor` | HTTP | `tokenharbor_API_KEY` | سالم و سریع‌ترین |
| `tokenrouter` | HTTP | `TOKENROUTER_API_KEY` | سالم |
| `orcarouter` | HTTP | `ORCAROUTER_API_KEY` | کلید سالم؛ مدل‌های free → `429` |
| `miarouter` | HTTP | `MIAROUTER_API_KEY` | ناپایدار (۴۰۰/۵۰۲/۵۰۳/hang) |
| `pollinations` | HTTP (keyless) | ندارد | سالم؛ `openai` و `openai-fast` پاسخ می‌دهند (کیفیت پایین) |
| `mistral` | HTTP | `MISTRAL_API_KEY` | `/models` سالم، completion → `402` (اعتبار صفر) |
| `zai` | HTTP | `ZAI_API_KEY` | سالم؛ فقط مدل‌های flash رایگان جواب می‌دهند؛ بقیه `429` (کد 1113) |
| `gemini` | HTTP | `GEMINI_API_KEY` | سالم؛ `gemini-2.5-flash` و `gemini-3.5-flash-lite` پاسخ می‌دهند؛ `gemini-2.5-flash-lite` حذف شد |

### kilo — Kilo Gateway (keyless HTTP)
بدون حساب و کلید روی HTTP کار می‌کند، پس نیازی به CLI نیست:

```bash
curl -4 https://api.kilo.ai/api/gateway/chat/completions \
  -H "Content-Type: application/json" \
  -d '{"model":"kilo-auto/free","messages":[{"role":"user","content":"Reply with exactly PONG"}]}'
```

نکته: CLI رسمی (`kilo`) در ویندوز اگر Node زیر مسیری با فاصله نصب باشد می‌شکند؛
به همین دلیل `transport` روی `http` است و `keyless: true` دارد.
سهمیه حدود ۲۰۰ درخواست در ساعت برای هر IP؛ به همین دلیل `maxModels: 4` و
`t0Attempts: 1` برایش تنظیم شده.

### pollinations — Pollinations (keyless)
سایت: https://pollinations.ai — API رایگان کلاسیک: `POST https://text.pollinations.ai/openai`
(مدل‌های `openai` و `openai-fast`). بدون کلید و حساب کار می‌کند.
محدودیت لایهٔ بی‌کلید (برای هر IP): یک درخواست در هر ۴۵ ثانیه و حداکثر ۱۰۰ پاسخ در روز که
ساعت ۰۰:۰۰ UTC صفر می‌شود؛ بعد از آن پاسخ `402 Payment Required` می‌آید. با حساب رایگان در
`enter.pollinations.ai` سقف ۲۰ درخواست در دقیقه و ۲٬۰۰۰ درخواست در ۲۴ ساعت است.
به همین دلیل در `rank/providers.json` مقدار `limitPerDay: 100` دارد و امتیازش ۰٫۵ برابر
می‌شود؛ بهترین کیفیت با کمترین سقف، «بهترین انتخاب» نیست.
لایهٔ HTTP با گزینهٔ `chatPath` این مسیر را صدا می‌زند. کیفیت پایین است ولی برای
«چی در دسترس است» یک منبع واقعی است.

### xingchiapi — (غیرفعال شد)
کلید و `/models` سالم است، ولی `POST /v1/responses` با احراز هویت معتبر `403
permission_error` می‌دهد: «无头批处理 (codex exec / Batch / SDK) پشتیبانی نمی‌شود».
یعنی فقط از کلاینت تعاملی کار می‌کند و برای بنچمارک خودکار قابل استفاده نیست؛
به `disabled[]` منتقل شد.

### tokenharbor — Token Harbor
سریع‌ترین منبع HTTP در تست‌های ما (۳/۳ موفق، ~۲٫۴s). مدل‌های `…:free` را کشف می‌کند.
سقف رسمی (از docs خودشان): ۶۰ درخواست/دقیقه و ۱٬۸۰۰/ساعت برای حساب رایگان؛ سهمیهٔ
مدل‌های `:free` در یک پنجرهٔ ۷ روزه حساب می‌شود و مقدارش اعلام نشده. پس سقف روزانه را
نمی‌شود نوشت و ضریب `~1` (بدون جریمه) می‌گیرد.

### tokenrouter — Token Router
شناسه‌های رایگان مثال: `deepseek/deepseek-v4.1-flash-1017-free`،
`nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`.
کلید: `https://tokenrouter.com/console/token` → `TOKENROUTER_API_KEY`.
سقف روزانه‌اش اعلام نشده؛ در `rank/providers.json` به‌درخواست کاربر `quota: "نامشخص"`
و `limitUnlimited: true` ثبت شده یعنی در جدول «نامشخص» می‌آید ولی امتیازش ضریب ۱
می‌گیرد. ⚠️ در شرایط استفاده، ایران جزو کشورهای مجاز نیست؛ با احتیاط.
مدل `-free` گاهی زیر بار درخواست‌های پشت‌سرهم `429 Too many requests` می‌دهد ولی کمی
بعد دوباره جواب می‌دهد؛ برای همین `retry429Ms: 5000` دارد (یک تلاش مجدد با تأخیر).

### orcarouter — OrcaRouter
کلید: `https://orcarouter.ai` → `ORCAROUTER_API_KEY`، Base: `https://api.orcarouter.ai/v1`.
کاتالوگ باز است (۲۱۴ مدل، ۶ مدل free)، ولی این مدل‌های free در T0 پاسخ
`429 free_rate_limited` می‌دهند. مسدود ثبت می‌شوند، نه «امتیاز صفر».

### miarouter — MiaRouter
کلید: `MIAROUTER_API_KEY`. در عمل فقط بعضی مدل‌ها گاهی ۲۰۰ می‌دهند و بقیه
۴۰۰/۵۰۲/۵۰۳ یا بی‌پاسخ‌اند. برای همین `stability` پایین می‌گیرد — که خودش یک نتیجهٔ
معتبر است.

### xingchiapi — Xingchi API
سه چیز را با هم ثابت کردیم:

1. `/models` سالم است (فقط `gpt-6.1-sol`)؛
2. `/v1/chat/completions` → `400` (این سرویس فقط Responses API دارد)؛
3. `/v1/responses` با کلاینت ساده → `403 client_not_allowed` («本站仅支持编程客户端使用»).

یعنی **client-gated** است: فقط از داخل Codex / Claude Code / OpenCode / Cursor / Kilo /
Cline کار می‌کند. در `providers.json` با `transport: "codex-cli"` تعریف شده چون Codex CLI
در لیست whitelist است. اگر `codex` نصب نباشد، مسدود ثبت می‌شود.

### zai — Z.ai (GLM)
کلید: `https://z.ai/manage-apikey` → `ZAI_API_KEY`، Base: `https://api.z.ai/api/paas/v4`.
مدل‌های رایگان (تست‌شده ۲۰۲۶-۱۲-۱۶): `glm-4.5-flash` سالم؛ `glm-4.7-flash` و
`glm-4.6v-flash` گاهی `429` کد `1305` (بار سرور) می‌دهند. مدل‌های `glm-4.7`، `glm-5.3-flash`
و بقیه `429` کد `1113` (نیاز به شارژ) می‌دهند و در `seedModels` نیستند.

### gemini — Google AI Studio
کلید: `https://aistudio.google.com/apikey` → `GEMINI_API_KEY`، Base سازگار با OpenAI:
`https://generativelanguage.googleapis.com/v1beta/openai`.
مدل‌های رایگان (تست‌شده ۲۰۲۶-۱۲-۱۶): `gemini-2.5-flash` و `gemini-3.5-flash-lite`
پاسخ `PONG` دادند؛ `gemma-4-31b-it` آن لحظه `503` (بار سرور) داد.
`gemini-2.5-flash-lite` به‌خاطر اتمام سریع سهمیه در تست ساده (۲۰۲۶-۱۲-۲۰) از
`seedModels` و `modelLimits` حذف شد.
سهمیه: `gemini-2.5-flash` حدود ۲۰ درخواست/روز، `gemini-3.5-flash-lite` (کلاس Flash-Lite) حدود ۵۰۰ درخواست/روز و `gemma-4-31b-it` حدود ۱۴٬۴۰۰ درخواست/روز.
این عددها در `modelLimits` همان منبع ثبت شده‌اند؛ برای بقیه سقفی به‌صورت درخواست/روز
اعلام نشده و `~1` می‌گیرند (ساعت/دقیقه، توکن/روز یا Neuron/روز قابل تبدیل به سقف
درخواست روزانه نیستند).

### mistral — Mistral AI
کلید: `https://console.mistral.ai` → `MISTRAL_API_KEY`. پلن Experiment رایگان است،
ولی اگر حساب اعتبار نداشته باشد completion `402` می‌دهد (مستقیم از ایران کار می‌کند).

---

## منابع تازهٔ اضافه‌شده (۲۰۲۶-۱۲-۱۹)

این منابع در `providers[]` هستند؛ **بدون کلید** فقط `grexlabs` تست می‌شود و بقیه تا وقتی
کلیدشان در `.env` یا GitHub Secrets نباشد «مسدود / کلید تنظیم نشده» ثبت می‌شوند. به‌محض
اضافه‌شدن کلید (با همان نام ستون «کلید در .env»)، اجرای بعدی خودکار آن‌ها را کشف و تست
می‌کند. لینک دریافت کلید و لینک GitHub Secrets در پنل ادمین
(`admin/`) هم کنار هر ردیف آمده است.

| منبع (`id`) | کلید در `.env` | دریافت کلید | سقف/وضعیت |
|---|---|---|---|
| GrexLabs (`grexlabs`) | ندارد — keyless | https://www.grexlabs.in | ۲۱ شناسهٔ `:free` + `auto:free` بدون کلید/ثبت‌نام؛ ادعای «unlimited fair use» (سقف عددی اعلام نشده)؛ مدل‌ها: DeepSeek V4/R2، Kimi K4، GLM‑5.3، Nemotron 3 Ultra 550B، Gemma 4 31B |
| FreeInference (`freeinference`) | `FREEINFERENCE_API_KEY` | https://freeinference.org/signup | بدون کارت؛ سهمیهٔ روزانه تطبیقی/نامعلوم (ریست ۰۰:۰۰ UTC)؛ نیاز به تأیید حساب (صف انتظار)؛ GLM‑5.3‑Flash، DeepSeek V4 Flash، Qwen3.6‑35B |
| AIHubMix (`aihubmix`) | `AIHUBMIX_API_KEY` | https://console.aihubmix.com/workspaces/default/keys | بدون کارت؛ ۵ RPM؛ ۱۰۰ درخواست + ۱M توکن/روز به‌ازای هر مدل (برخی ۵۰۰ درخواست/روز)؛ مسیرهای `-free` |
| Requesty (`requesty`) | `REQUESTY_API_KEY` | https://app.requesty.ai/api-keys | بدون کارت؛ ۲۰۰ درخواست/روز؛ فقط ۴ مدل رایگان (Gemma 4 31B، Nemotron 3 Ultra/Nano Omni/Lightning) |
| AetherComputee (`aethercomputee`) | `AETHERCOMPUTEE_API_KEY` | https://aethercomputee.com/signup | بدون کارت (Google + claim دستی)؛ سقف اعلامی ۵۰M توکن/ماه و ۵M/روز، ۳۰ RPM؛ سرویس تازه و سقف‌های اعلامی ناسازگار |
| Regolo AI (`regolo`) | `REGOLO_API_KEY` | https://dashboard.regolo.ai | ۳۰ روز تریال؛ ۱M توکن/روز؛ بدون کارت؛ Zero Data Retention اروپا |
| Kado (`kado`) | `KADO_API_KEY` | https://kado.so/sign-up | بدون کارت؛ ۱٬۰۰۰ درخواست یا ۲M توکن مؤثر/روز برای هر end-user؛ برای اپ مصرف‌کننده (نه agent کدنویسی)؛ `safety_identifier` در درخواست‌ها فرستاده می‌شود |
| Cloudflare Workers AI (`cloudflare`) | `CLOUDFLARE_WORKERS_AI_API_KEY` + `CLOUDFLARE_ACCOUNT_ID` | https://dash.cloudflare.com/profile/api-tokens | بدون کارت؛ ۱۰٬۰۰۰ Neuron/روز؛ ۳۰۰ درخواست/دقیقه؛ Account ID از https://dash.cloudflare.com/ |
| LLMTR (`llmtr`) | `LLMTR_API_KEY` | https://llmtr.com/dashboard/api-keys | بدون کارت؛ مدل‌های رایگان با موجودی صفر؛ سقف روزانه نامعلوم؛ ۲۴ ساعت اول سخت‌گیرانه‌تر |
| LLM.kiwi (`llmkiwi`) | `LLM_KIWI_API_KEY` | https://llm.kiwi/register | بدون کارت؛ ۳ کلید؛ سقف نامعلوم؛ فقط مسیر `auto` (مدل پشت آن متغیر) |
| Inferbase (`inferbase`) | `INFERBASE_API_KEY` | https://inferbase.ai/register | بدون کارت؛ تریال ۱۰ روزه: ۵۰ درخواست/روز، ۰٫۵ دلار/روز، ۱۰ RPM؛ سقف ورودی ۸K/خروجی ۱K |
| BF16 (`bf16`) | `BF16_API_KEY` | https://bf16.ai/auth/register | بدون کارت؛ ۰٫۲۰ دلار اعتبار اولیه؛ ۱۸۰ RPM/۳ هم‌زمان (دیتاست)؛ مدل‌های uncensored |
| UncensoredLabs (`uncensoredlabs`) | `UNCENSOREDLABS_API_KEY` | https://uncensoredlabs.dev/dashboard/keys | فقط `qwen4-35b-a3b-abliterated:free` رایگان (۱۰ RPM، ۲ هم‌زمان، ۲۵۶K context، محدود به زمان)؛ بقیه پرداختی |

اضافه نشدند: Liquid Inference/Architect (ارائه در ایران ممنوع)، ModelScope (فقط چین +
احراز هویت واقعی Alibaba)، Runcrate (سایت به قیمت پرداختی ریدایرکت می‌کرد)، Inola (403
منطقه)، Vercel/Aion/Experiential/Sail/Cerebras (نیاز به کارت یا تریال محدود)، و
سرویس‌های دقیق‌تر/کم‌سقف مثل MegaNova و BazaarLink.

---

## منابع غیرفعال (در `disabled[]`)

این‌ها در `rank/providers.json` زیر `disabled` هستند و اجرا نمی‌شوند؛ دلیل هرکدام ثبت شده.
برای فعال کردن، کلید را در `.env` بگذار و آبجکت را از `disabled` به `providers` منتقل کن.

| منبع | دلیل غیرفعال بودن | کلید لازم | لینک |
|---|---|---|---|
| NVIDIA Build | `empty key` | `NVIDIA_API_KEY` | https://build.nvidia.com |
| OpenRouter | `empty key` | `OPENROUTER_API_KEY` | https://openrouter.ai/keys |
| Groq | `empty key` | `GROQ_API_KEY` | https://console.groq.com/keys |
| Google AI Studio | `empty key` | `GEMINI_API_KEY` | https://aistudio.google.com/apikey |
| Packet.ai | `empty key` (رایگان تا ۲۰۲۶-۱۲-۱۶) | `PACKET_API_KEY` | https://dash.packet.ai/signup |
| Z.ai (GLM) | `empty key` | `ZAI_API_KEY` | https://z.ai/manage-apikey |
| Alibaba Model Studio | `empty key` | `DASHSCOPE_API_KEY` | https://modelstudio.console.alibabacloud.com |
| OVHcloud AI | `anonymous 403` | `OVH_API_KEY` | https://endpoints.ai.cloud.ovh.net |
| LLM7.io | `anonymous key revoked` | `LLM7_API_KEY` | https://llm7.io |
| OpenCode Zen | `client-only free models` | `OPENCODE_API_KEY` | فقط داخل خود OpenCode |
| Xingchi API | `blocks headless codex exec` (403) | `XINGCHI_API_KEY` | https://api.xingchiapi.com |

### منابعی که بدون لاگین تست شدند و کار نکردند (۲۰۲۶-۱۲-۱۳)

| منبع | نتیجهٔ واقعی |
|---|---|
| OVHcloud AI Endpoints (بی‌کلید) | `connect timeout` — از این شبکه در دسترس نیست |
| AI Horde (`oai.aihorde.net`) | `/models` یک‌بار ۲۰۰ داد، سپس `connect timeout`؛ chat هم بی‌پاسخ |
| MiniMax / GLM / DeepSeek رسمی | بدون حساب و کلید هیچ endpoint عمومی بی‌کلیدی ندارند (`402`/`403`) |

### OmniRoute (روتر محلی) — فعال شد

نسخهٔ ۳.۸.۵۵ (پکیج npm) روی `http://127.0.0.1:20128/v1` اجرا می‌شود. دادهٔ قدیمی به
`~/.omniroute-backup-20261213` منتقل شد.

**قدم‌هایی که انجام شد (۲۰۲۶-۱۲-۱۳):**

1. **حساب ادمین محلی** با `node bin/reset-password.mjs --password-stdin` ساخته شد
   (پسورد فقط روی همین دستگاه است و در چت یک‌بار گفته شد؛ از پنل عوضش کن).
   حساب ادمین فقط برای پنل و `/api/*` است، نه برای سرویس‌دهنده‌ها.
2. دو **node سازگار با OpenAI** ساخته شد:
   - `openai-compatible-chat-kilo` → `https://api.kilo.ai/api/gateway`
   - `openai-compatible-chat-pollen` → `https://text.pollinations.ai` + `chatPath: /openai`
3. برای هر node یک **اتصال بی‌کلید** (`allowNoCredential: true`) ساخته و فعال شد،
   و مدل‌ها با `POST /api/provider-models` اضافه شدند.
4. یک **API key محلی** با `POST /api/keys` ساخته شد و در `.env` به نام
   `OMNIROUTE_API_KEY` ذخیره شد (مقدارش فقط در `.env` است).

**نتیجهٔ تست واقعی:** `PONG` از هر دو مدل برگشت:

| مدل در OmniRoute | upstream | نتیجه |
|---|---|---|
| `kilo-auto/free` | Kilo (بی‌کلید) | سالم |
| `openai` | Pollinations (بی‌کلید) | سالم |
| `openai-fast` | Pollinations | `402` — سهمیهٔ ۱ پاسخ در ۴۵ ثانیه |

**مدل‌های مردهٔ کاتالوگ را استفاده نکن:** `oc/*` (مهاجرت ۲۰۷ منبع بی‌کلید opencode
free را حذف کرد؛ `400 Model is unavailable`)، `aug/*` (۲۰۰ خالی)، `ddgw/*` و
`pepper/*` (timeout ۴۵ ثانیه)، `auto/*` (`499 all targets exhausted`)،
`cfp/*` (`503` — Cloudflare Playground است و Playwright + Chromium می‌خواهد، نه API؛
تست‌شده در ۲۰۲۶-۱۲-۱۴ روی `glm-5.2` و `deepseek-v4-flash-0731` و `llama-3.3-70b` و
`gpt-oss-120b`).

**به‌روزرسانی ۲۰۲۶-۱۲-۲۶ (گیت‌وی روزانه):**

- روشن‌کردن سرور: `PORT=20128 OMNIROUTE_SERVER_HOST=127.0.0.1 node <omniroute>/bin/omniroute.mjs serve --no-open --daemon`
  (اگر `PORT` در محیط ست باشد، OmniRoute همان را می‌گیرد و ممکن است به جای ۲۰۱۲۸ روی پورت دیگری بیفتد).
  نسخهٔ ۳.۸.۵۵ در `~/AppData/Local/Author Software/nvm/installs/v24.21.0/node_modules/omniroute` است.
- رمز ادمین محلی در ۲۰۲۶-۱۲-۲۶ با `bin/reset-password.mjs --password-stdin` عوض شد (مقدار در چت یک‌بار گفته شد؛ در مستندات نوشته نمی‌شود).
- اتصال‌های ساخته‌شده با کلید (همه با `POST /api/providers`، بعد `PATCH isActive=true` و `POST /sync-models`):
  `gemini`، `tokenrouter`، `orcarouter`، `tokenharbor`، `zai` (همه built-in خود OmniRoute) به‌علاوهٔ nodeهای بی‌کلید `kilo` و `pollen`.
  همه با `POST /api/providers/<id>/test` تأیید شدند (`valid: true`).
- مدل‌های اضافه‌شده با `POST /api/provider-models`: سه مدل `nvidia/nemotron-3.5-*:free` روی node کیلو و `glm-4.5-flash`/`glm-4.6v-flash` روی `zai`.
- کمبوی اصلی: `free-daily` با استراتژی `priority` و ترتیب:
  `gemini/gemini-3.5-flash-lite` → `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` → `kilo/nvidia/nemotron-3.5-super-vl:free` → `orcarouter/z-ai/glm-5.3-flash-free` → `pollen/openai-fast`.
- کمبوی دوم: `strong` (همان `priority`، فقط مدل‌های در سطح یا قوی‌تر از DeepSeek V4 Flash؛ id `8f342fdb-01cd-40a5-b4cc-46ede22b60a1`) با ترتیب:
  `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free` → `tokenharbor/deepseek-v4.1-flash:free-high` → `orcarouter/z-ai/glm-5.3-flash-free` → `gemini/gemini-3.5-flash-lite` → `tokenharbor/deepseek-v4-flash:free` → `gemini/gemini-2.5-flash`.
  تست زنده (۲۰۲۶-۱۲-۲۶): `200`، پاسخ `PONG`، ۲٫۶ ثانیه، مسیر‌دهی به `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`.
  `gemini/gemini-3.6-flash` و `gemini/gemini-3.7-flash` این لحظه ناپایدار بودند (بار اول ۲۰۰ در ۲۶ ثانیه، بعد timeout/503) و در کمبو نیستند؛ `tokenrouter` برای مدل‌های پرداختی `403 Insufficient balance` می‌دهد.
- **اصلاح کندی (۲۰۲۶-۱۲-۲۶):** پیش‌فرض OmniRoute برای هر هدف کمبو `comboCooldownWait` را روشن دارد و اگر هدف اول ۴۲۹ بدهد تا ۹۰ ثانیه برای سردشدن صبر می‌کند؛
  در `strong` مدل اول (tokenrouter) زیاد ۴۲۹ می‌داد و یک درخواست تا ۸۰–۹۰ ثانیه طول کشید.
  برای هر دو کمبو با `PATCH /api/combos/<id>` تنظیم شد: `config: {"comboCooldownWaitEnabled": false, "failoverBeforeRetry": true, "maxRetries": 0, "retryDelayMs": 0, "fallbackDelayMs": 0, "targetTimeoutMs": 45000, "comboTimeoutMs": 120000}`.
  ترتیب `strong` هم عوض شد تا `tokenharbor/deepseek-v4.1-flash:free-high` اول باشد و بعد `tokenrouter/deepseek/deepseek-v4.1-flash-1214-free`.
  نتیجهٔ تست ۳ تایی پس از تغییر: `free-daily` ۱٫۲ / ۶٫۵ / ۰٫۸ ثانیه (همه `gemini-3.5-flash-lite`)؛ `strong` ۳۲٫۶ / ۱۸٫۲ / ۱٫۸ ثانیه (همه `tokenharbor deepseek-v4.1-flash:free`).
  یعنی کندی باقی‌مانده از خود مدل/ارائه‌دهنده است (بار اول DeepSeek با استدلال و صف tokenharbor)، نه از گیت‌وی؛ `free-daily` برای کار سریع روزانه و `strong` برای کار سخت است.
  `orcarouter/z-ai/glm-5.3-flash-free` هم اندازه‌گیری شد: ۱۹ ثانیه؛ در `strong` پلهٔ سوم است.
- مصرف‌کننده‌ها به `http://127.0.0.1:20128/v1` وصل می‌شوند و `model` را `free-daily` می‌گذارند؛ کلید همان `OMNIROUTE_API_KEY` است.
  هدرهای پاسخ (`x-omniroute-provider`، `x-omniroute-model`، `x-omniroute-latency-ms`، `x-omniroute-decision`) می‌گویند کدام مدل جواب داده.
- مانیتورینگ: داشبورد `http://127.0.0.1:20128`، و `/api/usage/call-logs` و `/api/usage/history` (با کوکی ادمین) هر درخواست را با provider، مدل، کد وضعیت، تأخیر و توکن‌ها ثبت می‌کنند.
- برای انتقال به سرور: `STORAGE_ENCRYPTION_KEY` و `JWT_SECRET` را از `~/.omniroute/.env` (یا `server.env`) جدا نگه دار، `REQUIRE_API_KEY=true` بگذار و فقط از HTTPS پشت ریورس‌پروکسی سرو کن؛ کلیدهای upstream داخل `storage.sqlite` رمزنگاری‌شده‌اند.

**قاعده:** هر مدل تازه‌ای در OmniRoute می‌خواهی، اول node و اتصالش را در پنل بساز، بعد
با `node rank/run.mjs --provider=omniroute --mode=quick --emit` تست کن. در پروژه،
منبع `omniroute` با `discover: seed` و یک مدل (`kilo-auto/free`) ثبت شده است.

اگر کلید یک سرویس‌دهنده را داشتی، OmniRoute هم می‌تواند همان را سرو کند؛ ولی برای
کار بی‌لاگین، فقط همین دو مسیر بالا جواب می‌دهد.

اگر فقط یکی را می‌خواهی بسازی: **NVIDIA Build**. تنها جایی است که
`deepseek-v4.1-flash` و `kimi-k3.1-pro` و `glm-5.3` را با هم و بدون کارت بانکی می‌دهد
(فقط توسعه/تست، نه پروداکشن). Base: `https://integrate.api.nvidia.com/v1`.

---

## افزودن منبع جدید

یک آبجکت به آرایهٔ `providers` در `rank/providers.json` اضافه کن (یا از `disabled` منتقل کن):

```jsonc
{
  "id": "myprovider",                  // یکتا
  "label": "My Provider",
  "transport": "http",                 // http | responses | kilo-cli | codex-cli
  "baseUrl": "https://api.example.com/v1",
  "keyEnv": "MYPROVIDER_API_KEY",      // نام متغیر در .env — نه مقدارش
  "discover": "http",                  // /models را می‌خواند
  "freeFilter": "auto",                // فقط مدل‌های free را نگه می‌دارد
  "maxModels": 8,
  "t0Attempts": 3,
  "timeoutMs": 20000
}
```

`seedModels` را هم می‌توانی بدهی: اگر `/models` لیست کامل نداد، این‌ها هم تست می‌شوند.
نتیجه را با `node rank/run.mjs --mode=quick --provider=myprovider --emit` ببین.
