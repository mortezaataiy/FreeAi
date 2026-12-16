# Freebuff CLI headless — اهداف، استفاده و کارهای مانده

این پوشه نسخهٔ اصلاح‌شدهٔ Freebuff CLI است که برای اسکریپت/سرور حالت `--headless`
دارد. منبع اصلی: [CodebuffAI/freebuff](https://github.com/CodebuffAI/freebuff).
نسخهٔ دست‌نخورده برای مقایسه در `../freebuff-main-original/` است (کامیت نشده) و
جزئیات فنی تغییرات در [`HEADLESS-NOTES.md`](./HEADLESS-NOTES.md) است.

## اهداف

1. اجرای Freebuff CLI بدون TUI، با پاسخ متنی روی stdout (برای اسکریپت و سرور).
2. **همان درخواست‌های TUI به سرور**: بدون هدر، مسیر یا metadata تازه. فقط همان
   `App` و همان لایهٔ شبکه، داخل رندرر حافظه‌ای اجرا می‌شود.
3. **مدیریت سشن**: Freebuff روزانه سهم ساعت دارد و هر سشن یک ساعت باز می‌ماند.
   اجرای تکراری headless نباید هر بار POST پذیرش و سشن تازه بزند. سشن `active`
   نگه داشته می‌شود و اجرای بعدی همان ساعت را با GET ادامه می‌دهد.
4. فهرست کامل و شفاف تغییرات نسبت به نسخهٔ اصلی.

## استفاده

پیش‌نیاز: `bun` (برای بیلد) و یک بار ورود حساب Freebuff (`freebuff login`) یا
`CODEBUFF_API_KEY` در محیط. کلید/توکن را در کد یا لاگ نگذارید.

```bash
cd cli
bun install
bun run build:binary          # خروجی در cli/bin
./bin/freebuff --headless -p "سلام، یک جمله بگو"
```

فلگ‌ها (فقط روی Freebuff):

| فلگ | کار |
| --- | --- |
| `--headless` | اجرا بدون TUI؛ پرامپت از `-p` یا stdin |
| `-p, --prompt <text>` | یک پرامپت در حالت headless و خروج (`--headless` را هم فعال می‌کند) |
| `--yes` | قبول خودکار پرسش پذیرش سشن در headless |

رفتار سشن: در خروج headless، `keepSlotForResume()` صدا زده می‌شود تا ساعت فعال
بسته نشود. اجرای بعدی با رکورد `freebuff-live-<pid>.json` همان `instanceId` را
resume می‌کند و تا وقتی سشن `active` است و مدل عوض نشده، POST پذیرش تازه‌ای
زده نمی‌شود. برای بستن دستی سشن، در TUI دستور `/end-session` را بزنید.

تست‌های واحد headless:

```bash
cd cli
NODE_ENV=production bun test src/__tests__/headless-args.test.ts \
  src/__tests__/headless-wire-parity.test.ts src/headless/__tests__/output.test.ts
```

## کارهای مانده برای استفادهٔ عملیاتی

1. **بیلد باینری**: `bun run build:binary` در `cli` هنوز در این محیط اجرا نشده
   (خروجی `dist`/`bin` هنوز ساخته نشده).
2. **تست end-to-end با حساب واقعی**: اجرای `bin/freebuff --headless -p "..."` با
   حساب معتبر و اثبات اینکه دو اجرای پشت‌سرهم فقط یک POST پذیرش می‌زنند و ساعت
   سشن حفظ می‌شود.
3. **داکر**: `../freebuffCliDocker/Dockerfile` هنوز `npm i -g freebuff@0.2.38` را
   نصب می‌کند و از این سورس بیلد نمی‌کند؛ باید به بیلد از همین پوشه تغییر کند.
4. **ورود/محیط سرور**: حساب باید یک بار لاگین شده باشد یا `CODEBUFF_API_KEY` در
   محیط باشد. ولوم کانفیگ را برای اجرای بعدی نگه دارید.
5. **typecheck**: در این محیط به‌خاطر ناسازگاری `tsc` (`stableTypeOrdering`) و
   نبود `tar` و `@types/react-dom` شکست می‌خورد؛ خطا از کد headless نیست و باید
   روی محیط تمیز بررسی شود.
6. **تفاوت‌های عمدی**: پاسخ به سؤال عامل با `skipped: true` (کاربری نیست) و
   نبود پرس‌وجوی OSC در headless (`osc=0`).

## تغییرات نسبت به نسخهٔ اصلی

فقط این‌ها در `freebuff-main` نسبت به `freebuff-main-original` عوض شده‌اند:

- `cli/src/cli-args.ts` — فلگ‌های headless و فیلدهای `ParsedArgs`
- `cli/src/entry.ts` — شاخهٔ اجرای headless
- `cli/src/headless/run.tsx` — اجرای App در رندرر حافظه‌ای، ابعاد از ترمینال،
  حذف پروفایل ورودی، `keepSlotForResume()` هنگام خروج
- `cli/src/headless/output.ts` — چاپ متن روی stdout
- `cli/src/__tests__/headless-args.test.ts`
- `cli/src/__tests__/headless-wire-parity.test.ts`
- `cli/src/headless/__tests__/output.test.ts`
- `cli/.gitignore` — افزودن `.env.local`
- `cli/src/agents/bundled-agents.generated.ts` — خروجی تولیدشده
- `HEADLESS-NOTES.md` (این سند: `HEADLESS.md`)

هیچ تغییری در `common/`، `sdk/`، `packages/`، `agents/`، کد سشن، descriptor یا
لایهٔ شبکه اعمال نشد. برای مقایسهٔ کامل: `bash ../compare-freebuff-cli.sh`.
