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

---

## منابع فعال

| منبع | اتصال | کلید | وضعیت امروز |
|---|---|---|---|
| `kilo` | `kilo-cli` | ندارد (keyless) | سالم؛ ۲۰–۴۵ ثانیه برای هر فراخوانی |
| `tokenharbor` | HTTP | `tokenharbor_API_KEY` | سالم و سریع‌ترین |
| `tokenrouter` | HTTP | `TOKENROUTER_API_KEY` | سالم |
| `orcarouter` | HTTP | `ORCAROUTER_API_KEY` | کلید سالم؛ مدل‌های free → `429` |
| `miarouter` | HTTP | `MIAROUTER_API_KEY` | ناپایدار (۴۰۰/۵۰۲/۵۰۳/hang) |
| `xingchiapi` | `codex-cli` | `XINGCHI_API_KEY` | فقط Responses API و فقط برای کلاینت‌های whitelist |
| `mistral` | HTTP | `MISTRAL_API_KEY` | `/models` سالم، completion → `402` (اعتبار صفر) |

### kilo — Kilo Gateway
بدون حساب و کلید کار می‌کند، ولی فقط از طریق CLI خودش:

```bash
npm i -g @kilocode/cli
kilo run --format json -m kilo/kilo-auto/free "Reply with exactly one word: PONG"
```

اگر `kilo` روی PATH نبود، در `.env` بنویس `KILO_CLI_PATH=/مسیر/کامل/kilo`.
سهمیه حدود ۲۰۰ درخواست در ساعت برای هر IP؛ به همین دلیل `maxModels: 4` و
`t0Attempts: 1` برایش تنظیم شده.

### tokenharbor — Token Harbor
سریع‌ترین منبع HTTP در تست‌های ما (۳/۳ موفق، ~۲٫۴s). مدل‌های `…:free` را کشف می‌کند.

### tokenrouter — Token Router
شناسه‌های رایگان مثال: `deepseek/deepseek-v4.1-flash-1017-free`،
`nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free`.
کلید: `https://tokenrouter.com/console/token` → `TOKENROUTER_API_KEY`.
⚠️ در شرایط استفاده، ایران جزو کشورهای مجاز نیست؛ با احتیاط.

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

### mistral — Mistral AI
کلید: `https://console.mistral.ai` → `MISTRAL_API_KEY`. پلن Experiment رایگان است،
ولی اگر حساب اعتبار نداشته باشد completion `402` می‌دهد (مستقیم از ایران کار می‌کند).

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
