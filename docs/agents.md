# وصل کردن مدل‌های رایگان به ایجنت‌های headless

پرسش اصلی: «مدلی که این ابزار برندهٔ تست می‌داند را چطور به ایجنتی که هر روز استفاده
می‌کنم بدهم؟» این فایل جواب همان است — برای هر خانوادهٔ اتصال یک نمونهٔ آماده.

## اول: مدل از چه راهی حرف می‌زند؟

`rank/registry.json` برای هر مدل `transport` و `usableBy` می‌دهد. قاعده این است:

| transport مدل | چطور وصل می‌شود | ایجنت‌های سازگار |
|---|---|---|
| `http` (chat/completions) | Base URL سبک OpenAI | opencode، aider، crush، zcode، Continue، هر کتابخانهٔ OpenAI |
| `responses` (Responses API) | Base URL + مسیر `/responses` | codex، opencode |
| `kilo-cli` | فقط اجرای `kilo run` | kilo |
| `anthropic-messages` | Base URL سبک Anthropic | claude-code (فقط اگر سرور واقعاً Anthropic-باز باشد) |

**نکتهٔ مهم و تصحیح‌شده:** دروازهٔ Kilo (`https://api.kilo.ai/api/gateway`) را **به‌عنوان
Base URL در کلاینت‌های دیگر استفاده نکن.** کلید دلخواه نمی‌پذیرد و `401 INVALID_TOKEN`
می‌دهد. تنها راه قابل‌اعتمادش همان CLI رسمی است:

```bash
kilo run --format json -m kilo/kilo-auto/free "سلام"
```

بقیهٔ منابع HTTP (Token Harbor، Token Router، OrcaRouter، MiaRouter، Mistral) سبک OpenAI
هستند و از هر کلاینتی کار می‌کنند.

---

## opencode

`opencode.json` در ریشهٔ پروژه (یا `~/.config/opencode/opencode.json`):

```json
{
  "$schema": "https://opencode.ai/config.json",
  "provider": {
    "tokenharbor": {
      "npm": "@ai-sdk/openai-compatible",
      "name": "Token Harbor",
      "options": {
        "baseURL": "https://tokenharbor.ai/v1",
        "apiKey": "{env:tokenharbor_API_KEY}"
      },
      "models": { "mimo-v2.6-flash:free": { "name": "mimo v2.6 flash" } }
    }
  }
}
```

```bash
opencode run -m tokenharbor/mimo-v2.6-flash:free "یک تابع فیبوناچی بنویس"
```

`{env:...}` را از خود opencode بخواند، نه از ما — یعنی کلید در فایل کانفیگ نوشته نمی‌شود.

---

## codex

Codex CLI سبک Responses است و برای منابعی مثل Xingchi که فقط `/v1/responses` دارند:

`~/.codex/config.toml`

```toml
[model_providers.xingchi]
name = "Xingchi"
base_url = "https://api.xingchiapi.com/v1"
env_key = "XINGCHI_API_KEY"
wire_api = "responses"

[profiles.free]
model = "gpt-6.1-sol"
model_provider = "xingchi"
```

```bash
codex exec --profile free "یک تست ساده بنویس"
```

توجه: Xingchi درخواست کلاینت‌های غیر whitelist را با `403 client_not_allowed` رد می‌کند؛
Codex خودش در لیست است، ولی `curl` یا fetch ساده نیست. همین آداپتر در
`rank/lib/codex.mjs` پیاده شده و با `codex exec` تست می‌شود.

---

## kilo

بدون کلید و بدون کانفیگ:

```bash
kilo run --format json -m kilo/kilo-auto/free "Reply with exactly one word: PONG"
```

اگر باینری روی PATH نیست، `KILO_CLI_PATH` را در `.env` بگذار. سهمیه ~۲۰۰ درخواست در ساعت
برای هر IP است؛ برای کار روزمره کافی، برای بنچمارک سنگین نه.

---

## aider

```bash
export OPENAI_API_BASE="https://tokenharbor.ai/v1"
export OPENAI_API_KEY="$(grep '^tokenharbor_API_KEY=' .env | cut -d= -f2-)"
aider --model openai/mimo-v2.6-flash:free --message "این باگ را درست کن" --yes
```

aider با مدل‌های سبک OpenAI تست شد و کار کرد (۴ تست پاس، دیف دو خطی).
اگر مدل `:` در نامش دارد، در برخی نسخه‌ها باید از `--model openai/<model>` استفاده کنی.

---

## crush

```bash
crush run "این تست را بنویس"
```
کانفیگش در `~/.config/crush/crush.json` است و همان بلوک سبک OpenAI را می‌پذیرد
(`base_url` + `api_key` + `model`). باینری‌اش را باید جدا نصب کنی.

---

## Continue (ویرایشگر)

`~/.continue/config.yaml`:

```yaml
models:
  - name: mimo-free
    provider: openai
    model: mimo-v2.6-flash:free
    apiBase: https://tokenharbor.ai/v1
    apiKey: ${{ secrets.tokenharbor_API_KEY }}
    roles: [chat, edit]
```

---

## Python (کتابخانهٔ openai)

```python
import os
from openai import OpenAI

client = OpenAI(
    base_url="https://tokenharbor.ai/v1",
    api_key=os.environ["tokenharbor_API_KEY"],
)
print(client.chat.completions.create(
    model="mimo-v2.6-flash:free",
    messages=[{"role": "user", "content": "Reply with exactly one word: PONG"}],
).choices[0].message.content)
```

---

## چه چیزی وصل **نمی‌شود**

این‌ها در `rank/agents.json` با `excluded: true` هستند، چون headless نیستند و در اسکریپت
قابل استفاده نیستند: **Freebuff CLI** (TUI تعاملی)، **Cursor** (ادیتور گرافیکی)،
**Cline** (افزونهٔ VS Code).

## تأیید واقعی بودن

`registry.json` برای هر جفت (مدل، ایجنت) فیلد `verified` دارد. `false` یعنی «از نظر تئوری
می‌تواند، ولی در همین بنچمارک واقعاً اجرا و تأیید نشده». تا وقتی خودت اجرا نکنی،
به `true` تبدیلش نکن.
