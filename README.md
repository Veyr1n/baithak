# بیٹھک (Baithak)

بیٹھک ایک مزاحیہ، اردو زبان پر مبنی پاکستانی گپ شپ اور کمیونٹی گفتگو کی ویب سائٹ ہے۔ اس کا مرکزی خیال ہے: **چائے ٹھنڈی، باتیں گرم**۔

## ضروریات

- Node.js 18 یا اس کے بعد کا LTS ورژن
- npm 9 یا اس کے بعد کا ورژن

## مقامی تنصیب

```bash
npm install
```

## مقامی ڈویلپمنٹ

```bash
npm run dev
```

## پروڈکشن بلڈ

```bash
npm run build
```

## دیگر جانچ

```bash
npm run lint
npm run typecheck
npm run test:e2e
```

Browser test setup (first time only):

```bash
npx playwright install chromium
```

## ٹیکنالوجی اسٹیک

- React 18
- Vite 6
- TypeScript 5
- Tailwind CSS 3
- React Router 7
- Lucide React
- React Context اور hooks
- مقامی JSON seed data
- Browser Local Storage
- Playwright browser tests

## فولڈر ساخت

```text
baithak/
├── public/                 # فونٹس، حوالہ جاتی تصاویر اور مستقبل کے visual assets
├── src/
│   ├── components/         # مشترکہ اور feature components
│   ├── constants/          # مشترکہ مستقل values
│   ├── context/            # ہلکی shared state foundation
│   ├── data/               # مقامی JSON seed data
│   ├── hooks/              # reusable React hooks
│   ├── pages/              # planned screen boundaries
│   ├── routes/             # مرکزی route configuration
│   ├── services/           # Local Storage abstraction
│   ├── styles/             # global CSS اور Tailwind layers
│   └── types/              # TypeScript domain interfaces
├── docs/
├── AGENTS.md
└── package.json
```

## موجودہ حیثیت

Phase 01 تا Phase 18 مکمل ہیں۔ Phase 02 میں centralized design tokens، مقامی Urdu fonts، reusable accessible UI components، decorative SVG patterns اور development-only `/design-system` showcase شامل ہیں۔ Phase 03 میں reusable RTL global layout، route-aware desktop navigation، supporting cards، header actions، footer، mobile navigation اور room drawer شامل ہیں۔ Phase 04 میں اصلی `صحن` homepage، URL-synced feed filters، 32 fictional Urdu seed posts، responsive post preview cards، locked previews، pagination اور browser-tested responsive states شامل ہیں۔ Phase 05 میں shared persistent post interactions، vote/reaction controls، bookmarks، sharing، action menus، hiding، local reports اور locked-post preview dialogs شامل ہیں۔ Phase 06 میں آٹھ reusable room pages، 64 categorized seed posts، room-specific filters/empty states، illustrations اور room trending sidebar شامل ہے۔ Phase 07 میں `/posts/:postId` detail view، مکمل open-post content، safe locked detail previews، local comments/replies، polls، comment controls، reports، related stories اور stable anchors شامل ہیں۔ Phase 08 میں `/create` اور `/posts/:postId/edit`، validated post editor، local drafts، preview، image compression، publish، ownership checks اور local created-post deletion شامل ہے۔ Phase 09 میں `/saved`، shared bookmark retrieval، classification/room/locked filters، sorting، pagination اور undo removal شامل ہے۔ Phase 10 میں `/search`، normalized Urdu/mixed-language search، URL filters، suggestions، recent history اور `/trending` شامل ہیں۔ Phase 11 میں stable local identity، چھ original character avatars اور standalone onboarding شامل ہے۔ Phase 12 میں `/profile`، `/users/:userId`، profile tabs، derived statistics، edit profile اور privacy-safe public identity شامل ہے۔ Phase 13 میں shared virtual tea wallet، daily check-in، idempotent rewards، transaction history اور local locked-story unlocking شامل ہے۔ Phase 14 میں deterministic reputation، dynamic leaderboard، دس achievements، persistent achievement rewards اور profile integration شامل ہے۔ Phase 15 میں local notifications، deduplication، read/dismiss actions اور route navigation شامل ہیں۔ Phase 16 میں `/settings`، identity/notification/reading preferences، hidden-post management، local export/reset اور مکمل about/guidelines/contact/privacy/terms pages شامل ہیں۔ Phase 17 میں centralized motion tokens، reduced-motion support، route transitions، original 404/social assets اور visual refinement شامل ہے۔ Phase 18 میں production metadata، Vercel SPA configuration، Node 24 preparation، deployment documentation، route QA اور regression coverage شامل ہے۔ عوامی deployment ابھی user authorization اور repository/domain selection کے منتظر ہے۔

Development showcase دیکھنے کے لیے `npm run dev` چلائیں اور `/design-system` کھولیں۔ یہ route production build میں شامل نہیں ہوتا۔

Homepage دیکھنے کے لیے `npm run dev` چلائیں اور `/` کھولیں۔ Feed state URL query parameters میں محفوظ ہوتی ہے، مثلاً `?sort=trending&type=rumour&province=sindh`۔

## مقامی data persistence کی حدود

ابتدائی data مقامی JSON files سے آتا ہے۔ Phase 04 کی feed filtering اور pagination client-side ہیں؛ user activity کے لیے versioned Local Storage service استعمال ہوتی ہے۔ اس میں server synchronization، authentication، multi-device persistence، database backups یا حقیقی backend شامل نہیں ہے۔ corrupted یا unavailable browser storage کی صورت میں محفوظ fallback values استعمال کی جاتی ہیں۔

Phase 05 interactions اسی Local Storage foundation پر `baithak:v1:post-interactions` اور `baithak:v1:post-reports` keys کے ذریعے محفوظ ہوتے ہیں۔ Phase 07 کے مقامی تبصرے، comment votes/reports اور polls validated records کے طور پر محفوظ ہوتے ہیں؛ deleted parent comments stable placeholders کے ساتھ replies برقرار رکھتے ہیں۔ Phase 08 کے `baithak:v1:created-posts`، `baithak:v1:post-edits`، `baithak:v1:deleted-posts` اور `baithak:v1:post-drafts` keys immutable seed posts کے اوپر validated overlay بناتے ہیں۔ Homepage، rooms، details، saved feed اور shared consumers اسی merged dataset سے پڑھتے ہیں؛ seed JSON کبھی mutate نہیں ہوتی۔ Draft موجودہ fictional user کے لیے ایک ہی مسودہ رکھتا ہے، اور local image صرف browser میں validate/compress ہو کر محفوظ ہوتی ہے۔ Phase 09 saved screen موجودہ interaction records سے savedAt سمیت derive ہوتی ہے، hidden/deleted posts کو عام فہرست سے نکالتی ہے، اور Undo کے ذریعے اصل saved timestamp واپس رکھتی ہے۔ Phase 11–12 profile data `baithak:v1:profile` میں اور search history `baithak:v1:search-history` میں محفوظ ہوتی ہے؛ دونوں corrupt یا unavailable storage کی صورت میں validated fallback استعمال کرتے ہیں۔ Phase 13 کا coherent wallet state `baithak:v1:tea-wallet` میں transactions، reward claims اور unlocked post IDs کے ساتھ محفوظ ہوتا ہے، جبکہ companion keys `tea-transactions`، `reward-claims` اور `unlocked-posts` compatibility کے لیے لکھی جاتی ہیں۔ موجودہ mock balance کو ایک deterministic `ابتدائی پیالیاں` migration transaction میں منتقل کیا جاتا ہے؛ اسے کمائی نہیں گنا جاتا۔ Phase 14 کے earned achievements `baithak:v1:achievements` اور Phase 15 کی زیادہ سے زیادہ 100 local notifications `baithak:v1:notifications` میں محفوظ ہوتی ہیں۔ Phase 16 کی preferences اسی `baithak:v1:user-preferences` key میں notification categories، text size، reading spacing اور reduced motion سمیت محفوظ ہوتی ہیں؛ hidden state post interactions سے derive ہوتی ہے، اور export/reset صرف Baithak-owned keys پر کام کرتے ہیں۔ یہ frontend-only storage financial ledger، real access control، push delivery، cross-device sync یا simultaneous tabs میں atomic transaction guarantee نہیں دیتی۔
## Phase 10–18

Phase 10 تا 12 میں search/trending، stable local identity، standalone onboarding، personal profile اور privacy-safe public profile شامل ہیں۔ Phase 07 کے previously documented gaps بھی مکمل کیے گئے: optional community polls، persistent voting، comment sorting/voting/edit/delete/reporting، reply-preserving deletion، related stories اور comment anchors۔ Phase 13 تا 15 میں local tea wallet، deterministic gamification اور local notification center شامل ہیں۔ Phase 16 میں settings، preferences، hidden posts، export/reset اور مکمل supporting pages شامل ہیں۔ Phase 17 میں centralized motion system، reduced-motion behavior، route transitions اور visual polish شامل ہیں۔ Phase 18 میں Vercel-ready Vite configuration، SEO/social metadata، Node 24 pin، production build checks اور deployment guide شامل ہیں۔ Daily date eligibility `Asia/Karachi` کے حساب سے ہے؛ tea cups fictional ہیں اور کسی مالی اثاثے کے طور پر استعمال نہیں ہوتے۔ عوامی deployment ابھی نہیں کی گئی۔
