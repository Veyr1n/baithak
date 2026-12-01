# منصوبے کا جائزہ

## تصور

بیٹھک (Baithak) ایک humorous، اردو زبان پر مبنی پاکستانی gossip اور community discussion website ہے۔ یہ روایتی بیٹھک، محلے کی گفتگو، خاندانی گپ، دفتر کے لطیفوں، چائے کے کلچر اور روزمرہ سماجی مشاہدات سے متاثر ہے۔

## برانڈ

- نام: **بیٹھک**
- Tagline: **چائے ٹھنڈی، باتیں گرم**
- User-facing language: اردو
- Direction: right-to-left (RTL)

## مطلوبہ تجربہ

تجربہ گرم جوش، مقامی، مزاحیہ اور community-focused ہونا چاہیے۔ visual direction روایتی پاکستانی aesthetic، cream، brown، mustard، green اور orange colours، floral patterns، chai-inspired illustrations اور humorous Pakistani characters پر قائم رہے۔ desktop پر اصل three-column layout برقرار رکھا جائے گا۔

## ٹیکنالوجی اسٹیک

- React
- Vite
- TypeScript
- Tailwind CSS
- React Router
- Lucide React
- React Context اور hooks
- Local JSON seed data
- Browser Local Storage

## تکنیکی حدود

- dedicated backend server شامل نہیں ہوگا۔
- Firebase، Supabase، SQL database، external database، OTP یا حقیقی authentication شامل نہیں ہیں۔
- کسی API key یا external credential کی ضرورت نہیں ہے۔
- ابتدائی user activity versioned Local Storage کے ذریعے محفوظ ہوگی۔
- file-based backend کے لیے مستقبل میں جگہ رکھی گئی ہے، مگر اس phase میں implement نہیں کیا گیا۔

## موجودہ مکمل حالت

Phase 01 سے Phase 18 تک frontend implementation مقامی طور پر مکمل ہے۔ موجودہ build میں صحن کا gossip feed، آٹھ themed rooms، post details، create/edit/delete flows، saved posts، search، trending، notifications، profile، tea wallet، achievements، leaderboard اور local-only interactions شامل ہیں۔

Phase 16 میں ترتیبات، notification categories، text size، reading spacing، reduced-motion preference، hidden-post recovery، local JSON export، scoped local-data reset اور supporting pages شامل کیے گئے ہیں۔ Phase 17 میں shared motion tokens، reduced-motion handling اور route transitions شامل ہیں۔ Phase 18 میں branded favicon/social preview، SEO metadata، SPA fallback، Vercel preparation اور regression coverage شامل ہیں۔

## Phase 18 کے بعد کی عملی حدود

- یہ ابھی بھی frontend-only، local-first prototype ہے؛ حقیقی account، server، database، email delivery یا moderation backend شامل نہیں۔
- Export browser download کے طور پر ہوتا ہے اور reset صرف Baithak کے versioned Local Storage keys کو صاف کرتا ہے۔
- Public deployment ابھی نہیں کی گئی۔ `vercel.json`، Node 24 target اور deployment guide repository کو بعد کے approved deployment کے لیے تیار رکھتے ہیں۔
- Production build میں feature routes lazy-loaded ہیں؛ صرف اسی route کا page chunk load ہوتا ہے جسے صارف کھولتا ہے۔
