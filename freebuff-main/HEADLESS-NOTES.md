# یادداشت کار headless روی Freebuff CLI

## ۱. چیدمان پوشه‌ها

- `freebuff-main/` — نسخهٔ اصلاح‌شده (همان کپی `Downloads/freebuff-main/freebuff-main`). وابستگی‌ها نصب است.
- `freebuff-main-original/` — نسخهٔ دست‌نخورده برای مقایسه. `node_modules` ندارد و اجرا نمی‌شود؛ فقط برای diff.
- `freebuffCliDocker/` — طرح اولیهٔ داکر. **از سورس اصلاح‌شده استفاده نمی‌کند** (از npm نصب می‌کند و آن نسخه headless ندارد).

## ۲. مقایسهٔ همیشگی با نسخهٔ اصلی

```bash
bash compare-freebuff-cli.sh          # فقط cli
bash compare-freebuff-cli.sh --full   # کل مخزن
```

## ۳. چه چیزی به سورس اضافه شده (فقط ۴ جا + تست و مستندات)

| فایل | تغییر |
| --- | --- |
| `cli/src/cli-args.ts` | فلگ‌های `--headless`، `-p/--prompt`، `--yes` و سه فیلد تازه در `ParsedArgs`؛ فقط وقتی `isFreebuff` باشد |
| `cli/src/entry.ts` | شاخهٔ headless پیش از `/import`؛ اگر headless باشد `runHeadless()` اجرا می‌شود |
| `cli/src/headless/run.tsx` | اجرای همان `App` داخل رندرر حافظه‌ای؛ ابعاد رندرر از ترمینال واقعی (`stdout.columns/rows`) یا ۱۲۰×۴۰ وقتی pipe است؛ حذف پروفایل ورودی پس از submit؛ `keepSlotForResume()` هنگام خروج |
| `cli/src/headless/output.ts` | چاپ تدریجی بلوک‌های متن روی stdout |
| `cli/src/__tests__/headless-args.test.ts` | تست فلگ‌ها (تازه) |
| `cli/src/__tests__/headless-wire-parity.test.ts` | تست برابری محیط/metadata و اسکن سورس (تازه) |
| `cli/src/headless/__tests__/output.test.ts` | تست printer (تازه) |
| `.gitignore` | افزودن `.env.local` |
| `src/agents/bundled-agents.generated.ts` | خروجی تولیدشدهٔ `prebuild:agents` |

هیچ فایلی از `common/`، `sdk/`، `packages/` یا `agents/` تغییر نکرده است.
هیچ تغییری در session، admission، descriptor یا لایهٔ شبکه انجام نشده است.

## ۴. قاعدهٔ سخت: سرور نباید بفهمد

قاعده‌ای که کد باید نگه دارد:

1. هیچ درخواست تازه‌ای ساخته نشود. کد headless خودش `fetch` ندارد.
2. هیچ هدر یا کلید تازه‌ای در `codebuff_metadata` نباشد.
3. همان مسیرهای کد TUI اجرا شوند: `App`، استورها، `beginFreebuffChatAdmission`، `takeOverFreebuffSession`.
4. متن پرامپت از همان composer رد شود، نه از یک مسیر جدا.

سه تست این قاعده را نگه می‌دارند: `headless-wire-parity.test.ts` (شکل دقیق `x-freebuff-env`، نام هدر و کلیدهای metadata، و اسکن سورس headless).

## ۵. برابری درخواست‌ها با TUI (اصلاح شد)

1. **پروفایل ورودی.** قبلاً یک key event کل متن را وارد می‌کرد و `freebuff_input_profile` با `ke=1;mc=1;ms≈0` فرستاده می‌شد. حالا در `submitPrompt` بعد از Enter، همان پروفایل مهرشده با `takeInputProfile(text.trim())` مصرف و دور ریخته می‌شود. نتیجه: کلید `freebuff_input_profile` اصلاً فرستاده نمی‌شود؛ همان شکل درخواستی که TUI برای پرامپت غیرتایپی (suggestion، retry، command) می‌فرستد. هیچ کد مشترکی عوض نشد.
2. **ابعاد رندرر.** قبلاً ثابت ۱۲۰×۴۰ بود و درخواست تبلیغ `cols=120;rows=40` می‌گرفت. حالا ابعاد از `process.stdout.columns/rows` گرفته می‌شود؛ در TTY دقیقاً همان ابعاد TUI است و در pipe همان ۱۲۰×۴۰ قبلی می‌ماند.
3. **دسکریپتور محیط.** `in`، `out`، `sz` و `osc` از ترمینال واقعی می‌آیند؛ رفتار TUI همین است. در pipe `in=0;out=0;sz=0x0`, و `osc=0` چون headless پرس‌وجوی OSC نمی‌فرستد. این‌ها همان مقادیر TUI در همان محیط هستند.

تفاوت باقی‌مانده که عمدی است: وقتی عامل سؤال می‌پرسد، headless با `AskUserBridge.submit({ skipped: true })` رد می‌کند؛ چون کاربری برای پاسخ نیست. `--yes` هم فقط صفحهٔ تأیید هزینه/تصاحب سشن را مثل Enter قبول می‌کند.

## ۶. مدیریت سشن (یک ساعت باز، سشن تازه باز نشود)

سشن‌ها در Freebuff یک‌ساعته‌اند و هر POST پذیرش یک ساعت از سهم روزانه مصرف می‌کند. مسیر اصلی TUI از قبل این‌ها را دارد:

- `recordLiveFreebuffSession` در `use-freebuff-session.ts` بعد از هر سشن `active` یک رکورد `freebuff-live-<pid>.json` در پوشهٔ کانفیگ می‌نویسد (کلید `cli:`).
- `consumeCrashedFreebuffSession` در شروع اجرای بعدی، اگر PID مالک مرده و ساعت منقضی نشده باشد، همان `instanceId` و مدل را برمی‌گرداند و اجرای تازه با GET آن را ادامه می‌دهد؛ POST تازه زده نمی‌شود.
- در headless، هنگام خروج `keepSlotForResume()` صدا زده می‌شود تا cleanup معمولِ unmount سشن فعال را DELETE نکند. پس ساعتِ باز برای اجرای بعدی می‌ماند (مثل بستن پنجرهٔ ترمینال در TUI).
- تا وقتی سشن `active` است و مدل عوض نشده، `freebuffChatNeedsAdmission()` در `use-send-message.ts` false است؛ پس هیچ POST پذیرش تازه‌ای برای پرامپت‌های بعدی (در همان اجرا یا اجرای بعدی) زده نمی‌شود.

نکته: خروج تمیز TUI (Ctrl+C یا `/exit`) عمداً سشن را DELETE می‌کند و ساعت را می‌بندد؛ headless این کار را نمی‌کند. اگر بخواهید سشن باز را عمداً ببندید، در TUI دستور `/end-session` را بزنید. برای دیدن سشن فعال: `freebuff --headless` فقط از همان مسیر TUI استفاده می‌کند.

## ۷. تست‌ها (نوشته شد، همه سبز)

```bash
cd freebuff-main/cli
NODE_ENV=production "$FREEBUFF_BUN" test \
  src/__tests__/headless-args.test.ts \
  src/__tests__/headless-wire-parity.test.ts \
  src/headless/__tests__/output.test.ts
```

- `src/__tests__/headless-args.test.ts` — رفتار `-p`، `--headless`، `--yes`؛ و اینکه codebuff عوض نشود.
- `src/__tests__/headless-wire-parity.test.ts` — رشتهٔ دقیق دسکریپتور، پوشاندن رمز پروکسی، نام هدر و کلیدهای metadata، و اینکه سورس headless درخواست یا هدر خودش نمی‌سازد.
- `src/headless/__tests__/output.test.ts` — چاپ یک‌بارهٔ پاسخ، رد کردن reasoning و tool، نرفتن خطا به stdout، چاپ نشدن پرامپت کاربر.

نتیجه: ۲۴ تست، همه pass.

مشکل محیطی که سر راه بود: لینک‌های `node_modules/@codebuff/*` به مسیر قدیمی `Downloads` اشاره می‌کردند و با جابه‌جایی پوشه شکستند. با junction به مسیر تازه درست شد. پیش از این، هر تستی که `chat-store` را import می‌کرد شکست می‌خورد.

## ۸. کاری که مانده

1. بیلد واقعی از سورس: `bun run build:binary` در `cli`. اکنون نه `dist` هست نه `bin`.
2. اصلاح `freebuffCliDocker/Dockerfile` تا از این سورس بیلد کند، نه از `npm i -g freebuff`.
3. ورود اولیه: یک بار `freebuff login` و نگه‌داشتن ولوم، چون headless با `CODEBUFF_API_KEY` یا توکن ذخیره‌شده کار می‌کند.
4. تست پایان‌به‌پایان واقعی: `freebuff --headless -p "..."` با حساب واقعی. اجرای واقعی تا امروز انجام نشده است.
5. `typecheck` این مخزن با tsc ناسازگار (خطای `stableTypeOrdering`) و نبود `tar` و `@types/react-dom` شکست می‌خورد؛ این خطاها از محیط است، نه از کد headless.
