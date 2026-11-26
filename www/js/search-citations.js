// Citation search filters for named works and notes. IDs are stored on disk; append sources.
import { normalizeCompact, normalizeSpaced } from './normalize.js';
import { splitSenses } from './search-subject-usage.js';

export const SOURCE_VERSION = 1;
export const SOURCE_TAGS = [
  { key: 'source-burhan', label: 'برهان قاطع', names: ['برهان قاطع', 'برهان'] },
  { key: 'source-anandraj', label: 'آنندراج', names: ['آنندراج'] },
  { key: 'source-nazem', label: 'ناظم الاطباء', names: ['ناظم الاطباء', 'ناظم الاطبا', 'فرهنگ ناظم الاطباء'] },
  { key: 'source-montaha', label: 'منتهی الارب', names: ['منتهی الارب'] },
  { key: 'source-aqrab', label: 'اقرب الموارد', names: ['اقرب الموارد'] },
  { key: 'source-ghiyas', label: 'غیاث اللغات', names: ['غیاث اللغات', 'غیاث اللغة', 'غیاث'] },
  { key: 'source-rashidi', label: 'فرهنگ رشیدی', names: ['فرهنگ رشیدی', 'رشیدی'] },
  { key: 'source-jahangiri', label: 'فرهنگ جهانگیری', names: ['فرهنگ جهانگیری', 'جهانگیری'] },
  { key: 'source-anjoman', label: 'انجمن آرا', names: ['انجمن آرا', 'انجمن آرای ناصری'] },
  { key: 'source-nezam', label: 'فرهنگ نظام', names: ['فرهنگ نظام'] },
  { key: 'source-moein', label: 'فرهنگ معین', names: ['فرهنگ فارسی معین', 'فرهنگ معین'] },
  { key: 'source-dehar', label: 'دهار', names: ['دهار'] },
  { key: 'source-qamus-alam', label: 'قاموس الاعلام', names: ['قاموس الاعلام', 'قاموس الاعلام ترکی'] },
  { key: 'source-qamus-bible', label: 'قاموس کتاب مقدس', names: ['قاموس کتاب مقدس'] },
  { key: 'source-shoori', label: 'فرهنگ شعوری', names: ['شعوری', 'فرهنگ شعوری', 'لسان العجم شعوری'] },
  { key: 'source-author-notes', label: 'یادداشت مؤلف', names: ['یادداشت مؤلف', 'یادداشتهای مؤلف', 'یادداشت به خط مؤلف', 'یادداشت بخط مؤلف', 'یادداشت مرحوم دهخدا', 'یادداشت به خط مرحوم دهخدا', 'یادداشت بخط مرحوم دهخدا', 'یادداشت به خط دهخدا', 'یادداشت بخط دهخدا', 'یادداشت دهخدا', 'یادداشت لغت نامه'] },
  { key: 'source-geography-iran', label: 'فرهنگ جغرافیایی ایران', names: ['فرهنگ جغرافیایی ایران', 'فرهنگ جغرافیائی ایران', 'فرهنگجغرافیایی ایران', 'فرهنگ جغرافیای ایران'] },
  { key: 'source-taj-masader', label: 'تاج المصادر بیهقی', names: ['تاج المصادر بیهقی', 'تاج المصادربیهقی', 'تاج المصادر'] },
  { key: 'source-mohazzab', label: 'مهذب الاسماء', names: ['مهذب الاسماء'] },
  { key: 'source-matn-lugha', label: 'متن اللغة', names: ['متن اللغة', 'متن اللغه', 'معجم متن اللغة'] },
  { key: 'source-taj-arus', label: 'تاج العروس', names: ['تاج العروس'] },
  { key: 'source-monjed', label: 'المنجد', names: ['المنجد'] },
  { key: 'source-qatr-mohit', label: 'قطر المحیط', names: ['قطر المحیط', 'قطرالمحیط'] },
  { key: 'source-sharafnameh', label: 'شرفنامهٔ منیری', names: ['شرفنامه منیری', 'شرفنامه'] },
  { key: 'source-lisan-arab', label: 'لسان العرب', names: ['لسان العرب'] },
  { key: 'source-kashshaf', label: 'کشاف اصطلاحات الفنون', names: ['کشاف اصطلاحات الفنون'] },
  { key: 'source-makhzan', label: 'مخزن الادویه', names: ['مخزن الادویه', 'فهرست مخزن الادویه'] },
  { key: 'source-tohfeh', label: 'تحفهٔ حکیم مؤمن', names: ['تحفه حکیم مؤمن'] },
  { key: 'source-asadi', label: 'لغت فرس اسدی', names: ['لغت فرس اسدی', 'لغت فرس', 'فرهنگ اسدی', 'فرهنگ اسدی نخجوانی', 'لغت نامه اسدی'] },
  { key: 'source-asadi-notes', label: 'حاشیهٔ فرهنگ اسدی', names: ['حاشیه فرهنگ اسدی', 'حاشیه فرهنگ اسدی نخجوانی', 'حاشیه لغت فرس اسدی', 'حاشیه لغت فرس اسدی نخجوانی', 'حاشیه لغت نامه اسدی نخجوانی'] },
  { key: 'source-mojmal-lugha', label: 'مجمل اللغة', names: ['مجمل اللغة'] },
  { key: 'source-sehah-fors', label: 'صحاح الفرس', names: ['صحاح الفرس'] },
  { key: 'source-montakhab', label: 'منتخب اللغات', names: ['منتخب اللغات'] },
  { key: 'source-bahar-ajam', label: 'بهار عجم', names: ['بهار عجم', 'بهارعجم'] },
  { key: 'source-moayyed', label: 'مؤید الفضلاء', names: ['مؤید الفضلاء'] },
  { key: 'source-johnson', label: 'فرهنگ جانسون', names: ['فرهنگ جانسون'] },
  { key: 'source-owbahi', label: 'فرهنگ اوبهی', names: ['فرهنگ اوبهی', 'اوبهی'] },
  { key: 'source-majma-fors', label: 'مجمع الفرس سروری', names: ['مجمع الفرس', 'مجمعالفرس', 'مجمع الفرس سروری', 'مجمعالفرس سروری', 'فرهنگ سروری', 'سروری'] },
  { key: 'source-haft-qolzom', label: 'هفت قلزم', names: ['هفت قلزم'] },
  { key: 'source-mohit', label: 'محیط المحیط', names: ['محیط المحیط', 'محیطالمحیط'] },
  { key: 'source-majma-amthal', label: 'مجمع الامثال میدانی', names: ['مجمع الامثال میدانی', 'مجمع الامثال', 'مجمعالامثال', 'مجمعالامثال میدانی'] },
  { key: 'source-shams-lughat', label: 'شمس اللغات', names: ['شمس اللغات'] },
  { key: 'source-sorah', label: 'صراح اللغة', names: ['صراح اللغة', 'صراح اللغه', 'صراح'] },
  { key: 'source-kanz', label: 'کنز اللغات', names: ['کنز اللغات', 'کنزاللغات'] },
  { key: 'source-molakhkhas', label: 'ملخص اللغات', names: ['ملخص اللغات', 'ملخص اللغات حسن خطیب', 'ملخص اللغات حسن خطیب کرمانی'] },
  { key: 'source-steingass', label: 'فرهنگ استینگاس', names: ['فرهنگ استینگاس', 'استینگاس', 'اشتینگاس'] },
  { key: 'source-dozy', label: 'فرهنگ دزی', names: ['فرهنگ دزی', 'دزی'] },
  { key: 'source-zia', label: 'فرهنگ ضیاء', names: ['فرهنگ ضیاء', 'فرهنگ ضیا'] },
  { key: 'source-dastur-lugha', label: 'دستور اللغة', names: ['دستور اللغة', 'دستوراللغة'] },
  { key: 'source-kashf-lughat', label: 'کشف اللغات', names: ['کشف اللغات'] },
  { key: 'source-majma-khavas', label: 'مجمع الخواص', names: ['مجمع الخواص', 'مجمعالخواص'] },
  { key: 'source-shahnameh-shafaq', label: 'فرهنگ شاهنامهٔ شفق', names: ['فرهنگ شاهنامه شفق', 'فرهنگ شاهنامه رضازاده شفق'] },
  { key: 'source-wolff', label: 'فرهنگ ولف', names: ['فرهنگ ولف', 'فرهنگ لغات ولف', 'فهرست ولف', 'ولف'] },
  { key: 'source-philosophy-terms', label: 'فرهنگ اصطلاحات فلسفی', names: ['فرهنگ اصطلاحات فلسفی', 'فرهنگ لغات و اصطلاحات فلسفی', 'فرهنگ لغات و اصطلاحات فلسفی سجادی'] },
  { key: 'source-rational-sciences', label: 'فرهنگ علوم عقلی', names: ['فرهنگ علوم عقلی', 'فرهنگ علوم عقلی سجادی', 'فرهنگ علوم عقلی جعفر سجادی', 'فرهنگ علوم عقلی سیدجعفر سجادی', 'فرهنگ علوم عقلی تألیف سجادی', 'فرهنگ علوم عقلی تألیف سیدجعفر سجادی'] },
  { key: 'source-transmitted-sciences', label: 'فرهنگ علوم نقلی', names: ['فرهنگ علوم نقلی', 'فرهنگ علوم نقلی تألیف سجادی', 'فرهنگ علوم نقلی جعفر سجادی', 'فرهنگ علوم نقلی دکتر سجادی'] },
  { key: 'source-legal-dictionary', label: 'فرهنگ حقوقی', names: ['فرهنگ حقوقی', 'فرهنگ حقوقی تألیف جعفری لنگرودی', 'فرهنگ حقوقی جعفری لنگرودی'] },
  { key: 'source-colloquial-dictionary', label: 'فرهنگ لغات عامیانه', names: ['فرهنگ لغات عامیانه', 'فرهنگ لغات عامیانه جمال زاده', 'فرهنگ لغات عامیانه جمالزاده', 'فرهنگ عامیانه جمال زاده', 'فرهنگ عامیانه جمالزاده'] },
  { key: 'source-burhan-notes', label: 'حاشیهٔ برهان قاطع', names: ['حاشیه برهان قاطع', 'حاشیه برهان', 'حواشی برهان', 'حواشی برهان قاطع', 'حاشیه معین بر برهان قاطع', 'حاشیه دکتر معین بر برهان قاطع', 'حاشیه برهان قاطع معین'] },
  { key: 'source-aqrab-supplement', label: 'ذیل اقرب الموارد', names: ['ذیل اقرب الموارد'] },
  { key: 'source-bayhaqi-history', label: 'تاریخ بیهقی', names: ['تاریخ بیهقی'] },
  { key: 'source-kalila', label: 'کلیله و دمنه', names: ['کلیله و دمنه'] },
  { key: 'source-golestan', label: 'گلستان سعدی', names: ['گلستان سعدی', 'گلستان'] },
  { key: 'source-bustan', label: 'بوستان سعدی', names: ['بوستان سعدی', 'بوستان'] },
  { key: 'source-yamini', label: 'ترجمهٔ تاریخ یمینی', names: ['ترجمه تاریخ یمینی'] },
  { key: 'source-sistan', label: 'تاریخ سیستان', names: ['تاریخ سیستان'] },
  { key: 'source-vis-ramin', label: 'ویس و رامین', names: ['ویس و رامین'] },
  { key: 'source-habib-siyar', label: 'حبیب السیر', names: ['حبیب السیر'] },
  { key: 'source-jahangosha', label: 'جهانگشای جوینی', names: ['جهانگشای جوینی', 'تاریخ جهانگشای جوینی'] },
  { key: 'source-hodud', label: 'حدود العالم', names: ['حدود العالم', 'حدودالعالم'] },
  { key: 'source-qom-history', label: 'تاریخ قم', names: ['تاریخ قم'] },
  { key: 'source-samani', label: 'انساب سمعانی', names: ['انساب سمعانی', 'الانساب سمعانی'] },
  { key: 'source-zerekli', label: 'الاعلام زرکلی', names: ['الاعلام زرکلی', 'اعلام زرکلی'] },
  { key: 'source-mojmal-history', label: 'مجمل التواریخ و القصص', names: ['مجمل التواریخ و القصص', 'مجمل التواریخ والقصص', 'مجمل التواریخ'] },
  { key: 'source-garshasp', label: 'گرشاسب‌نامه', names: ['گرشاسب نامه', 'گرشاسبنامه'] },
  { key: 'source-nowruznameh', label: 'نوروزنامه', names: ['نوروزنامه'] },
  { key: 'source-sendbad', label: 'سندبادنامه', names: ['سندبادنامه'] },
  { key: 'source-farsnameh', label: 'فارسنامهٔ ابن بلخی', names: ['فارسنامه ابن بلخی', 'فارسنامه ابن البلخی'] },
  { key: 'source-iran-bastan', label: 'ایران باستان', names: ['ایران باستان', 'تاریخ ایران باستان'] },
  { key: 'source-tarikh-gozideh', label: 'تاریخ گزیده', names: ['تاریخ گزیده'] },
  { key: 'source-nozhat', label: 'نزهة القلوب', names: ['نزهة القلوب', 'نزهةالقلوب'] },
  { key: 'source-marzban', label: 'مرزبان‌نامه', names: ['مرزبان نامه', 'مرزباننامه'] },
  { key: 'source-kashf-zonun', label: 'کشف الظنون', names: ['کشف الظنون'] },
  { key: 'source-shahnameh', label: 'شاهنامه', names: ['شاهنامه'] },
  { key: 'source-mojam-boldan', label: 'معجم البلدان', names: ['معجم البلدان'] },
  { key: 'source-mojam-matbuat', label: 'معجم المطبوعات', names: ['معجم المطبوعات'] },
  { key: 'source-merat', label: 'مرآت البلدان', names: ['مرآت البلدان'] },
  { key: 'source-reyhanat', label: 'ریحانة الادب', names: ['ریحانة الادب'] },
  { key: 'source-tarifat', label: 'تعریفات جرجانی', names: ['تعریفات جرجانی', 'التعریفات جرجانی'] },
  { key: 'source-ekhtiarat', label: 'اختیارات بدیعی', names: ['اختیارات بدیعی'] },
  { key: 'source-zakhireh', label: 'ذخیرهٔ خوارزمشاهی', names: ['ذخیره خوارزمشاهی'] },
  { key: 'source-antaki', label: 'تذکرهٔ ضریر انطاکی', names: ['تذکره ضریر انطاکی', 'تذکره داود ضریر انطاکی'] },
  { key: 'source-moarrab', label: 'المعرب جوالیقی', names: ['المعرب جوالیقی'] },
  { key: 'source-sami', label: 'السامی فی الاسامی', names: ['السامی فی الاسامی', 'السامی'] },
  { key: 'source-zozani', label: 'مصادر زوزنی', names: ['مصادر زوزنی', 'المصادر زوزنی', 'المصادرزوزنی', 'مصادر اللغة زوزنی', 'مصادراللغة زوزنی'] },
  { key: 'source-nafisi', label: 'فرهنگ نفیسی', names: ['فرهنگ نفیسی'] },
  { key: 'source-amid', label: 'فرهنگ عمید', names: ['فرهنگ عمید'] },
  { key: 'source-larousse', label: 'لاروس', names: ['لاروس'] },
  { key: 'source-keyhan', label: 'جغرافیای سیاسی کیهان', names: ['جغرافیای سیاسی کیهان'] },
  { key: 'source-encyclopedia-persian', label: 'دائرة المعارف فارسی', names: ['دائرة المعارف فارسی', 'دایرة المعارف فارسی', 'دائرةالمعارف فارسی', 'دایرةالمعارف فارسی'] },
  { key: 'source-purdavud', label: 'فرهنگ ایران باستان', names: ['فرهنگ ایران باستان', 'فرهنگ ایران باستان پورداود', 'فرهنگ ایران باستان تألیف پورداود'] },
  { key: 'source-farsnameh-naseri', label: 'فارسنامهٔ ناصری', names: ['فارسنامه ناصری'] },
  { key: 'source-qabusnameh', label: 'قابوسنامه', names: ['قابوسنامه'] },
  { key: 'source-kimiya', label: 'کیمیای سعادت', names: ['کیمیای سعادت'] },
  { key: 'source-mozher', label: 'المزهر', names: ['المزهر'] },
  { key: 'source-mojam-vasit', label: 'معجم الوسیط', names: ['معجم الوسیط'] },
  { key: 'source-majma-fosaha', label: 'مجمع الفصحاء', names: ['مجمع الفصحاء', 'مجمعالفصحاء', 'مجمع الفصحا', 'مجمعالفصحا'] },
  { key: 'source-farhang-naseri', label: 'فرهنگ ناصری', names: ['فرهنگ ناصری'] },
  { key: 'source-ebrahim', label: 'فرهنگ میرزا ابراهیم', names: ['فرهنگ میرزا ابراهیم'] },
  { key: 'source-tabari-translation', label: 'ترجمهٔ تاریخ طبری', names: ['ترجمه تاریخ طبری', 'ترجمه تاریخ طبری بلعمی', 'ترجمه طبری بلعمی', 'تاریخ طبری ترجمه بلعمی', 'ترجمه طبری'] },
  { key: 'source-abolfotuh', label: 'تفسیر ابوالفتوح رازی', names: ['تفسیر ابوالفتوح رازی', 'تفسیر ابوالفتوح'] },
  { key: 'source-mojam-authors', label: 'معجم المؤلفین', names: ['معجم المؤلفین'] },
  { key: 'source-mojam-odaba', label: 'معجم الادباء', names: ['معجم الادباء'] },
  { key: 'source-lisan-mizan', label: 'لسان المیزان', names: ['لسان المیزان'] },
  { key: 'source-oyun', label: 'عیون الانباء', names: ['عیون الانباء'] },
  { key: 'source-lobab-albab', label: 'لباب الالباب', names: ['لباب الالباب'] },
  { key: 'source-tarjoman-quran', label: 'ترجمان القرآن', names: ['ترجمان القرآن', 'ترجمان القرآن جرجانی', 'ترجمان علامه جرجانی', 'ترجمان جرجانی ترتیب عادل بن علی', 'ترجمان القرآن ترتیب عادل بن علی'] },
  { key: 'source-amthal-hekam', label: 'امثال و حکم', names: ['امثال و حکم', 'امثال و حکم دهخدا'] },
  { key: 'source-quran', label: 'قرآن', names: ['قرآن'] },
  { key: 'source-tafhim', label: 'التفهیم', names: ['التفهیم'] },
  { key: 'source-bukhara', label: 'تاریخ بخارا', names: ['تاریخ بخارا', 'تاریخ بخارای نرشخی'] },
  { key: 'source-tabarestan', label: 'تاریخ طبرستان', names: ['تاریخ طبرستان'] },
  { key: 'source-bayhaq', label: 'تاریخ بیهق', names: ['تاریخ بیهق'] },
  { key: 'source-gorgan', label: 'تاریخ جرجان', names: ['تاریخ جرجان', 'تاریخ جرجان ابوالقاسم سهمی', 'تاریخ جرجان تألیف ابوالقاسم سهمی'] },
  { key: 'source-ghazani', label: 'تاریخ غازانی', names: ['تاریخ غازانی'] },
  { key: 'source-chahar-maqaleh', label: 'چهارمقاله', names: ['چهارمقاله', 'چهار مقاله'] },
  { key: 'source-asrar', label: 'اسرار التوحید', names: ['اسرار التوحید', 'اسرارالتوحید'] },
  { key: 'source-rahat', label: 'راحة الصدور راوندی', names: ['راحة الصدور راوندی', 'راحةالصدور راوندی'] },
  { key: 'source-zaria', label: 'الذریعه', names: ['الذریعه', 'ذریعه'] },
  { key: 'source-esabah', label: 'الاصابة', names: ['الاصابة'] },
  { key: 'source-marased', label: 'مراصد الاطلاع', names: ['مراصد الاطلاع', 'مراصدالاطلاع', 'مراصد'] },
  { key: 'source-lobab-ansab', label: 'لباب الانساب', names: ['لباب الانساب'] },
  { key: 'source-lobab-tahzib', label: 'اللباب فی تهذیب الانساب', names: ['اللباب فی تهذیب الانساب'] },
  { key: 'source-kanz-lugha', label: 'کنز اللغة', names: ['کنز اللغة', 'کنزاللغة'] },
];
const sourceNames = new Map();
for (let id = 0; id < SOURCE_TAGS.length; id++) {
  const source = SOURCE_TAGS[id];
  source.id = id;
  source.group = 'source';
  source.names = [...new Set(source.names.map((name) => normalizeSpaced(name)))];
  for (const name of source.names) sourceNames.set(name, id);
}

export const hasSourceFilters = (filters = {}) => SOURCE_TAGS.some((tag) => filters[tag.key] === 1 || filters[tag.key] === -1);

export const POET_VERSION = 1;
// Poet and book IDs occupy separate, stable offline catalogs.
export const POET_TAGS = [
  ['ferdowsi', 'فردوسی', 'شاهنامه'],
  ['nezami', 'نظامی گنجوی', 'نظامی'],
  ['khaqani', 'خاقانی'],
  ['saadi', 'سعدی', 'گلستان', 'گلستان سعدی', 'بوستان', 'بوستان سعدی'],
  ['naser-khosrow', 'ناصرخسرو', 'ناصر خسرو'],
  ['molavi', 'مولوی', 'مولانا', 'جلال‌الدین محمد بلخی', 'مثنوی', 'مثنوی معنوی'],
  ['farrokhi', 'فرخی سیستانی', 'فرخی'],
  ['manuchehri', 'منوچهری'],
  ['hafez', 'حافظ', 'حافظ شیرازی'],
  ['suzani', 'سوزنی', 'سوزنی سمرقندی'],
  ['asadi', 'اسدی طوسی', 'اسدی', 'گرشاسب‌نامه'],
  ['masud-saad', 'مسعود سعد سلمان', 'مسعودسعد', 'مسعود سعد', 'مسعود'],
  ['sanai', 'سنایی', 'سنائی'],
  ['rudaki', 'رودکی'],
  ['attar', 'عطار', 'عطار نیشابوری'],
  ['onsori', 'عنصری'],
  ['anvari', 'انوری'],
  ['fakhr-asad', 'فخرالدین اسعد گرگانی', 'فخرالدین اسعد', 'فخرالدین گرگانی', 'اسعد گرگانی', 'ویس و رامین', 'ویس ورامین'],
  ['saeb', 'صائب تبریزی', 'صائب', 'صایب', 'صایب تبریزی', 'میرزا صایب'],
  ['daqiqi', 'دقیقی'],
  ['owhadi', 'اوحدی', 'اوحدی مراغه‌ای'],
  ['abushakur', 'ابوشکور بلخی', 'ابوشکور', 'بوشکور', 'بوشکور بلخی'],
  ['ebn-yamin', 'ابن یمین'],
  ['shamsi', 'شمسی', 'شمسی یوسف و زلیخا'],
  ['monjik', 'منجیک ترمذی', 'منجیک'],
  ['kasai', 'کسایی مروزی', 'کسایی'],
  ['amir-khosrow', 'امیرخسرو دهلوی', 'امیرخسرو', 'میرخسرو'],
  ['nezam-qari', 'نظام قاری'],
  ['labibi', 'لبیبی'],
  ['zohuri', 'ظهوری', 'نورالدین ظهوری', 'ظهوری ترشیزی'],
  ['moezzi', 'امیرمعزی', 'امیر معزی', 'معزی', 'میرمعزی'],
  ['asjadi', 'عسجدی'],
  ['jami', 'جامی'],
  ['salman', 'سلمان ساوجی', 'سلمان', 'جمال الدین سلمان'],
  ['kamal-esmail', 'کمال‌الدین اسماعیل', 'کمال اسماعیل', 'کمال الدین اسماعیل', 'خلاق المعانی'],
  ['boshagh', 'بسحاق اطعمه', 'بسحاق', 'ابواسحاق اطعمه'],
  ['qatran', 'قطران تبریزی', 'قطران'],
  ['qaani', 'قاآنی', 'قاآنی شیرازی', 'قاانی'],
  ['tasir', 'محسن تأثیر', 'محسن تاثیر', 'تاثیر'],
  ['abulfaraj', 'ابوالفرج رونی'],
  ['toghra', 'طغرا', 'ملاطغرا', 'ملا طغرا'],
  ['khosravi', 'خسروی', 'خسروی سرخسی'],
  ['zahir', 'ظهیر فاریابی', 'ظهیرالدین فاریابی', 'ظهیر'],
  ['taleb', 'طالب آملی', 'طالب آملی', 'طالب'],
  ['tayyan', 'طیان', 'طیان مرغزی'],
  ['adib-saber', 'ادیب صابر'],
  ['khayyam', 'خیام', 'عمر خیام'],
  ['omareh', 'عماره مروزی', 'عماره'],
  ['jabali', 'عبدالواسع جبلی'],
  ['hasan-ghaznavi', 'سیدحسن غزنوی', 'سید حسن غزنوی'],
  ['mojir', 'مجیر بیلقانی', 'مجیرالدین بیلقانی'],
  ['vahshi', 'وحشی بافقی', 'وحشی'],
  ['seyf', 'سیف اسفرنگی', 'سیف اسفرنگ'],
  ['kalim', 'کلیم', 'ابوطالب کلیم', 'طالب کلیم'],
  ['azraqi', 'ازرقی'],
  ['khosravani', 'ابوطاهر خسروانی', 'خسروانی'],
  ['abu-hanifeh', 'ابوحنیفه اسکافی', 'بوحنیفه اسکافی'],
  ['shams-fakhri', 'شمس فخری'],
  ['abulabbas', 'ابوالعباس', 'ابوالعباس عباسی'],
  ['valeh', 'واله هروی', 'درویش واله هروی', 'واله'],
  ['shahid', 'شهید بلخی', 'شهید'],
  ['shaker', 'شاکر بخاری'],
  ['orfi', 'عرفی شیرازی', 'عرفی'],
  ['katebi', 'کاتبی', 'کاتبی ترشیزی'],
  ['aghaji', 'آغاجی'],
  ['faralavi', 'فرالاوی'],
  ['jamal', 'جمال‌الدین عبدالرزاق', 'جمال الدین اصفهانی'],
  ['baqer', 'باقر کاشی'],
  ['ashraf', 'محمدسعید اشرف', 'محمد سعید اشرف', 'سعید اشرف', 'اشرف'],
  ['shafi-asar', 'شفیع اثر', 'اثر'],
  ['mokhles', 'مخلص کاشی'],
  ['vahid', 'طاهر وحید', 'میرزا طاهر وحید', 'وحید'],
  ['bahrami', 'بهرامی', 'بهرامی سرخسی'],
  ['marufi', 'معروفی', 'معروفی بلخی'],
  ['maktabi', 'مکتبی'],
  ['nezari', 'نزاری قهستانی', 'نزاری'],
  ['emadi', 'عمادی شهریاری', 'عمادی'],
  ['mokhtari', 'عثمان مختاری', 'مختاری غزنوی', 'مختاری'],
  ['salim', 'محمدقلی سلیم', 'سلیم'],
  ['lamei', 'لامعی', 'لامعی گرگانی'],
  ['asir-akhsikati', 'اثیر اخسیکتی', 'اثیرالدین اخسیکتی', 'اخسیکتی'],
  ['sanjar', 'سنجر کاشی'],
  ['khaju', 'خواجوی کرمانی', 'خواجو', 'خواجو کرمانی'],
  ['baba-taher', 'باباطاهر', 'بابا طاهر', 'باباطاهر عریان'],
  ['bahar', 'ملک‌الشعرا بهار', 'ملک الشعرا بهار', 'بهار'],
  ['mir-nejat', 'میرنجات'],
  ['zeynabi', 'زینبی'],
  ['amaq', 'عمعق بخاری', 'عمعق', 'عمعق بخارایی'],
  ['khaffaf', 'خفاف'],
  ['bidel', 'بیدل', 'میرزا بیدل'],
  ['vatvat', 'رشید وطواط', 'وطواط'],
  ['zolali', 'زلالی', 'حکیم زلالی'],
  ['ali-khorasani', 'علی خراسانی'],
  ['shabestari', 'شبستری'],
  ['danesh', 'دانش', 'میرزا رضی دانش'],
  ['vesal', 'وصال'],
  ['razi', 'رضی‌الدین نیشابوری', 'رضی نیشابوری'],
  ['obeyd', 'عبید زاکانی'],
  ['seyfi', 'سیفی'],
  ['masih', 'مسیح کاشی'],
  ['salek', 'سالک یزدی'],
  ['kamal-khojandi', 'کمال خجندی'],
  ['qari-dahr', 'قریع‌الدهر', 'قریعالدهر'],
  ['asir-omani', 'اثیر اومانی', 'اثیرالدین اومانی'],
  ['ghazayeri', 'غضایری', 'غضایری رازی'],
  ['hakkak', 'حکاک'],
  ['purya', 'پوریای ولی'],
  ['shafai', 'شفایی'],
  ['sharaf', 'شرف شفروه', 'شرف الدین شفروه'],
  ['iraj', 'ایرج میرزا', 'ایرج'],
  ['rafi', 'رفیع‌الدین لنبانی', 'رفیع لنبانی'],
  ['ansari', 'خواجه عبدالله انصاری', 'خواجه عبداﷲ انصاری'],
  ['sanai-kashani', 'حسین ثنایی'],
  ['naziri', 'نظیری', 'نظیری نیشابوری'],
  ['hatef', 'هاتف اصفهانی', 'هاتف'],
  ['yaghma', 'یغما', 'یغمای جندقی'],
  ['bahai', 'شیخ بهایی', 'بهایی'],
  ['bulmasal', 'بوالمثل', 'ابوالمثل'],
  ['majd', 'مجد همگر'],
  ['ali', 'نعمت‌خان عالی', 'نعمت خان عالی', 'عالی'],
  ['hasan-motakallem', 'حسن متکلم'],
  ['bashshar', 'بشار مرغزی'],
  ['khojasteh', 'خجسته'],
  ['fowqi', 'فوقی یزدی', 'ملافوقی یزدی', 'ملا فوقی یزدی'],
  ['fetrat', 'فطرت'],
  ['shams-tabasi', 'شمس طبسی'],
  ['hatefi', 'هاتفی'],
  ['yusef-aruzi', 'یوسف عروضی'],
  ['asir', 'اسیر'],
  ['shani', 'شانی تکلو'],
  ['ormozdi', 'اورمزدی'],
  ['najibi', 'نجیبی'],
  ['ruhi', 'روحی ولوالجی'],
  ['qasem', 'قاسم مشهدی', 'ملاقاسم مشهدی'],
  ['asefi', 'آصفی', 'خواجه آصفی'],
  ['abu-moayyad', 'ابوالمؤید بلخی', 'ابوالموید', 'ابوالموید بلخی'],
  ['khatiri', 'خطیری'],
  ['vaez', 'واعظ قزوینی'],
  ['sheybani', 'شیبانی'],
  ['ghani', 'غنی', 'طاهر غنی', 'ملاطاهر غنی', 'ملا طاهر غنی'],
  ['dehkhoda', 'دهخدا'],
  ['sepahani', 'سپاهانی'],
  ['bushoyb', 'بوشعیب'],
  ['parvin', 'پروین اعتصامی'],
  ['farrokhi-yazdi', 'فرخی یزدی'],
  ['shahriyar', 'شهریار'],
  ['nima', 'نیما یوشیج', 'نیما'],
  ['pur-baha', 'پوربهای جامی'],
  ['maghrebi', 'مغربی'],
  ['asiri', 'اسیری لاهیجی', 'اسیر لاهیجی'],
  ['mofid', 'مفید بلخی', 'ملامفید بلخی'],
  ['rashidi', 'رشیدی سمرقندی', 'رشیدی'],
  ['seraj', 'سراج المحققین'],
  ['baba-faghani', 'بابافغانی', 'بابا فغانی', 'فغانی شیرازی'],
  ['ali-shatranji', 'علی شطرنجی'],
  ['zaratosht', 'زراتشت بهرام'],
  ['qomri', 'سراج‌الدین قمری'],
  ['hendushah', 'هندوشاه نخجوانی'],
  ['qodsi', 'قدسی'],
  ['badr-chachi', 'بدر چاچی'],
  ['qabul', 'قبول', 'میرزا عبدالغنی قبول'],
  ['salek-qazvini', 'سالک قزوینی'],
  ['taher-fazl', 'طاهر فضل'],
  ['emami', 'امامی هروی'],
  ['esmail-ima', 'اسماعیل ایما'],
  ['sheykh-arefin', 'شیخ العارفین'],
  ['yahya-kashi', 'یحیی کاشی'],
  ['omidi', 'امیدی'],
  ['hayati', 'حیاتی گیلانی'],
  ['badr-jajarmi', 'بدر جاجرمی'],
  ['manteqi', 'منطقی رازی', 'منطقی'],
  ['khan-arezu', 'خان آرزو'],
  ['mir-yahya', 'میر یحیی شیرازی', 'میریحیی شیرازی'],
  ['mozafari', 'مظفری'],
  ['khales', 'خالص', 'خان خالص', 'سیدحسین خالص'],
  ['makki', 'مکی طولانی'],
  ['ali-qort', 'علی قرط اندکانی', 'علی قرط'],
  ['showkat', 'شوکت', 'محمداسحاق شوکت'],
  ['adib-pishavari', 'ادیب پیشاوری'],
  ['nasira', 'نصیرای بدخشانی', 'ابونصر نصیرای بدخشانی'],
  ['taqavi', 'سیدنصرالله تقوی', 'حاج سیدنصراﷲ تقوی'],
  ['homam', 'همام تبریزی'],
  ['farqadi', 'فرقدی'],
  ['abul-maali', 'ابوالمعالی رازی'],
  ['mir-nazmi', 'میرنظمی'],
  ['tanha', 'تنها'],
  ['kamali', 'کمالی'],
  ['nazem', 'ناظم هروی'],
  ['mohtasham', 'محتشم'],
  ['bokhari', 'بخاری'],
  ['mansur', 'منصور شیرازی'],
  ['raji', 'سراج‌الدین راجی'],
  ['azari', 'آذری', 'شیخ آذری'],
  ['najib', 'نجیب جرفادقانی'],
  ['falaki', 'فلکی شروانی', 'فلکی'],
  ['ghavvas', 'غواص'],
  ['naser-ali', 'ناصرعلی'],
  ['abul-maani', 'ابوالمعانی'],
  ['abu-solayk', 'ابوسلیک گرگانی'],
  ['moshfeqi', 'مشفقی', 'مشفقی تاجیکستانی'],
  ['latifi', 'لطیفی'],
  ['mir-hasan', 'میرحسن دهلوی'],
  ['helali', 'هلالی استرآبادی', 'هلالی'],
  ['firuz', 'فیروز مشرقی'],
  ['monir', 'منیر'],
  ['joveyni', 'جوینی'],
  ['vazeh', 'واضح', 'ارادت‌خان واضح'],
  ['hedayat', 'هدایت'],
  ['amid', 'عمید لوبکی'],
  ['abu-asem', 'ابوعاصم'],
  ['motanabbi', 'متنبی'],
  ['jowhari', 'جوهری هروی'],
  ['nezami-aruzi', 'نظامی عروضی'],
  ['adib', 'ادیب'],
  ['zeynati', 'زینتی'],
  ['eraqi', 'عراقی'],
  ['zaki', 'زکی ندیم'],
  ['rayej', 'رایج'],
  ['amir-hoseyni', 'امیرحسینی سادات'],
  ['forughi', 'فروغی بسطامی'],
  ['qevami', 'قوامی رازی'],
].map(([key, label, ...names], id) => ({ key: `poet-${key}`, label, id, group: 'poet',
  names: [...new Set([label, ...names].map(normalizeSpaced))] }));
const poetNames = new Map(POET_TAGS.flatMap((tag) => tag.names.map((name) => [normalizeCompact(name), tag.id])));
export const hasPoetFilters = (filters = {}) => POET_TAGS.some((tag) => filters[tag.key] === 1 || filters[tag.key] === -1);

function referencePoets(reference) {
  const label = normalizeSpaced(reference).replace(/^(?:منسوب به|از) +/, '');
  const exact = poetNames.get(normalizeCompact(label));
  if (exact !== undefined) return [exact];
  for (let at = label.lastIndexOf(' '); at > 0; at = label.lastIndexOf(' ', at - 1)) {
    const poet = poetNames.get(normalizeCompact(label.slice(0, at)));
    if (poet === undefined) continue;
    const tail = label.slice(at + 1);
    if (referenceSources(tail).length || /^(?:از (?:یادداشت|ارمغان)|دیوان|یادداشت|ایضا|الحاقی|بوستان|گلستان|طیبات|بدایع|خواتیم|صاحبیه|غزلیات|هزلیات|ترجیعات|رباعیات|مفردات|مثنوی|کلیات شمس|تحفه ?العراقین|گرشاسب ?نامه|ویس|یوسف|هفت پیکر|خسرو و شیرین|اسرارنامه|منطق الطیر|حدیقه|مخزن الاسرار|لیلی و مجنون|اسکندرنامه|شرفنامه|اقبالنامه)(?= |$)|^(?:\d|[جصچ](?=\d| |$))/.test(tail)) return [poet];
    if (tail.startsWith('و ')) {
      const rest = referencePoets(tail.slice(2));
      if (rest.length) return [poet, ...rest];
    }
  }
  const plain = label.replace(/^(?:خواجه|حکیم|میرزا|ملا) +/, '');
  return plain !== label ? referencePoets(plain) : [];
}

// The citation markup identifies quoted work, including prose by a poet. Names
// mentioned elsewhere in a definition do not create poet tags.
export function readPoets(body) {
  const ids = new Set();
  for (const match of body.matchAll(/\x02([^\x03]{1,300})\x03/g)) {
    for (const field of match[1].split(/[،,؛;]/)) for (const id of referencePoets(field)) ids.add(id);
  }
  return [...ids].sort((a, b) => a - b);
}

export function poetOwners(body, senses = splitSenses(body)) {
  return citationOwners(body, senses, readPoets);
}

export function poetryLines(body) {
  const lines = body.replace(/\x01/g, '\n\x01').split('\n').filter((line) => line.trim())
    .map((text) => ({ text, verse: false, citation: /^\x02[^\x03]*\x03[\s.]*$/.test(text) }));
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].citation) continue;
    const reference = lines[i].text.slice(1, lines[i].text.indexOf('\x03'));
    if (/[:：]\s*$/.test(reference) || /^(?:\d|ق م$|ه ق$|ه ش$)/.test(normalizeSpaced(reference))) continue;
    let from = i;
    while (from > 0) {
      const line = lines[from - 1];
      if (line.verse || line.citation || /[\x01-\x04؛]|[:：]\s*$|\.\s+\S|^\s*[(\d۰-۹]/.test(line.text) || line.text.length > 140) break;
      from--;
    }
    // Verse is normally stored as pairs of hemistichs. A dangling introductory
    // description remains a paragraph, and a lone short prose citation stays prose.
    if ((i - from) % 2) from++;
    for (let j = from; j < i; j++) lines[j].verse = true;
  }
  return lines;
}

// Accept explicit references and bibliography suffixes, not arbitrary mentions in
// prose. The unmodified citation stays in the entry; aliases affect metadata only.
function referenceSources(reference) {
  const label = normalizeSpaced(reference).replace(/^(?:به نقل از|نقل از|از روی|رجوع به|از) ?/, '');
  const exact = sourceNames.get(label);
  if (exact !== undefined) return [exact];
  // Longest known title first, so a title containing «و» is not split apart.
  // Lookup work depends on the reference length, not the size of the catalog.
  for (let at = label.lastIndexOf(' '); at > 0; at = label.lastIndexOf(' ', at - 1)) {
    const source = sourceNames.get(label.slice(0, at));
    if (source === undefined) continue;
    const tail = label.slice(at + 1);
    if (/^(?:\d|(?:ج|ص|چ|ورق)(?=\d| |$)|(?:جلد|صفحه|چاپ|ذیل|ماده|ایضا|همانجا|همان|خطی|نسخه|بخش)(?= |$))/.test(tail)) return [source];
    if (/^(?:و |از)/.test(tail)) {
      const rest = referenceSources(tail.replace(/^و /, ''));
      if (rest.length) return [source, ...rest];
    }
  }
  return [];
}

export function readSources(body) {
  const ids = new Set();
  for (const match of body.matchAll(/\(([^()\n]{1,300})\)|\x02([^\x03]{1,300})\x03/g)) {
    for (const field of (match[1] || match[2]).split(/[،,؛;]/)) {
      const found = referenceSources(field);
      for (const id of found.length ? found : field.split(' و ').flatMap(referenceSources)) ids.add(id);
    }
  }
  return [...ids].sort((a, b) => a - b);
}

// Owner 0 is the entry; positive owners are phrase ID + 1. Unindexed compounds
// retain owner -1 so their citations never become sources of the parent headword.
export function sourceOwners(body, senses = splitSenses(body)) {
  return citationOwners(body, senses, readSources);
}

function citationOwners(body, senses, read) {
  const owners = new Map();
  for (const sense of senses) {
    const ids = read(body.slice(sense.start, sense.end));
    if (!ids.length) continue;
    if (!owners.has(sense.phrase)) owners.set(sense.phrase, new Set());
    for (const id of ids) owners.get(sense.phrase).add(id);
  }
  return owners;
}

// One file per source: varint count followed by sorted, delta-varint owner IDs.
// Entry owners precede phrase owners (entry count + phrase ID).
export function decodeSourceOwners(bytes, ownerCount, expectedCount) {
  let at = 0;
  const read = () => {
    let value = 0;
    for (let shift = 0; shift <= 28 && at < bytes.length; shift += 7) {
      const byte = bytes[at++];
      value += (byte & 127) * 2 ** shift;
      if (!(byte & 128)) return value;
    }
    return NaN;
  };
  const count = read();
  if (!Number.isInteger(count) || count !== expectedCount || count > ownerCount) return null;
  const owners = new Uint32Array(count);
  let owner = 0;
  for (let i = 0; i < count; i++) {
    const delta = read();
    if (!Number.isInteger(delta) || i > 0 && delta === 0) return null;
    owner += delta;
    if (owner >= ownerCount) return null;
    owners[i] = owner;
  }
  return at === bytes.length ? owners : null;
}

export function planSourceFilters(postings, filters, ownerCount, mode = 'any', catalog = SOURCE_TAGS) {
  const selected = catalog.filter((tag) => filters[tag.key] === 1);
  const allowed = new Uint8Array(ownerCount).fill(selected.length ? 0 : 1);
  for (const tag of selected) {
    for (const owner of postings.get(tag.id)) {
      if (mode === 'all') allowed[owner]++;
      else allowed[owner] = 1;
    }
  }
  if (mode === 'all' && selected.length) {
    for (let owner = 0; owner < ownerCount; owner++) allowed[owner] = allowed[owner] === selected.length ? 1 : 0;
  }
  for (const tag of catalog) {
    if (filters[tag.key] === -1) for (const owner of postings.get(tag.id)) allowed[owner] = 0;
  }
  return allowed;
}
