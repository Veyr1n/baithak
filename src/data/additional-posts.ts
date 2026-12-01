import type { Post } from '@/types';

// A second, deliberately fictional layer of seed content gives each room enough
// variety to exercise room filters without relying on a backend.
export const additionalPosts: Post[] = [
  {
    id: 'post-neighbourhood-milk-route', authorId: 'user-mohalla-khala', roomId: 'neighbourhood', subcategoryId: 'neighbourhood-news',
    title: 'دودھ والے کا راستہ آج پھر بدل گیا', content: 'گلی میں ایک نیا شارٹ کٹ دریافت ہوا ہے۔ دودھ والے نے اسے آزماتے ہوئے تین گھروں کے بجائے پورے محلے کا چکر لگا لیا۔', excerpt: 'شارٹ کٹ نے راستہ مختصر نہیں، گفتگو لمبی کر دی۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T09:20:00.000Z', commentCount: 12, voteScore: 36, tags: ['محلہ', 'روزمرہ']
  },
  {
    id: 'post-neighbourhood-water-tank', authorId: 'user-bara-buzurg', roomId: 'neighbourhood', subcategoryId: 'utilities',
    title: 'پانی کی ٹینکی نے صبح سب کو جگا دیا', content: 'ٹینکی بھرنے کی آواز اتنی باقاعدہ تھی کہ محلے کے تین گھروں نے اسے الارم سمجھ کر دن شروع کر دیا۔', excerpt: 'محلے کا نیا الارم وقت کا پابند ہے۔', classification: 'shugh', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-21T06:50:00.000Z', commentCount: 8, voteScore: 27, tags: ['پانی', 'صبح']
  },
  {
    id: 'post-neighbourhood-aunt-window', authorId: 'user-zoya', roomId: 'neighbourhood', subcategoryId: 'aunties',
    title: 'کھڑکی کے پردے بھی محلے کی خبر رکھتے ہیں', content: 'آج پردہ ذرا سا ہلا تو تین آنٹیاں ایک ہی وقت میں باہر دیکھنے لگیں۔ اتفاق تھا یا محلے کا مشترکہ نظام؟', excerpt: 'پردہ ہلا، سوالات جاگ گئے۔', classification: 'afwah', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-20T15:15:00.000Z', commentCount: 17, voteScore: 48, tags: ['آنٹیاں', 'گپ']
  },
  {
    id: 'post-neighbourhood-rooftop-kite', authorId: 'user-chai-wala', roomId: 'neighbourhood', subcategoryId: 'daily-tales',
    title: 'چھت پر پتنگ، نیچے چائے، اوپر بحث', content: 'پتنگ اڑانے والا کوئی نہیں تھا لیکن چھت پر مشورہ دینے والے سب موجود تھے۔ آخر میں چائے جیت گئی۔', excerpt: 'پتنگ سے زیادہ مشورے اڑے۔', classification: 'shugh', province: 'khyber-pakhtunkhwa', city: 'پشاور', isTrending: false, isLocked: false, createdAt: '2026-11-19T11:00:00.000Z', commentCount: 10, voteScore: 31, tags: ['پتنگ', 'چائے']
  },
  {
    id: 'post-family-inlaw-tea', authorId: 'user-choti-aapa', roomId: 'family', subcategoryId: 'in-laws',
    title: 'سسرال کی چائے میں چینی کا راز', content: 'چائے میں چینی کم تھی مگر سب نے کہا بہت اچھی ہے۔ خاندان میں سفارت کاری شاید اسی کو کہتے ہیں۔', excerpt: 'کپ چھوٹا تھا، سفارت کاری بڑی۔', classification: 'shugh', province: 'punjab', city: 'راولپنڈی', isTrending: false, isLocked: false, createdAt: '2026-11-22T12:30:00.000Z', commentCount: 19, voteScore: 58, tags: ['سسرال', 'چائے']
  },
  {
    id: 'post-family-cousin-nickname', authorId: 'user-neela-tota', roomId: 'family', subcategoryId: 'relatives',
    title: 'نئے کزن کا خاندانی لقب کس نے رکھا؟', content: 'ایک نئے کزن کو پہلی ملاقات میں ایسا لقب ملا جو اب پورے خاندان کے رابطوں میں استعمال ہو رہا ہے۔ اصل نام صرف شناختی کارڈ پر ہے۔', excerpt: 'خاندانی نام رکھنے کی رفتار تیز ہے۔', classification: 'shugh', province: 'sindh', city: 'حیدرآباد', isTrending: false, isLocked: false, createdAt: '2026-11-21T18:15:00.000Z', commentCount: 14, voteScore: 45, tags: ['کزن', 'خاندان']
  },
  {
    id: 'post-family-wedding-table', authorId: 'user-silent-detective', roomId: 'family', subcategoryId: 'family-politics',
    title: 'دعوت میں میز کی سیاست سمجھ نہیں آئی', content: 'سب نے کہا جہاں جگہ ملے بیٹھ جائیں، پھر دس منٹ تک یہ طے ہوتا رہا کہ کس کے ساتھ بیٹھنا مناسب ہے۔', excerpt: 'کرسیوں کی ترتیب نے خاندان کو مصروف رکھا۔', classification: 'shugh', province: 'punjab', city: 'گوجرانوالہ', isTrending: false, isLocked: false, createdAt: '2026-11-20T20:10:00.000Z', commentCount: 23, voteScore: 70, tags: ['دعوت', 'خاندان']
  },
  {
    id: 'post-family-voice-note', authorId: 'user-mohalla-khala', roomId: 'family', subcategoryId: 'family-groups',
    title: 'خاندانی گروپ میں پانچ منٹ کا وائس نوٹ', content: 'وائس نوٹ پانچ منٹ کا تھا، جواب میں صرف ایک انگوٹھا آیا۔ باقی سب نے شاید اسے قسطوں میں سننے کا فیصلہ کیا ہے۔', excerpt: 'وائس نوٹ لمبا، جواب مختصر۔', classification: 'shugh', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-19T08:40:00.000Z', commentCount: 16, voteScore: 51, tags: ['گروپ', 'وائس نوٹ']
  },
  {
    id: 'post-weddings-engagement-ring', authorId: 'user-bara-buzurg', roomId: 'weddings', subcategoryId: 'engagement',
    title: 'منگنی کی انگوٹھی سے زیادہ سوال چمکے', content: 'تقریب مختصر تھی مگر سوالات کی فہرست لمبی۔ آخر میں سب نے انگوٹھی دیکھی اور چائے دوبارہ مانگی۔', excerpt: 'تقریب کا اصل ستارہ سوالات تھے۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T17:35:00.000Z', commentCount: 22, voteScore: 72, tags: ['منگنی', 'چائے']
  },
  {
    id: 'post-weddings-mehndi-artist', authorId: 'user-choti-aapa', roomId: 'weddings', subcategoryId: 'mehndi',
    title: 'مہندی والے نے سب سے پہلے چائے مانگی', content: 'ہاتھوں پر ڈیزائن بننے سے پہلے چائے کا ڈیزائن طے ہوا۔ محفل میں ہر فنکار کی اپنی ترجیح ہوتی ہے۔', excerpt: 'مہندی سے پہلے چائے کا رنگ پکا ہوا۔', classification: 'shugh', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-21T13:05:00.000Z', commentCount: 15, voteScore: 43, tags: ['مہندی', 'چائے']
  },
  {
    id: 'post-weddings-baraat-route', authorId: 'user-neela-tota', roomId: 'weddings', subcategoryId: 'baraat',
    title: 'بارات کا نقشہ صرف ڈرائیور کو معلوم تھا', content: 'سب کے فون میں الگ نقشہ تھا، مگر ڈرائیور نے کہا بس میرے پیچھے آ جائیں۔ قافلہ آخرکار صحیح ہال تک پہنچ گیا۔', excerpt: 'نقشے کئی، راستہ ایک۔', classification: 'pakki-khabar', province: 'khyber-pakhtunkhwa', city: 'پشاور', isTrending: false, isLocked: false, createdAt: '2026-11-20T16:45:00.000Z', commentCount: 11, voteScore: 34, tags: ['بارات', 'راستہ']
  },
  {
    id: 'post-weddings-walima-menu', authorId: 'user-zoya', roomId: 'weddings', subcategoryId: 'walima',
    title: 'ولیمے کے مینو پر سب کی رائے الگ', content: 'مینو میں سب کچھ تھا، مگر ہر میز نے اپنی پسند کی ایک چیز کو قومی مسئلہ بنا لیا۔', excerpt: 'مینو ایک، رائے کئی۔', classification: 'shugh', province: 'punjab', city: 'ملتان', isTrending: false, isLocked: false, createdAt: '2026-11-18T14:20:00.000Z', commentCount: 13, voteScore: 40, tags: ['ولیمہ', 'مینو']
  },
  {
    id: 'post-workplace-boss-emoji', authorId: 'user-mohalla-khala', roomId: 'workplace', subcategoryId: 'bosses',
    title: 'باس کا ایک ایموجی، پوری ٹیم کی میٹنگ', content: 'گروپ میں باس نے صرف ایک سوالیہ نشان بھیجا۔ پانچ منٹ میں سب نے اپنی اسکرینیں صاف اور چائے تیار کر لی۔', excerpt: 'سوالیہ نشان کی طاقت کو کم نہ سمجھیں۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T07:40:00.000Z', commentCount: 28, voteScore: 84, tags: ['باس', 'دفتر']
  },
  {
    id: 'post-workplace-meeting-notes', authorId: 'user-zoya', roomId: 'workplace', subcategoryId: 'meetings',
    title: 'میٹنگ کے نوٹس میں صرف چائے لکھی تھی', content: 'میٹنگ ختم ہوئی تو نوٹس میں تین فیصلے اور چائے کے دو برانڈ درج تھے۔ ترجیحات بالکل واضح ہیں۔', excerpt: 'نوٹس مختصر، ترجیحات واضح۔', classification: 'shugh', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-21T10:25:00.000Z', commentCount: 18, voteScore: 56, tags: ['میٹنگ', 'چائے']
  },
  {
    id: 'post-workplace-salary-envelope', authorId: 'user-silent-detective', roomId: 'workplace', subcategoryId: 'salary',
    title: 'تنخواہ آتے ہی بجٹ نے چھٹی لے لی', content: 'تنخواہ آئی، بل گئے، اور بجٹ نے کہا اگلے مہینے ملتے ہیں۔ دفتر کی چائے نے پھر حوصلہ دیا۔', excerpt: 'تنخواہ مختصر، مہینہ طویل۔', classification: 'shugh', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-20T09:50:00.000Z', commentCount: 32, voteScore: 91, tags: ['تنخواہ', 'بجٹ']
  },
  {
    id: 'post-workplace-colleague-lunch', authorId: 'user-chai-wala', roomId: 'workplace', subcategoryId: 'colleagues',
    title: 'ساتھی نے لنچ کہا، ساتھ پوری ٹیم لے آیا', content: 'ایک ساتھی نے کہا صرف دو لوگ لنچ کریں گے۔ کینٹین پہنچے تو پوری ٹیم میز کے گرد موجود تھی۔', excerpt: 'لنچ کا دعوت نامہ خاموشی سے پھیل گیا۔', classification: 'shugh', province: 'punjab', city: 'راولپنڈی', isTrending: false, isLocked: false, createdAt: '2026-11-18T12:10:00.000Z', commentCount: 9, voteScore: 29, tags: ['ساتھی', 'لنچ']
  },
  {
    id: 'post-education-school-bell', authorId: 'user-choti-aapa', roomId: 'education', subcategoryId: 'school',
    title: 'اسکول کی گھنٹی سب سے پہلے کس نے سنی؟', content: 'گھنٹی بجی تو طلبہ نہیں، کینٹین والے نے سب سے پہلے تیاری شروع کی۔ امتحان سے پہلے ناشتہ بھی ضروری ہے۔', excerpt: 'گھنٹی کا مطلب سب کے لیے الگ ہے۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T06:20:00.000Z', commentCount: 12, voteScore: 38, tags: ['اسکول', 'کینٹین']
  },
  {
    id: 'post-education-college-notes', authorId: 'user-neela-tota', roomId: 'education', subcategoryId: 'college',
    title: 'کالج کے نوٹس میں آدھی کلاس کی لکھائی', content: 'ایک نوٹ بک میں پانچ لوگوں کی لکھائی ملی۔ سب نے تعاون کیا، صرف اصل جملہ ڈھونڈنا باقی ہے۔', excerpt: 'نوٹس مشترکہ، لکھائی منفرد۔', classification: 'shugh', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-21T14:50:00.000Z', commentCount: 10, voteScore: 33, tags: ['کالج', 'نوٹس']
  },
  {
    id: 'post-education-university-cafe', authorId: 'user-zoya', roomId: 'education', subcategoryId: 'university',
    title: 'یونیورسٹی کیفے میں سب سے پرسکون میز', content: 'کیفے کی ایک میز پر اتنی خاموشی تھی کہ سب نے اسے لائبریری سمجھ لیا۔ پھر چائے آئی اور گفتگو شروع ہو گئی۔', excerpt: 'خاموش میز بھی زیادہ دیر خاموش نہیں رہتی۔', classification: 'shugh', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-20T11:15:00.000Z', commentCount: 21, voteScore: 64, tags: ['یونیورسٹی', 'کیفے']
  },
  {
    id: 'post-education-exam-clock', authorId: 'user-bara-buzurg', roomId: 'education', subcategoryId: 'exams',
    title: 'امتحان میں گھڑی زیادہ تیز چلتی ہے', content: 'گھر میں ایک گھنٹہ جلد گزر جاتا ہے، مگر امتحان میں دس منٹ بھی پوری داستان بن جاتے ہیں۔', excerpt: 'وقت کا رویہ کمرہ بدلتے ہی بدل جاتا ہے۔', classification: 'shugh', province: 'khyber-pakhtunkhwa', city: 'پشاور', isTrending: false, isLocked: false, createdAt: '2026-11-18T09:05:00.000Z', commentCount: 26, voteScore: 76, tags: ['امتحان', 'وقت']
  },
  {
    id: 'post-entertainment-drama-teacup', authorId: 'user-chai-wala', roomId: 'entertainment', subcategoryId: 'dramas',
    title: 'ڈرامے میں چائے کا کپ بھی اداکار ہے', content: 'ہر اہم گفتگو میں ایک ہی کپ نظر آتا ہے۔ ناظرین نے اسے خاموش مگر مستقل کردار قرار دیا ہے۔', excerpt: 'کپ کم بولا، زیادہ نظر آیا۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T19:30:00.000Z', commentCount: 20, voteScore: 63, tags: ['ڈرامہ', 'چائے']
  },
  {
    id: 'post-entertainment-film-snacks', authorId: 'user-mohalla-khala', roomId: 'entertainment', subcategoryId: 'films',
    title: 'فلم شروع ہوئی، اسنیکس کا وقفہ پہلے آ گیا', content: 'فلم کے پہلے منظر سے پہلے اسنیکس کی پلیٹیں تقسیم ہو گئیں۔ دیکھنے سے زیادہ کھانے کی تیاری میں دلچسپی تھی۔', excerpt: 'فلم بعد میں، اسنیکس پہلے۔', classification: 'shugh', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-21T20:35:00.000Z', commentCount: 15, voteScore: 47, tags: ['فلم', 'اسنیکس']
  },
  {
    id: 'post-entertainment-cricket-commentary', authorId: 'user-bara-buzurg', roomId: 'entertainment', subcategoryId: 'cricket',
    title: 'کمنٹری سے پہلے گھر کی کمنٹری شروع', content: 'میچ شروع ہونے سے پہلے ہی گھر کے ماہرین نے پچ، موسم اور کپتان پر رائے دے دی۔ ریموٹ محفوظ رہا۔', excerpt: 'اصل میچ سے پہلے تجزیہ مکمل۔', classification: 'shugh', province: 'punjab', city: 'ملتان', isTrending: false, isLocked: false, createdAt: '2026-11-20T18:00:00.000Z', commentCount: 29, voteScore: 88, tags: ['کرکٹ', 'کمنٹری']
  },
  {
    id: 'post-entertainment-social-filter', authorId: 'user-neela-tota', roomId: 'entertainment', subcategoryId: 'social-media',
    title: 'فلٹر نے تصویر سے زیادہ اعتماد بدل دیا', content: 'تصویر میں صرف روشنی بدلی تھی، مگر سب نے پوچھا آج اتنا پراعتماد کیسے؟ ٹیکنالوجی خاموش مسکرا رہی تھی۔', excerpt: 'روشنی بدلی، سوالات بڑھ گئے۔', classification: 'shugh', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-18T16:40:00.000Z', commentCount: 18, voteScore: 54, tags: ['سوشل میڈیا', 'فلٹر']
  },
  {
    id: 'post-organizations-interview-water', authorId: 'user-zoya', roomId: 'organizations', subcategoryId: 'interviews',
    title: 'انٹرویو میں سب سے اہم سوال پانی کا تھا', content: 'خیالی انٹرویو میں امیدوار نے مشکل سوالات کے جواب دیے، مگر اصل سکون تب آیا جب پانی کا گلاس مل گیا۔', excerpt: 'اعتماد پانی کے گلاس سے واپس آیا۔', classification: 'shugh', province: 'punjab', city: 'لاہور', isTrending: false, isLocked: false, createdAt: '2026-11-22T10:55:00.000Z', commentCount: 13, voteScore: 42, tags: ['انٹرویو', 'نوکری']
  },
  {
    id: 'post-organizations-company-wifi', authorId: 'user-chai-wala', roomId: 'organizations', subcategoryId: 'companies',
    title: 'کمپنی کا وائی فائی صرف لنچ میں تیز ہوتا ہے', content: 'صبح فائل نہیں کھلی، لنچ کے وقت سب کچھ بجلی کی رفتار سے چلنے لگا۔ نیٹ ورک بھی کھانے کا شوقین نکلا۔', excerpt: 'لنچ بریک نے سگنل مضبوط کر دیا۔', classification: 'afwah', province: 'sindh', city: 'کراچی', isTrending: false, isLocked: false, createdAt: '2026-11-21T13:45:00.000Z', commentCount: 24, voteScore: 69, tags: ['کمپنی', 'وائی فائی']
  },
  {
    id: 'post-organizations-public-counter', authorId: 'user-silent-detective', roomId: 'organizations', subcategoryId: 'public-institutions',
    title: 'کاؤنٹر پر فارم سے پہلے چائے کا مشورہ', content: 'ایک خیالی دفتر میں کاؤنٹر والے نے کہا پہلے چائے پی لیں، فارم کہیں نہیں جا رہا۔ سب نے اسے بہترین رہنمائی مانا۔', excerpt: 'فارم اپنی جگہ، چائے اپنی جگہ۔', classification: 'shugh', province: 'khyber-pakhtunkhwa', city: 'پشاور', isTrending: false, isLocked: false, createdAt: '2026-11-19T10:30:00.000Z', commentCount: 11, voteScore: 35, tags: ['ادارہ', 'چائے']
  },
  {
    id: 'post-organizations-job-alert', authorId: 'user-bara-buzurg', roomId: 'organizations', subcategoryId: 'jobs',
    title: 'نوکری کا اشتہار پڑھ کر سب نے سی وی کھول لی', content: 'اشتہار میں تجربہ کم اور حوصلہ زیادہ مانگا گیا تھا۔ محلے کے تین لوگوں نے فوراً سی وی میں چائے کی مہارت بھی شامل کر دی۔', excerpt: 'سی وی میں چائے کی مہارت بھی اہم ہے۔', classification: 'shugh', province: 'islamabad', city: 'اسلام آباد', isTrending: false, isLocked: false, createdAt: '2026-11-18T08:00:00.000Z', commentCount: 16, voteScore: 49, tags: ['نوکری', 'سی وی']
  },
  {
    id: 'post-random-odd-alarm', authorId: 'user-mohalla-khala', roomId: 'random', subcategoryId: 'odd-events',
    title: 'الارم بند تھا پھر بھی وقت پر آنکھ کھل گئی', content: 'آج الارم نے چھٹی لی مگر آنکھ خود کھل گئی۔ اب سب سوچ رہے ہیں یہ عادت تھی یا اتفاق۔', excerpt: 'الارم خاموش، حیرت بیدار۔', classification: 'shugh', province: 'punjab', city: 'راولپنڈی', isTrending: false, isLocked: false, createdAt: '2026-11-22T05:35:00.000Z', commentCount: 22, voteScore: 66, tags: ['الارم', 'صبح']
  },
  {
    id: 'post-random-joke-forward', authorId: 'user-zoya', roomId: 'random', subcategoryId: 'jokes',
    title: 'لطیفہ بھیجنے والے نے خود وضاحت کر دی', content: 'پیغام کے آخر میں لکھا تھا اگر سمجھ نہ آئے تو دوبارہ پڑھیں۔ سب نے لطیفے سے زیادہ وضاحت پر غور کیا۔', excerpt: 'لطیفہ مختصر، وضاحت طویل۔', classification: 'shugh', province: 'sindh', city: 'حیدرآباد', isTrending: false, isLocked: false, createdAt: '2026-11-21T17:10:00.000Z', commentCount: 18, voteScore: 57, tags: ['لطیفہ', 'پیغام']
  },
  {
    id: 'post-random-life-laundry', authorId: 'user-neela-tota', roomId: 'random', subcategoryId: 'daily-life',
    title: 'کپڑے تہہ کرتے ہوئے پرانا نوٹ مل گیا', content: 'جیب سے ایک پرانا نوٹ نکلا اور پانچ منٹ کے لیے کپڑے تہہ کرنے کا کام یادوں کی نمائش بن گیا۔', excerpt: 'جیب چھوٹی، یادیں بڑی۔', classification: 'shugh', province: 'balochistan', city: 'کوئٹہ', isTrending: false, isLocked: false, createdAt: '2026-11-20T12:40:00.000Z', commentCount: 15, voteScore: 44, tags: ['روزمرہ', 'یادیں']
  },
  {
    id: 'post-random-question-spoon', authorId: 'user-chai-wala', roomId: 'random', subcategoryId: 'random-questions',
    title: 'چمچ دراز میں ہمیشہ الٹا کیوں ملتا ہے؟', content: 'یہ سوال آج کی مجلس میں اٹھا اور کسی کے پاس جواب نہیں تھا۔ البتہ سب نے دراز دوبارہ کھول کر تصدیق ضرور کی۔', excerpt: 'سوال بے مقصد تھا، تحقیق بہت سنجیدہ۔', classification: 'shugh', province: 'punjab', city: 'گوجرانوالہ', isTrending: false, isLocked: false, createdAt: '2026-11-19T15:25:00.000Z', commentCount: 27, voteScore: 83, tags: ['سوال', 'چمچ']
  },
  {
    id: 'post-random-interesting-shadow', authorId: 'user-silent-detective', roomId: 'random', subcategoryId: 'interesting-tales',
    title: 'سائے نے آج شکل بدلنے سے انکار کر دیا', content: 'شام کی روشنی میں سایہ بالکل سیدھا رہا۔ سب نے اسے آرام کا دن قرار دیا اور تصویر محفوظ کر لی۔', excerpt: 'سایہ بھی کبھی کبھی وقفہ لیتا ہے۔', classification: 'afwah', province: 'khyber-pakhtunkhwa', city: 'پشاور', isTrending: false, isLocked: false, createdAt: '2026-11-18T17:55:00.000Z', commentCount: 9, voteScore: 28, tags: ['عجیب', 'سایہ']
  }
];
