/* نظام إدارة مكتب المشاريع (PMO) — يعمل بلا أدوات بناء، على GitHub Pages أو Firebase Hosting */
(() => {
'use strict';
const CFG = window.PMO_CONFIG || {};
const LOGO_L = CFG.logoLight || CFG.logo || '';
/* رقم الإصدار: يُرفع مع كل تحديث، ويُحدَّث معه رقم الإصدار في روابط index.html */
const APP_VERSION = '1.31.1';
const CHANGELOG = [
  {v: '1.31.1', d: '2027-01-02', items: ['بوابة الجمعية: الضغط على أي بند في «المطلوب منكم حسب الموعد» يفتح تفاصيله (سجل التسليم وزر الرفع، أو بطاقة المهمة)', 'صفحة «المهام المطلوبة» تعرض المهام والتسليمات المطلوبة معاً، فيفتح «الكل» القائمة كاملة']},
  {v: '1.31.0', d: '2027-01-02', items: ['بوابة الجمعية بمؤثرات جديدة: خلفية شفقية متحركة للترحيب، ظهور اسم الجمعية كلمة بكلمة، إضاءة البطاقات من موضع المؤشر، شعاع يدور حول «خطوتكم التالية» وزر لامع، حلقة إنجاز متدرجة، نبض المرحلة الحالية، أرقام عدّ تنازلي منزلقة، شارات مائلة ثلاثية الأبعاد، ومؤشر ينزلق في القائمة الجانبية']},
  {v: '1.30.0', d: '2026-12-31', items: ['زر «بيانات التسجيل» في سجل الجمعيات: ينشئ للجمعية كلمة مرور مؤقتة خاصة بها وينسخ بيانات الدخول مرتبة (الجمعية، الممثل، البريد، كلمة المرور، رابط الدخول، تنبيه التغيير) مع إرسال عبر واتساب', 'تغيير كلمة المرور من «ملفي» لكل المستخدمين، وتنبيه في بوابة الجمعية لتغيير الكلمة المؤقتة']},
  {v: '1.29.6', d: '2026-12-31', items: ['الجوال: إصلاح تمدد الشريط العلوي في الصفحات قصيرة المحتوى']},
  {v: '1.29.5', d: '2026-12-31', items: ['الجوال: توسيط اسم البوابة مع الشعار في الشريط العلوي']},
  {v: '1.29.4', d: '2026-12-30', items: ['دعوة تقييم الورشة تظهر للجمعيات التي حضرتها فقط حسب سجل الحضور']},
  {v: '1.29.3', d: '2026-12-30', items: ['نافذة تقييم الفعالية تعرض كل الجمعيات المقيِّمة بدرجاتها وتعليقاتها، مع التصفية بالدرجة، وقائمة الجمعيات التي حضرت ولم تقيّم بعد']},
  {v: '1.29.2', d: '2026-12-30', items: ['سجل الجمعيات: تصفية وترتيب حسب الحسابات المفعّلة وغير المفعّلة، مع عدد كل منهما']},
  {v: '1.29.1', d: '2026-12-30', items: ['النظرة العامة في تحليلات المنافسات تعرض النسب المئوية بجانب الأعداد', 'إصلاح ظهور التلميح مكرراً فوق الأعمدة']},
  {v: '1.29.0', d: '2026-12-30', items: ['تحليلات المنافسات بتصميم جديد: فلاتر موحّدة (الفترة، المنطقة، النشاط، الجهة، قيمة الكراسة، المطابق لاهتماماتي) ورسوم تفاعلية تصفّي بالنقر', 'قسم السوق: خريطة حرارية للمناطق والأنشطة، وأكبر الجهات، واتجاه النشر الأسبوعي، وأيام النشر، ومدة الطرح', 'قسم المنافسة والترسية: شدة المنافسة حسب النشاط، وأكثر الشركات فوزاً ونسبة فوزها، وتشتت الأسعار وهامش أقل عرضين، وملف لكل جهة', 'قسم أداء فريقنا: قمع المتابعات ونسبة الفوز وأسباب عدم الترسية ومقارنة عروضنا بالفائز', 'تصدير التحليلات تقرير PDF بهوية الجهة وملف Excel، وملخص أسبوعي للسوق في رسائل البريد وتليجرام']},
  {v: '1.28.1', d: '2026-12-30', items: ['بطاقة «مادة معرفية» تشمل المراجع التي يضيفها مدير البرنامج لكل مرحلة', 'إصلاح خطأ عند حفظ بطاقة بعد معاينتها']},
  {v: '1.28.0', d: '2026-12-30', items: ['نافذة منبثقة لبوابة الجمعيات يديرها مدير المشروع: شرائح تظهر عند الدخول أو بعد ساعة من آخر ظهور، بثماني أنواع من البطاقات (مهمة، مادة معرفية، إعلان فعالية، عدّ تنازلي، تذكير بالتسليمات، رسالة بصورة وزر، فيديو، تهنئة وإنجازات)، مع الاستهداف حسب المرحلة أو الجمعية وفترة العرض والترتيب والمعاينة']},
  {v: '1.27.0', d: '2026-12-30', items: ['بطاقة «الحضور» في بوابة الجمعية تفتح سجل الحضور: الفعاليات التي حضرتها الجمعية والتي تغيبت عنها، ونسبة الحضور مقابل المطلوب، وعدد الفعاليات اللازمة لبلوغه، والفعاليات القادمة']},
  {v: '1.26.3', d: '2026-12-29', items: ['تقويم الجمعية المستفيدة يعرض الورش واللقاءات والاستضافات والقياسات المتاحة لمرحلتها، وبدايات مراحل المشروع']},
  {v: '1.26.2', d: '2026-12-29', items: ['تنظيم قسم «يظهر لـ» في الثيمات: بطاقات اختيار مرتبة مع بحث وعدّاد وتحديد الكل، وعدد مستخدمي كل جهة، وتنبيه لمن هو مرتبط بثيم آخر']},
  {v: '1.26.1', d: '2026-12-29', items: ['رابط دخول الجمعيات ونموذج التسجيل يظهران بهوية الجهة صاحبة المشروع من أول لحظة، دون ظهور هوية الشركة قبلها']},
  {v: '1.26.0', d: '2026-12-29', items: ['تقليل استهلاك قاعدة البيانات: تخزين محلي يجعل إعادة تحميل الصفحة تقرأ المتغيّر فقط، وتحميل سجل التغييرات وسلة المحذوفات وسجل البريد عند فتحها فقط']},
  {v: '1.25.0', d: '2026-12-29', items: ['تنبيهات المنافسات عبر تليجرام: ربط الحساب ببوت @ContractAwardBot بضغطة، ووصول التنبيهات نفسها بنفس التوقيت والشروط، مع مفتاح تفعيل وإيقاف وإلغاء الربط']},
  {v: '1.24.1', d: '2026-12-29', items: ['تنبيهات المنافسات: مفتاح لتفعيل الإرسال إلى البريد أو إيقافه مع بقاء الإشعارات داخل المنصة، وزر الرسالة التجريبية لمدير مكتب المشاريع فقط']},
  {v: '1.24.0', d: '2026-12-29', items: ['رسائل تنبيهات المنافسات بهوية المستخدم: شعار الثيم الذي يراه وألوانه، أو هوية المنصة لمن ليس له ثيم']},
  {v: '1.23.1', d: '2026-12-29', items: ['رفع التسليمات: تُحفظ الملفات الجديدة في Google Drive حساب contract.data.sa@gmail.com']},
  {v: '1.23.0', d: '2026-12-28', items: ['تنبيهات المنافسات: تكرار البريد (فوري أو يومي أو أسبوعي) مع اختيار يوم ووقت الإرسال، وإشعار داخل المنصة بعدّاد على تبويب المنافسات، ورسالة واتساب جاهزة', 'شروط مطابقة جديدة: الجهات الحكومية وقيمة الكراسة، ومعاينة فورية لأقرب المنافسات المطابقة', 'تنبيه بنتائج ترسية المنافسات المتابَعة، وسجل الرسائل المرسلة، وزر «أرسل لي رسالة تجريبية»']},
  {v: '1.22.2', d: '2026-12-28', items: ['عناوين الأقسام: الأيقونة ملاصقة للعنوان، والعدادات والأزرار في الطرف المقابل، وأيقونة مناسبة لكل عنوان قسم']},
  {v: '1.22.1', d: '2026-12-28', items: ['محاذاة موحّدة: أزرار الإجراءات في الجداول على خط واحد، وأرقام بطاقات المؤشرات تصطف أفقياً حتى لو التفّ العنوان']},
  {v: '1.22.0', d: '2026-12-28', items: ['سجل التسليم: مراجعة مطابقة التسليم (مطابق/غير مطابق) مع الملاحظات وإعادته للجمعية، وكل الملفات والقرارات والرسائل محفوظة في سجل واحد داخل التسليم', 'المحادثة: محادثة محفوظة بين كل جمعية وفريق البرنامج (مدير المشروع والمستشار)، تظهر في بوابة الجمعية وصفحة الجمعية، ويطّلع عليها مدير مكتب المشاريع']},
  {v: '1.21.1', d: '2026-12-28', items: ['تسليمات الجمعيات: حذف التسليم بالكامل (لكل الجمعيات مع ملفاتها المسلَّمة) لمدير مكتب المشاريع فقط، وينقل إلى سلة المحذوفات مع إمكانية التراجع']},
  {v: '1.21.0', d: '2026-12-26', items: ['التنبيهات: زر في الشريط العلوي بجانب البحث مع عدد التنبيهات العالية', 'تبويب «الإعدادات» يجمع المستخدمين والثيمات وسلة المحذوفات', 'المنافسات: شريط البحث والتصفية في «نتائج الترسية» مرتب ومناسب للجوال']},
  {v: '1.20.3', d: '2026-12-25', items: ['حساب المستشار: اسم النظام في القائمة الجانبية «بوابة المستشار | Consultant Portal»']},
  {v: '1.20.2', d: '2026-12-25', items: ['نافذة متابعة المنافسة: زر «عرض التفاصيل» يعرض كامل بيانات المنافسة داخل النافذة، وزر لفتحها في منصة اعتماد']},
  {v: '1.20.1', d: '2026-12-25', items: ['المنافسات: صندوق تنبيهات البريد يمتد على العرض كاملاً، وقوائم الأنشطة والمناطق ونوع المنافسة بارتفاع متساوٍ']},
  {v: '1.20.0', d: '2026-12-25', items: ['قسم «المنافسات» داخل المنصة لمدير المكتب ومديري المشاريع والمستشارين والجمعيات المستفيدة: منافسات اعتماد المفتوحة مع بحث وفلاتر متعددة الاختيار وعداد تنازلي حي', 'متابعة المنافسات كفريق: حالة لكل منافسة (نتابعها، ندرسها، نجهّز العرض، قدّمنا، رُسيت، لم تُرسَ) ومسؤول وملاحظات، ولوحة سحب وإفلات، وكل جمعية ترى متابعاتها فقط', 'تحليلات المنافسات ونتائج الترسية (الموردون الفائزون وقيم الترسية وعدد المتقدمين)', 'إضافة مواعيد المنافسات إلى Google وOutlook أو ملف تقويم، وتظهر مواعيد المنافسات المتابعة في تقويم المنصة', 'تنبيهات البريد اليومية بالمنافسات المطابقة لاهتمامات كل مستخدم وتذكير قبل آخر موعد', 'المنافسة التي تُرسى يمكن تحويلها إلى مشروع بضغطة (لمدير المكتب)']},
  {v: '1.19.2', d: '2026-12-25', items: ['تبويب الجمعيات المستفيدة: تصميم جديد لمسار التصفية (أيقونة لكل مرحلة ونسبة الانتقال بينها ونسبة تحقيق المستهدف)، وبطاقات المجالات بأيقوناتها وحصتها، وبطاقات القياس القبلي والبعدي مع مقدار التحسن']},
  {v: '1.19.1', d: '2026-12-25', items: ['واجهة المستشار تظهر بهوية (ثيم) المشروع: الشعار والألوان، وتتغير عند التبديل بين مشاريعه']},
  {v: '1.19.0', d: '2026-12-25', items: ['دور «مستشار»: واجهة خاصة فيها الجمعيات المستفيدة فقط لمشاريعه، يطلب التسليمات ويقبلها أو يعيدها بملاحظات، ويرفع المراجع ويدير القياسات', 'طلبات التسليم: إرفاق مستندات (نماذج وقوالب وأدلة) تصل للجمعيات مع الطلب، من نموذج الطلب أو من نافذة تفاصيل التسليم', 'اختبارات القياس بالدرجات: اختيار من متعدد ومقياس متدرج ونعم/لا وأسئلة نصية، تجيب عنها الجمعية من بوابتها، ويرصد المستشار الدرجات ويعتمدها مدير المشروع، ثم تظهر الدرجة والملاحظات للجمعية', 'المراجع العلمية للمراحل: ملفات وروابط يرفقها مدير المشروع أو المستشار لكل مرحلة، وتظهر للجمعيات في مكتبة التعلّم']},
  {v: '1.18.4', d: '2026-12-23', items: ['بطاقة الترحيب: الجزء العلوي بلون الثيم الأساسي فقط، بلا تدرجات']},
  {v: '1.18.3', d: '2026-12-23', items: ['ملفي: يعرض البريد الإلكتروني والصلاحية، وحقل جديد «المنصب الحالي» يظهر تحت اسمك في القائمة الجانبية']},
  {v: '1.18.2', d: '2026-12-23', items: ['الثيمات: كتابة رمز اللون (Hex) مباشرة بجانب منتقي الألوان، وإصلاح خروج أسماء المشاريع الطويلة من بطاقة الثيم']},
  {v: '1.18.1', d: '2026-12-23', items: ['بطاقات المشاريع تتمدد لتملأ العرض: بطاقة واحدة تأخذ العرض كاملاً وتعرض معلومات إضافية، ويتقاسم العرض كلما زاد عدد المشاريع']},
  {v: '1.18.0', d: '2026-12-23', items: ['تبويب المشاريع: بطاقات للمشاريع متجاورة في الأعلى مع حلقة الإنجاز (والمخطط)، وتتوسع البطاقة عند الضغط لتعرض كامل بيانات المشروع واختصارات تبويباته، ثم قائمة القرارات المنتظرة أسفلها', 'زر للتبديل بين عرض البطاقات والجدول']},
  {v: '1.17.0', d: '2026-12-23', items: ['الثيمات: مكانان لرفع الشعار، شعار للخلفية الفاتحة (الشهادات والطباعة) وشعار للخلفية الغامقة (القائمة الجانبية وصفحات الدخول والتسجيل)، مع معاينة لكل منهما']},
  {v: '1.16.2', d: '2026-12-22', items: ['شهادات الإتمام: زر «معاينة» يعرض الشهادة كما ستظهر للجمعية قبل اعتمادها، مع أزرار الاعتماد والرفض داخل المعاينة، وزر «عرض» للشهادات المعتمدة']},
  {v: '1.16.1', d: '2026-12-22', items: ['نوافذ التأكيد: زر الموافقة يحمل اسم الإجراء الفعلي (إرسال الطلب، اعتماد وإصدار، إعادة التفعيل…) بدل «حذف»']},
  {v: '1.16.0', d: '2026-12-22', items: ['شهادة الإتمام: تطلبها الجمعية من بوابتها ويعتمدها مدير المشروع فيصدر لها رقم فريد، وتظهر في الشهادة شعار الجهة حسب الثيم واسم المعتمِد', 'تبويب الجمعيات المستفيدة: قسم «شهادات الإتمام» لاعتماد الطلبات والتحقق من صحة أي شهادة برقمها', 'التقويم: الضغط على بند تسليم ينقلك إلى تبويب الجمعيات المستفيدة (أو الجهات الشريكة) ويفتح تفاصيل التسليم مباشرة']},
  {v: '1.15.1', d: '2026-12-22', items: ['تسليمات الجمعيات: الضغط على أي تسليم مطلوب يفتح نافذة بتفاصيله: الوصف، والموعد، وإحصاءات الحالة، وحالة كل جمعية مع معاينة ملفها وملاحظاتها، والقبول أو الإعادة مباشرة، ونسخ تذكير للمتأخرين']},
  {v: '1.15.0', d: '2026-12-22', items: ['بوابة الجمعية: شريط متحرك في الأعلى يعرض المرحلة التي وصلت لها الجمعية وأهم أخبارها، مع خط تقدم في المراحل', 'حركة وحياة أكثر: خلفية متحركة وجزيئات طافية في بطاقة الترحيب، ووميض للخطوة التالية، ونبض للمرحلة الحالية، وظهور الأقسام عند التمرير، وتأثيرات تفاعلية للمؤشرات والشارات']},
  {v: '1.14.2', d: '2026-12-22', items: ['معاينة الملفات المسلّمة في نافذة منبثقة داخل المنصة (ملفات Drive وDocs والمجلدات وPDF والصور)، مع فتحها في تبويب جديد أو تحميلها عند الحاجة']},
  {v: '1.14.1', d: '2026-12-22', items: ['تفعيل الرفع المباشر للتسليمات إلى Google Drive']},
  {v: '1.14.0', d: '2026-12-22', items: ['رفع التسليمات مباشرة إلى Google Drive: تختار الجهة الملف من جهازها فيُحفظ في مجلد المشروع ثم مجلد الجهة، مع جدول «سجل التسليمات» لكل مشروع (يعمل بعد ربط سكربت drive-upload.gs)']},
  {v: '1.13.0', d: '2026-12-21', items: ['بوابة الجمعيات الجديدة: صفحة دخول خاصة بثيم المشروع وحركات هادئة، ولوحة تقدم في البرنامج، ولوحة مؤشرات، و«خطوتكم التالية»', 'مكتبة تعلّم لكل مرحلة مع علامة القراءة، و12 شارة إنجاز باحتفال عند الحصول عليها، وشهادة إتمام PDF عند التخرج', 'الفعاليات: الوقت والمكان ورابط الحضور، مع عدّ تنازلي وإضافة لتقويم الجوال، واستبيان رضا بعد كل ورشة يظهر متوسطه لمدير المشروع', 'إعلانات مدير البرنامج للجمعيات (للجميع أو لمرحلة محددة)، ورابط دخول الجمعيات من تبويب الجمعيات المستفيدة']},
  {v: '1.12.1', d: '2026-12-21', items: ['البوابة المعرفية: «تحميل» يبدأ تنزيل الملف مباشرة دون فتح نافذة أو تبويب جديد']},
  {v: '1.12.0', d: '2026-12-21', items: ['تبويب «البوابة المعرفية» للجميع: أرشيف 216 مستنداً من مجلد Google Drive بحث فوري، تصنيف حسب التخصص، النوع والحجم، روابط اطلاع وتحميل مباشر، المفضلة، وبطاقة نبذة لكل مستند مع معاينة']},
  {v: '1.11.4', d: '2026-12-20', items: ['صفحة الجمعية: كل تسليم يُفتح بالضغط عليه ويعرض الملفات المسلّمة برابط «فتح الملف» وتاريخ التسليم والمراجعة وملاحظات الجمعية والمراجع، حتى بعد القبول']},
  {v: '1.11.3', d: '2026-12-20', items: ['مدير مكتب المشاريع يظهر ضمن خيارات «الفريق والجمعيات المشاركة» ليُضاف لفريق المشروع وتُسند إليه المهام']},
  {v: '1.11.2', d: '2026-12-20', items: ['استيراد Excel: عمود «تاريخ الاكتمال» للمهام المكتملة، والبريد غير المسجل في المنصة يظهر نصاً بدل أن تبقى المهمة بلا مسؤول']},
  {v: '1.11.1', d: '2026-12-19', items: ['طلب تسليم من الجمعيات: خيار «كل الجمعيات في المشروع» لإرسال تسليم عام لجميع الجمعيات دفعة واحدة، مع تأكيد قبل الإرسال']},
  {v: '1.11.0', d: '2026-12-19', items: ['ثيم المشروع (لمدير مكتب المشاريع): زر «ثيم المشروع» داخل كل مشروع يطبّق ثيماً على المشروع كاملاً، فيظهر تلقائياً على رابط التسجيل وللجمعيات المسجلة ولمدير المشروع والمديرين المشاركين', 'تعديل الثيم يُحدِّث كل المشاريع التي تستخدمه، وصفحة الثيمات تعرض المشاريع المرتبطة بكل ثيم']},
  {v: '1.10.1', d: '2026-12-19', items: ['نموذج تسجيل الجمعيات يحفظ ما كُتب تلقائياً على الجهاز، ويستعيده عند العودة للصفحة، ويُمسح بعد الإرسال']},
  {v: '1.10.0', d: '2026-12-19', items: ['بطاقة تفاصيل لكل مهمة تُفتح بالضغط عليها، وفيها تغيير الحالة والتعديل والتذكير والفتح في المشروع والحذف', 'الضغط على يوم في التقويم يعرض بنوده في لوحة كبيرة، والضغط على البند ينقلك إليه مباشرة ويفتح بطاقة المهمة', 'المهام تظهر في التقويم بلون خاص', 'أداة «التقويم» داخل كل مشروع، ويمكن تفعيلها أو إخفاؤها من «تخصيص الأدوات»', 'بطاقة ترحيب عند الدخول بلوحة مصغرة: المشاريع والمهام والمتأخرات والتنبيهات والاستحقاقات القريبة']},
  {v: '1.9.0', d: '2026-12-17', items: ['مؤشر اتصال بجانب كل اسم في تبويب المستخدمين: دائرة خضراء لمن يستخدم المنصة الآن وحمراء لغير المتصل، مع وقت آخر ظهور عند الوقوف عليها']},
  {v: '1.8.2', d: '2026-12-17', items: ['خانة «الدور في المشروع» أصبحت قائمة تعرض كل الأدوار دائماً، مع خيار «دور آخر…» لكتابة دور جديد']},
  {v: '1.8.1', d: '2026-12-17', items: ['التواريخ والأرقام في النماذج تظهر بالأرقام الإنجليزية دائماً حتى لو كانت لغة المتصفح عربية، مع زر تقويم بجانب كل تاريخ']},
  {v: '1.8.0', d: '2026-12-17', items: ['مديرون مشاركون لكل مشروع بصلاحيات مدير المشروع كاملة، يحددهم مدير المكتب أو مدير المشروع']},
  {v: '1.7.1', d: '2026-12-17', items: ['تحديد دور كل شخص داخل فريق المشروع (مثل محلل أعمال أو قائد الفريق التقني)، ويظهر بجانب اسمه عند الإسناد']},
  {v: '1.7.0', d: '2026-12-17', items: ['تخصيص أدوات كل مشروع (التبويبات الظاهرة وأسماؤها) لمدير المكتب، مع قوالب جاهزة', 'استيراد Excel يشمل كل عناصر المشروع: المخاطر والإجراءات والمؤشرات وحزم العمل وجدول التقارير والإطار المنطقي والاجتماعات والجهات الشريكة وروابط الملفات والأدوات المفعّلة']},
  {v: '1.6.2', d: '2026-12-17', items: ['إشعار القبول نص جاهز يُرسل عبر الواتساب أو البريد أو يُنسخ، ويُفتح تلقائياً عند تفعيل حساب جديد', 'إخفاء زر الإشعار عن حسابك أنت']},
  {v: '1.6.1', d: '2026-12-17', items: ['«إيقاف الحساب» بدل الحذف: المستخدم الموقوف لا يستطيع الدخول ولا يُعاد إنشاء حسابه تلقائياً، مع زر إعادة التفعيل والحذف النهائي']},
  {v: '1.6.0', d: '2026-12-17', items: ['إشعار القبول بالبريد عبر Firebase (إضافة Trigger Email)، مع حالة الإرسال وزر إعادة الإرسال في صفحة المستخدمين']},
  {v: '1.5.2', d: '2026-12-17', items: ['الثيم المخصّص يظهر فوراً عند فتح المنصة، دون ظهور الألوان الأصلية لثوانٍ']},
  {v: '1.5.1', d: '2026-12-17', items: ['شعار الثيم يظهر نسخة بيضاء تلقائية بلا صندوق على القائمة الداكنة، مع خيار البطاقة البيضاء أو الشعار كما هو']},
  {v: '1.5.0', d: '2026-12-17', items: ['الثيمات: شعار وألوان خاصة بجهة أو مستخدمين محددين، تُستخرج الألوان من الشعار تلقائياً', 'إشعار قبول بالبريد للحساب الجديد عند تفعيله', 'رقم الإصدار وسجل التحديثات لمدير مكتب المشاريع فقط', 'إزالة بريدين من قائمة مدراء المكتب التلقائية']},
  {v: '1.4.1', d: '2026-12-16', items: ['التاريخ الميلادي والهجري والساعة في صف واحد أعلى الصفحة بدل القائمة الجانبية', 'سلة المحذوفات تظهر لمدير مكتب المشاريع فقط']},
  {v: '1.4.0', d: '2026-12-16', items: ['سلة المحذوفات: كل ما يُحذف يُنقل إليها ويمكن استعادته خلال 30 يوماً، والمشروع يُستعاد بكل بنوده', 'زر «تراجع» يظهر بعد حذف أي عنصر لإلغاء الحذف فوراً', 'تنزيل تقارير الحالة بصيغة PDF مباشرة', 'أرشيف الإصدارات: فتح أي إصدار سابق من هذه النافذة', 'ساعات عمل كل مستخدم خلال اليوم بمخطط بياني في صفحة المستخدمين (لمدير المكتب)']},
  {v: '1.3.0', d: '2026-12-16', items: ['روابط الملفات والمستندات في بطاقة المهمة (رابط أو أكثر)، وتظهر تحت اسم المهمة في الخطة وقائمة المهام ولوحة كانبان وبوابة الجهات', 'التاريخ والوقت أعلى بطاقة المستخدم: اليوم والشهر كتابة، والتاريخ الميلادي، والتاريخ الهجري، والساعة بالثواني']},
  {v: '1.2.4', d: '2026-12-16', items: ['ترتيب منطقة الشعار في القائمة الجانبية، ومحاذاة الاسم الإنجليزي ليطابق عرض الاسم العربي']},
  {v: '1.2.3', d: '2026-12-16', items: ['الضغط على أي تنبيه ينقلك إلى موضعه داخل المشروع مباشرة ويُبرزه: المهمة في مرحلتها، أو الخطر، أو الإجراء، أو التقرير، أو الفعالية، أو التسليم', 'أرقام بطاقات لوحة المؤشرات تعود لحجمها الكامل دائماً بعد حركة العدّاد']},
  {v: '1.2.2', d: '2026-12-15', items: ['إصلاح: مدير المشروع لا يرى مهام مشروعه بعد تغيير مدير المشروع', 'إصلاح تلقائي لصلاحيات بنود المشاريع عند دخول مدير المكتب', 'إصلاح: الأرقام صغيرة في بطاقات لوحة المؤشرات عند أول تحميل']},
  {v: '1.2.1', d: '2026-12-15', items: ['مدير المشروع يرى المشاريع التي يديرها أو هو عضو فيها فقط، ومدير المكتب والإدارة العليا يريان كل المشاريع']},
  {v: '1.2.0', d: '2026-12-15', items: ['شعار بلا خلفية بيضاء في القائمة الجانبية وصفحة الدخول', 'اسم المنصة: منصة إدارة المشاريع | Project Management Platform', 'رقم الإصدار وسجل التحديثات (هذه النافذة)', 'أيقونات وأرقام أكبر في الصف العلوي من لوحة المؤشرات', 'تحميل التحديثات الجديدة تلقائياً دون الحاجة إلى Ctrl+Shift+R']},
  {v: '1.1.0', d: '', items: ['بوابة خاصة للجهات الشريكة والجمعيات المستفيدة مع رفع التسليمات', 'إنشاء حساب للجمعية تلقائياً عند قبول تسجيلها', 'قسم مجمّع لتسليمات الجمعيات وتسميات عربية في سجل التغييرات', 'أيقونات خطية وحركات للبطاقات والتبويبات', 'أدوات القرار: قائمة القرارات، مصفوفة المحفظة، عبء الفريق، المهام المعطِّلة، محاكي ماذا لو، الـ14 يوماً، مسودة التقرير، اتجاه الصحة', 'استيراد المشاريع ومراحلها ومهامها من Excel', 'صورة مصغرة عند مشاركة رابط المنصة']},
  {v: '1.0.0', d: '', items: ['إطلاق المنصة: المشاريع والمراحل والمهام والمخاطر والإجراءات وتقارير الحالة', 'لوحة المؤشرات والملخص التنفيذي والتنبيهات والتوصيات الاستباقية', 'مخطط جانت ولوحة كانبان والتقويم والبحث السريع Ctrl+K', 'سجل الجمعيات والحضور والاجتماعات والتصدير إلى Excel وPDF']}
];
function showChangelog() {
  openModal(`<h3>سجل التحديثات</h3><p class="muted" style="margin-top:0">الإصدار الحالي <b dir="ltr">v${APP_VERSION}</b></p>
  <p class="muted clog-help">لفتح إصدار سابق اضغط «فتح هذا الإصدار»؛ يُفتح في تبويب جديد على البيانات نفسها، وفيه زر للعودة إلى الإصدار الحالي.</p>
  <div class="clog">${CHANGELOG.map((c, k) => `<section${k === 0 ? ' class="cur"' : ''}><h4><span class="tag${k === 0 ? ' gold' : ''}" dir="ltr">v${c.v}</span>${c.d ? ` <small class="muted">${fmtD(c.d)}</small>` : ''}${k === 0 ? ' <small class="c-green">الحالي</small>' : `<a class="btn sm clog-open" href="v/${esc(c.v)}/" target="_blank" rel="noopener">فتح هذا الإصدار</a>`}</h4><ul>${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>`).join('')}</div>
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`, null, true);
}
const TH = Object.assign({svAmber:-5, svRed:-15, cpiAmber:0.95, cpiRed:0.85, endingSoonDays:14, staleDays:14}, CFG.thresholds || {});
const CUR = CFG.currency || 'ر.س';
const SDK = CFG.firebaseSdkVersion || '10.14.1';

/* ---------- أدوات عامة ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
const pad = n => String(n).padStart(2, '0');
const dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const todayStr = () => dstr(today());
const parseD = s => { if (!s) return null; const [y, m, d] = String(s).slice(0, 10).split('-').map(Number); return y ? new Date(y, m - 1, d) : null; };
const addDays = (s, n) => { const d = parseD(s) || today(); d.setDate(d.getDate() + n); return dstr(d); };
const diffDays = (a, b) => Math.round((parseD(a) - parseD(b)) / 86400000);
const fmtD = s => { const d = parseD(s); return d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : '—'; };
const localDate = iso => { if (!iso) return ''; const d = new Date(iso); return isNaN(d) ? String(iso).slice(0, 10) : dstr(d); };
const num = n => Math.round(Number(n) || 0).toLocaleString('en-US');
const money = n => `${num(n)} ${CUR}`;
const pct = n => `\u2066${Math.round(Number(n) || 0)}%\u2069`;
const signed = n => `\u2066${n > 0 ? '+' : ''}${Math.round(n)}\u2069`;
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const nowISO = () => new Date().toISOString();
const clean = o => JSON.parse(JSON.stringify(o));

/* ---------- التسميات ---------- */
const ROLES = {pmo:'مدير مكتب المشاريع', pm:'مدير مشروع', member:'عضو فريق', partner:'جهة شريكة', assoc:'جمعية مستفيدة', exec:'الإدارة العليا', consultant:'مستشار', pending:'بانتظار التفعيل', disabled:'حساب موقوف'};
const PHASES = {init:'البدء', plan:'التخطيط', exec:'التنفيذ', close:'الإغلاق'};
const PST = {active:'نشط', hold:'متوقف', done:'مكتمل', cancelled:'ملغى'};
const TST = {todo:'لم تبدأ', doing:'قيد التنفيذ', blocked:'متعثرة', done:'مكتملة'};
const AST = {open:'مفتوح', done:'منجز'};
const RST = {open:'مفتوح', closed:'مغلق'};
const RTYPE = {risk:'خطر', issue:'قضية'};
const PRI = {high:'عالية', medium:'متوسطة', low:'منخفضة'};
const RAG = {green:'على المسار', amber:'يحتاج انتباه', red:'متعثر', hold:'متوقف', done:'مكتمل'};
const RTYPES = {weekly:'أسبوعي', monthly:'شهري'};
const PHST = {todo:'لم تبدأ', doing:'جارية', done:'مكتملة'};
const WPST = {todo:'لم تبدأ', doing:'جارية', done:'مكتملة'};
const OST = {registered:'مسجلة', accepted:'مقبولة', foundation:'التأسيس المعرفي', enablement:'البناء والتمكين', application:'التطبيق العملي', graduated:'متخرجة', excluded:'مستبعدة / منسحبة'};
const ORDER = ['registered', 'accepted', 'foundation', 'enablement', 'application', 'graduated'];
const EVT = {workshop:'ورشة', hosting:'استضافة', meeting:'لقاء', measure:'قياس'};
const EVST = {planned:'مجدولة', done:'منفذة', cancelled:'ملغاة'};
const DST = {todo:'لم يبدأ', doing:'قيد الإعداد', done:'مُسلّم'};
const PRIORITY_FIELDS = CFG.priorityFields || ['الصحة', 'التقنية', 'الثقافة', 'السياحة', 'البيئة', 'الترفيه', 'الرياضة'];
const FIELDS = [...PRIORITY_FIELDS, 'الخدمات الاجتماعية', 'التعليم والتدريب', 'الأسرة والطفولة', 'الإسكان والتنمية', 'الدعوة والإرشاد', 'أخرى'];
const LV = {high:'red', medium:'amber', low:'green'};
const CHILD = ['meetings', 'tasks', 'risks', 'actions', 'reports', 'wps', 'indicators', 'events', 'orgs', 'deliverables', 'logframe', 'snapshots', 'requests', 'submissions'];
const PARTNER_COLS = ['tasks', 'actions', 'requests', 'submissions'];
const REQST = {open: 'مطلوب', submitted: 'بانتظار المراجعة', accepted: 'مقبول', returned: 'معاد للتعديل'};
const SUBST = {submitted: 'بانتظار المراجعة', accepted: 'مقبول', returned: 'معاد للتعديل'};
const AP_COLS = ['announcements', 'popups', 'feedback', 'assocprog', 'certs', 'assessments', 'assessresp', 'stagerefs', 'chats', 'reqmsgs'];
const TN_COLS = ['tendertrack', 'tprefs'];
const COLS = ['users', 'projects', ...CHILD, 'logs', 'registrations', 'trash', 'activity', 'themes', 'mail', ...AP_COLS, ...TN_COLS];
const MTYPE = {team:'اجتماع الفريق', steering:'لجنة التوجيه', partner:'مع الجهة الشريكة', other:'أخرى'};
const COLL = {tendertrack:'متابعة منافسة', tprefs:'تفضيلات تنبيهات المنافسات', themes:'ثيم', requests:'تسليم مطلوب', submissions:'تسليم', projects:'مشروع', tasks:'مهمة', risks:'خطر / قضية', actions:'إجراء', reports:'تقرير حالة', wps:'حزمة عمل', indicators:'مؤشر', events:'فعالية', orgs:'جمعية', deliverables:'تقرير مجدول', logframe:'الإطار المنطقي', meetings:'اجتماع', users:'مستخدم'};
const KEYL = {status:'الحالة', progress:'الإنجاز', title:'العنوان', name:'الاسم', dueDate:'الاستحقاق', startDate:'البداية', endDate:'النهاية', assigneeId:'المسؤول', ownerId:'المسؤول', managerId:'مدير المشروع', memberIds:'الفريق', stage:'المرحلة', note:'ملاحظات', notes:'ملاحظات', phaseId:'المرحلة', role:'الدور', achieved:'المحقق', target:'المستهدف', attended:'الحضور', invited:'المدعوون', attendees:'الحاضرون', date:'التاريخ', due:'موعد التسليم', mitigation:'خطة المعالجة', probability:'الاحتمال', impact:'الأثر', knowPre:'المعرفي القبلي', knowPost:'المعرفي البعدي', readyPre:'الجاهزية القبلي', readyPost:'الجاهزية البعدي', unitDone:'الوحدة', sessionDone:'الجلسة', offerSubmitted:'العرض', awarded:'الترسية', budget:'الميزانية', spent:'المصروف', phases:'المراحل', milestone:'معلم', weight:'الوزن', link:'الرابط', regOpen:'التسجيل العام', phone:'الجوال', coManagerIds: 'المديرون المشاركون', teamRoles: 'أدوار الفريق', tools: 'أدوات المشروع', calTool: 'تقويم المشروع', labels: 'أسماء التبويبات', links: 'روابط الملفات', foundationDone:'أتمت التأسيس', accountEmail:'بريد حساب الجمعية', invitedAt:'تاريخ الدعوة', attN:'فعاليات مدعوة إليها', attA:'فعاليات حضرتها', org:'الجهة', details:'التفاصيل', link:'الرابط', reviewNote:'ملاحظة المراجعة', field:'المجال', city:'المحافظة', contactName:'الممثل', email:'البريد', regNo:'رقم الترخيص', opportunity:'المنافسة', docsLink:'رابط المستندات', type:'النوع', presenter:'المقدم', source:'المصدر', code:'الرمز', description:'الوصف', sponsor:'الجهة الراعية', priority:'الأولوية'};
const opts = o => Object.entries(o);

/* ---------- الحالة ---------- */
const S = {
  mode: CFG.firebase && CFG.firebase.apiKey ? 'firebase' : 'demo',
  me: null, ready: false, loaded: new Set(), srv: new Set(), pub: {},
  data: Object.fromEntries(COLS.map(c => [c, []])),
  ui: {ptab: 'overview'}
};

/* ---------- الصلاحيات ---------- */
const role = () => (S.me && S.me.role) || '';
const isPMO = () => role() === 'pmo';
const isStaff = () => ['pmo', 'pm', 'exec'].includes(role());
const seesAll = () => ['pmo', 'exec'].includes(role());
const canCreateProject = () => isPMO();
const coMgr = p => (p && p.coManagerIds) || [];
const canManage = p => !!p && (isPMO() || (role() === 'pm' && p.managerId === S.me.id) || (['pm', 'member'].includes(role()) && coMgr(p).includes(S.me.id)));
const canUpdateOwn = (item, key) => !!item && role() !== 'exec' && (item[key] === S.me.id || ((role() === 'partner' || role() === 'assoc') && !!item.org && item.org === (S.me.org || '').trim()));
const canWork = p => !!p && (canManage(p) || (role() === 'member' && (p.memberIds || []).includes(S.me.id)));
const projAccess = p => [...new Set([p.managerId, ...coMgr(p), ...(p.memberIds || [])].filter(Boolean))];

/* ---------- البيانات المرئية ---------- */
const visibleProjects = () => seesAll() ? S.data.projects : role() === 'pm' ? S.data.projects.filter(p => p.managerId === S.me.id || (p.memberIds || []).includes(S.me.id)) : role() === 'assoc' ? S.data.projects.filter(p => p.id === S.me.projectId) : S.data.projects.filter(p => (p.memberIds || []).includes(S.me.id));
const visibleIds = () => new Set(visibleProjects().map(p => p.id));
const isPartner = () => role() === 'partner' || role() === 'assoc';
const isAssoc = () => role() === 'assoc';
const canTenders = () => ['pmo', 'pm', 'assoc', 'consultant'].includes(role());
const myOrg = () => (S.me && S.me.org || '').trim();
const vis = col => { const ids = visibleIds(); const l = S.data[col].filter(x => ids.has(x.projectId)); if (!isPartner()) return l; if (PARTNER_COLS.includes(col)) return l.filter(x => x.org && x.org === myOrg()); if (col === 'orgs' && isAssoc()) return l.filter(x => x.id === S.me.orgRef); return []; };
const assocNames = pid => new Set(S.data.orgs.filter(o => !pid || o.projectId === pid).map(o => o.name.trim()));
const partnerOrgs = () => [...new Set([...S.data.users.filter(u => u.role === 'partner' && u.org).map(u => u.org.trim()), ...S.data.tasks.map(t => t.org), ...S.data.actions.map(a => a.org), ...S.data.requests.map(r => r.org)].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ar'));
const canPartnerEdit = x => isPartner() && !!x && !!x.org && x.org === myOrg();
const proj = id => S.data.projects.find(p => p.id === id);
const user = id => S.data.users.find(u => u.id === id);
const userName = id => !id ? '—' : String(id).startsWith('n:') ? String(id).slice(2) : (user(id) || {}).name || '—';
const teamRole = (p, id) => ((p && p.teamRoles) || {})[id] || (p && id === p.managerId ? 'مدير المشروع' : coMgr(p).includes(id) ? 'مدير مشارك' : '');
const teamOpts = (p, cur) => { const ids = projAccess(p); if (cur && !ids.includes(cur)) ids.push(cur); return ids.map(id => { const r = teamRole(p, id); return [id, userName(id) + (r ? ' — ' + r : '')]; }); };
const tasksOf = pid => S.data.tasks.filter(t => t.projectId === pid);
const risksOf = pid => S.data.risks.filter(t => t.projectId === pid);
const actionsOf = pid => S.data.actions.filter(t => t.projectId === pid);
const of = col => pid => S.data[col].filter(x => x.projectId === pid);
const orgsOf = of('orgs'), eventsOf = of('events'), indsOf = of('indicators'), delsOf = of('deliverables'), wpsOf = of('wps'), lfOf = of('logframe');
const rank = o => ORDER.indexOf(o.stage);
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const AUTO = {
  reg: ['عدد الجمعيات المسجلة', pid => orgsOf(pid).length],
  acc: ['المقبولة فأعلى', pid => orgsOf(pid).filter(o => rank(o) >= 1).length],
  fdone: ['أتمت التأسيس', pid => orgsOf(pid).filter(o => o.foundationDone || rank(o) >= 3).length],
  enb: ['انتقلت للتمكين', pid => orgsOf(pid).filter(o => rank(o) >= 3).length],
  app: ['انتقلت للتطبيق', pid => orgsOf(pid).filter(o => rank(o) >= 4).length],
  grad: ['المتخرجة', pid => orgsOf(pid).filter(o => rank(o) >= 5).length],
  ws: ['الورش المنفذة', pid => eventsOf(pid).filter(e => e.type === 'workshop' && e.status === 'done').length],
  att: ['متوسط الحضور في الفعاليات المنفذة', pid => { const ev = eventsOf(pid).filter(e => e.status === 'done' && +e.invited > 0); const inv = ev.reduce((a, e) => a + +e.invited, 0); return inv ? Math.round(ev.reduce((a, e) => a + +e.attended, 0) / inv * 100) : 0; }],
  units: ['وحدات الإسناد المؤسسة', pid => orgsOf(pid).filter(o => o.unitDone).length],
  sessions: ['الجلسات الاستشارية المنفذة', pid => orgsOf(pid).filter(o => o.sessionDone).length],
  offers: ['الجمعيات المقدِّمة لعروض', pid => orgsOf(pid).filter(o => o.offerSubmitted).length],
  awards: ['الترسيات', pid => orgsOf(pid).filter(o => o.awarded).length],
  reps: ['التقارير المسلّمة', pid => delsOf(pid).filter(d => d.status === 'done').length],
  know: ['متوسط التحسن المعرفي (نقطة)', pid => { const v = avg(orgsOf(pid).filter(o => o.knowPre !== '' && o.knowPost !== '' && o.knowPost != null && o.knowPre != null && +o.knowPost > 0).map(o => +o.knowPost - +o.knowPre)); return v == null ? 0 : Math.round(v * 10) / 10; }],
  ready: ['متوسط تحسن الجاهزية (نقطة)', pid => { const v = avg(orgsOf(pid).filter(o => +o.readyPost > 0).map(o => +o.readyPost - +o.readyPre)); return v == null ? 0 : Math.round(v * 10) / 10; }]
};
const indVal = i => i.auto && AUTO[i.auto] ? AUTO[i.auto][1](i.projectId) : +i.achieved || 0;
const indPct = i => +i.target > 0 ? clamp(indVal(i) / +i.target * 100, 0, 100) : null;
const indFmt = (i, v) => i.unit === 'pct' ? pct(v) : num(v);
function phaseInfo(p, ph) {
  const ts = tasksOf(p.id).filter(t => t.phaseId === ph.id), t0 = todayStr();
  const w = ts.reduce((a, x) => a + (+x.weight || 1), 0);
  const prog = ts.length ? ts.reduce((a, x) => a + (+x.weight || 1) * (x.status === 'done' ? 100 : +x.progress || 0), 0) / w : (ph.end < t0 ? 100 : 0);
  const st = ts.length ? (ts.every(x => x.status === 'done') ? 'done' : ts.some(x => x.status !== 'todo' || +x.progress > 0) ? 'doing' : 'todo') : (ph.end < t0 ? 'done' : ph.start <= t0 ? 'doing' : 'todo');
  return {ts, prog, st, late: st !== 'done' && ph.end && ph.end < t0, current: ph.start <= t0 && ph.end >= t0};
}
const score = r => (+r.probability || 1) * (+r.impact || 1);
const level = s => s >= 15 ? 'high' : s >= 8 ? 'medium' : 'low';
const byName = (a, b) => String(a.name || a.title).localeCompare(String(b.name || b.title), 'ar');

/* ---------- المؤشرات ---------- */
const MC = new Map();
function M(p) {
  if (MC.has(p.id)) return MC.get(p.id);
  const ts = tasksOf(p.id), t0 = todayStr(), t = today();
  let actual;
  if (ts.length) {
    const w = ts.reduce((a, x) => a + (+x.weight || 1), 0);
    actual = ts.reduce((a, x) => a + (+x.weight || 1) * (x.status === 'done' ? 100 : clamp(+x.progress || 0, 0, 100)), 0) / w;
  } else actual = clamp(+p.progress || 0, 0, 100);
  if (p.status === 'done') actual = 100;
  const s = parseD(p.startDate), e = parseD(p.endDate);
  let planned = 0;
  const dated = ts.filter(x => x.startDate && x.dueDate);
  if (dated.length && dated.length >= ts.length / 2) {
    const w = dated.reduce((a, x) => a + (+x.weight || 1), 0);
    planned = dated.reduce((a, x) => { const xs = parseD(x.startDate), xe = parseD(x.dueDate); xe.setDate(xe.getDate() + 1); return a + (+x.weight || 1) * (t <= xs ? 0 : t >= xe ? 100 : (t - xs) / (xe - xs) * 100); }, 0) / w;
  } else if (s && e && e > s) planned = t <= s ? 0 : t >= e ? 100 : (t - s) / (e - s) * 100;
  const sv = actual - planned;
  const budget = +p.budget || 0, spent = +p.spent || 0, ev = budget * actual / 100;
  const cpi = spent > 0 && budget > 0 ? ev / spent : null;
  const eac = cpi ? budget / cpi : budget;
  const risks = risksOf(p.id).filter(r => r.status !== 'closed');
  const high = risks.filter(r => score(r) >= 15);
  const overdue = ts.filter(x => x.status !== 'done' && x.dueDate && x.dueDate < t0);
  const blocked = ts.filter(x => x.status === 'blocked');
  const actsOverdue = actionsOf(p.id).filter(a => a.status !== 'done' && a.dueDate && a.dueDate < t0);
  let forecastEnd = null, delay = 0;
  if (s && e && actual > 0 && actual < 100 && planned >= 5 && p.status === 'active') {
    const spi = actual / planned, fe = new Date(s);
    fe.setDate(fe.getDate() + Math.round(((e - s) / 86400000) / Math.min(spi, 1.5)));
    forecastEnd = dstr(fe); delay = diffDays(forecastEnd, p.endDate);
  }
  const daysLeft = p.endDate ? diffDays(p.endDate, t0) : null;
  let rag;
  if (p.status === 'done') rag = 'done';
  else if (p.status === 'hold' || p.status === 'cancelled') rag = 'hold';
  else if (sv <= TH.svRed || (cpi !== null && cpi < TH.cpiRed) || high.length >= 2 || (daysLeft !== null && daysLeft < 0 && actual < 100)) rag = 'red';
  else if (sv <= TH.svAmber || (cpi !== null && cpi < TH.cpiAmber) || high.length >= 1 || overdue.length > 0) rag = 'amber';
  else rag = 'green';
  const m = {actual, planned, sv, budget, spent, ev, cpi, eac, risks, high, overdue, blocked, actsOverdue, forecastEnd, delay, daysLeft, rag, tasks: ts};
  MC.set(p.id, m);
  return m;
}

function alerts(pid) {
  const out = [], t0 = todayStr();
  const ps = visibleProjects().filter(p => p.status === 'active' && (!pid || p.id === pid));
  const ids = new Set(ps.map(p => p.id));
  ps.forEach(p => {
    const m = M(p);
    if (m.sv <= TH.svAmber) out.push({go: {tab: 'overview'}, lv: m.sv <= TH.svRed ? 'high' : 'medium', kind: 'تأخر', pid: p.id, text: `متأخر عن الخطة بـ ${Math.round(-m.sv)} نقطة (الفعلي ${pct(m.actual)} مقابل المخطط ${pct(m.planned)})`});
    if (m.budget > 0 && m.spent > m.budget) out.push({go: {tab: 'overview'}, lv: 'high', kind: 'تكلفة', pid: p.id, text: `تجاوز الميزانية: المصروف ${money(m.spent)} من ${money(m.budget)}`});
    else if (m.cpi !== null && m.cpi < TH.cpiAmber) out.push({go: {tab: 'overview'}, lv: m.cpi < TH.cpiRed ? 'high' : 'medium', kind: 'تكلفة', pid: p.id, text: `انحراف التكلفة: مؤشر أداء التكلفة ${m.cpi.toFixed(2)}، والتكلفة المتوقعة عند الإكمال ${money(m.eac)}`});
    if (m.daysLeft !== null && m.daysLeft < 0 && m.actual < 100) out.push({go: {tab: 'overview'}, lv: 'high', kind: 'موعد', pid: p.id, text: `تجاوز تاريخ الانتهاء بـ ${-m.daysLeft} يوم والإنجاز ${pct(m.actual)}`});
    else if (m.daysLeft !== null && m.daysLeft <= TH.endingSoonDays && m.actual < 85) out.push({go: {tab: 'overview'}, lv: 'medium', kind: 'موعد', pid: p.id, text: `يتبقى ${m.daysLeft} يوم على الانتهاء والإنجاز ${pct(m.actual)} فقط`});
    m.high.forEach(r => out.push({go: {tab: 'risks', ref: r.id}, lv: 'high', kind: RTYPE[r.type] || 'خطر', pid: p.id, text: `${RTYPE[r.type] || 'خطر'} عالٍ مفتوح: ${r.title} (الدرجة ${score(r)})`}));
  });
  S.data.tasks.filter(t => ids.has(t.projectId) && t.status !== 'done').forEach(t => {
    if (t.dueDate && t.dueDate < t0) { const n = diffDays(t0, t.dueDate); out.push({go: {tab: 'plan', ref: t.id, ph: t.phaseId}, lv: n > 7 ? 'high' : 'medium', kind: 'مهمة', pid: t.projectId, text: `المهمة «${t.title}» متأخرة ${n} يوم (المسؤول: ${userName(t.assigneeId)})`}); }
    else if (t.milestone && t.dueDate && diffDays(t.dueDate, t0) <= 7) out.push({go: {tab: 'plan', ref: t.id, ph: t.phaseId}, lv: 'medium', kind: 'معلم', pid: t.projectId, text: `المعلم «${t.title}» يستحق خلال ${diffDays(t.dueDate, t0)} يوم`});
    if (t.status === 'doing' && t.updatedAt && diffDays(t0, localDate(t.updatedAt)) >= TH.staleDays) out.push({go: {tab: 'plan', ref: t.id, ph: t.phaseId}, lv: 'low', kind: 'تحديث', pid: t.projectId, text: `المهمة «${t.title}» لم تُحدَّث منذ ${diffDays(t0, localDate(t.updatedAt))} يوم`});
  });
  S.data.actions.filter(a => ids.has(a.projectId) && a.status !== 'done' && a.dueDate && a.dueDate < t0).forEach(a =>
    out.push({go: {tab: 'actions', ref: a.id}, lv: 'medium', kind: 'إجراء', pid: a.projectId, text: `الإجراء «${a.title}» متأخر ${diffDays(t0, a.dueDate)} يوم (المسؤول: ${userName(a.ownerId)})`}));
  ps.forEach(p => (p.phases || []).forEach(ph => { const i = phaseInfo(p, ph); if (i.late) out.push({go: {tab: 'plan', ph: ph.id}, lv: 'medium', kind: 'مرحلة', pid: p.id, text: `انتهى موعد مرحلة «${ph.name}» (${fmtD(ph.end)}) وإنجازها ${pct(i.prog)}`}); }));
  S.data.deliverables.filter(d => ids.has(d.projectId) && d.status !== 'done' && d.due).forEach(d => {
    const n = diffDays(d.due, t0);
    if (n < 0) out.push({go: {tab: 'reports', ref: d.id}, lv: 'high', kind: 'تقرير', pid: d.projectId, text: `تجاوز «${d.title}» موعد التسليم (${fmtD(d.due)}) بـ ${-n} يوم`});
    else if (n <= 7) out.push({go: {tab: 'reports', ref: d.id}, lv: n <= 2 ? 'high' : 'medium', kind: 'تقرير', pid: d.projectId, text: `يُسلَّم «${d.title}» ${n === 0 ? 'اليوم' : 'خلال ' + n + ' يوم'} (${DST[d.status]})`});
  });
  S.data.submissions.filter(x => ids.has(x.projectId) && x.status === 'submitted').forEach(x => out.push({go: {tab: 'orgs', ref: x.id}, lv: 'medium', kind: 'تسليم', pid: x.projectId, text: `تسليم بانتظار المراجعة من ${x.org}: «${x.title}»`}));
  S.data.requests.filter(q => ids.has(q.projectId) && (q.status || 'open') !== 'accepted' && q.due && q.due < t0).forEach(q => out.push({go: {tab: 'orgs'}, lv: 'medium', kind: 'تسليم', pid: q.projectId, text: `تأخر تسليم «${q.title}» من ${q.org} (${diffDays(t0, q.due)} يوم)`}));
  S.data.events.filter(e => ids.has(e.projectId) && e.date).forEach(e => {
    const n = diffDays(e.date, t0);
    if (e.status === 'planned' && n < 0) out.push({go: {tab: 'events', ref: e.id}, lv: 'medium', kind: 'فعالية', pid: e.projectId, text: `مضى موعد «${e.title}» (${fmtD(e.date)}) ولم تُسجَّل منفذة`});
    else if (e.status === 'planned' && n <= 3) out.push({go: {tab: 'events', ref: e.id}, lv: 'low', kind: 'فعالية', pid: e.projectId, text: `«${e.title}» ${n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'} · المقدم: ${e.presenter || 'غير محدد'}`});
    if (e.status === 'done' && +e.invited > 0 && +e.attended / +e.invited * 100 < (CFG.attendanceMin || 80)) out.push({go: {tab: 'events', ref: e.id}, lv: 'medium', kind: 'حضور', pid: e.projectId, text: `حضور «${e.title}» ${pct(+e.attended / +e.invited * 100)} أقل من المستهدف ${CFG.attendanceMin || 80}%`});
  });
  const o = {high: 0, medium: 1, low: 2};
  return out.sort((a, b) => o[a.lv] - o[b.lv]);
}

function recs(p) {
  const m = M(p), r = [];
  if (p.status !== 'active') return r;
  if (m.sv <= TH.svRed) r.push({lv: 'high', t: 'إعداد خطة تعافٍ خلال أسبوع: إعادة جدولة المهام الحرجة، وتعزيز الموارد عليها، ورفع الوضع للإدارة.'});
  else if (m.sv <= TH.svAmber) r.push({lv: 'medium', t: 'عقد اجتماع متابعة مع الفريق لتحديد أسباب التأخر ومعالجة العوائق قبل أن يتسع الانحراف.'});
  if (m.delay > 7) r.push({lv: m.delay > 30 ? 'high' : 'medium', t: `بالوتيرة الحالية يُتوقع الإنجاز في ${fmtD(m.forecastEnd)}، أي بتأخير ${m.delay} يوم. راجِع النطاق أو الموارد أو اطلب التمديد مبكراً.`});
  if (m.cpi !== null && m.cpi < TH.cpiAmber) r.push({lv: m.cpi < TH.cpiRed ? 'high' : 'medium', t: `مراجعة بنود الصرف وتحديث توقع التكلفة: المتوقع عند الإكمال ${money(m.eac)} مقابل ميزانية ${money(m.budget)}.`});
  if (m.overdue.length >= 3) r.push({lv: 'high', t: `تصعيد ${m.overdue.length} مهام متأخرة إلى مدير المشروع وإعادة إسناد ما يلزم.`});
  else if (m.overdue.length) r.push({lv: 'medium', t: `متابعة المهام المتأخرة (${m.overdue.length}) مع المسؤولين عنها هذا الأسبوع.`});
  if (m.blocked.length) r.push({lv: 'medium', t: `رفع عوائق المهام المتعثرة: ${m.blocked.map(x => '«' + x.title + '»').join('، ')}.`});
  const noMit = m.risks.filter(x => score(x) >= 8 && !String(x.mitigation || '').trim());
  if (noMit.length) r.push({lv: noMit.some(x => score(x) >= 15) ? 'high' : 'medium', t: `وضع خطة معالجة لـ ${noMit.length === 1 ? '«' + noMit[0].title + '»' : noMit.length + ' من المخاطر والقضايا'} التي ليس لها خطة.`});
  if (m.actsOverdue.length) r.push({lv: 'medium', t: `مراجعة ${m.actsOverdue.length} من الإجراءات المتأخرة في اجتماع الحالة القادم.`});
  const last = S.data.reports.filter(x => x.projectId === p.id).map(x => x.date).sort().pop();
  if (!last || diffDays(todayStr(), last) > 7) r.push({lv: 'low', t: `إصدار تقرير حالة أسبوعي (${last ? 'آخر تقرير قبل ' + diffDays(todayStr(), last) + ' يوم' : 'لم يصدر تقرير بعد'}).`});
  if (m.daysLeft !== null && m.daysLeft >= 0 && m.daysLeft <= TH.endingSoonDays && m.actual >= 85) r.push({lv: 'low', t: 'التحضير للإغلاق: محضر التسليم، والدروس المستفادة، وتقييم الشركاء.'});
  const regI = indsOf(p.id).find(i => i.auto === 'reg'), regT = m.tasks.find(t => t.title.includes('فتح التسجيل') && t.status !== 'done');
  if (regI && regT && indVal(regI) < +regI.target) {
    const os = orgsOf(p.id), miss = PRIORITY_FIELDS.filter(f => !os.some(o => o.field === f));
    const left = regT.dueDate ? diffDays(regT.dueDate, todayStr()) : null;
    r.push({lv: left !== null && left <= 3 ? 'high' : 'medium', t: `المسجّل ${indVal(regI)} من ${regI.target} جمعية${left !== null ? ' ويتبقى ' + left + ' يوم على إغلاق التسجيل' : ''}. ${miss.length ? 'وجّه دعوات مباشرة في المجالات التي لم تسجل فيها أي جمعية: ' + miss.join('، ') + '.' : 'وجّه دعوات مباشرة للجمعيات ذات الأولوية التي لم تسجل.'}`});
  }
  const attI = AUTO.att[1](p.id);
  if (eventsOf(p.id).some(e => e.status === 'done' && +e.invited > 0) && attI < (CFG.attendanceMin || 80)) r.push({lv: 'high', t: `متوسط الحضور ${pct(attI)} أقل من 80%: تواصل مع الجمعيات منخفضة الحضور قبل الفعالية القادمة، لأن الانتقال للتمكين يعتمد على الحضور.`});
  delsOf(p.id).filter(d => d.status === 'todo' && d.due && diffDays(d.due, todayStr()) >= 0 && diffDays(d.due, todayStr()) <= 10).forEach(d => r.push({lv: 'medium', t: `ابدأ إعداد «${d.title}»؛ موعد تسليمه ${fmtD(d.due)}.`}));
  const noOwner = m.risks.filter(x => !x.ownerId);
  if (noOwner.length) r.push({lv: 'low', t: `تحديد مسؤول لـ ${noOwner.length} من المخاطر والقضايا المفتوحة.`});
  const o = {high: 0, medium: 1, low: 2};
  return r.sort((a, b) => o[a.lv] - o[b.lv]);
}

/* ---------- سجل التغييرات ---------- */
const NOLOG = new Set(['logs', 'snapshots', 'registrations', 'trash', 'activity', 'mail']);
const SKIPK = new Set(['updatedAt', 'updatedBy', 'access', 'createdAt', 'createdBy', 'completedAt', 'roster', 'invitedAt', 'attN', 'attA', 'attLog']);
const ALLV = Object.assign({}, PST, PHASES, AST, RST, RTYPE, PRI, OST, EVT, EVST, DST, WPST, TST, ROLES);
const short = v => {
  let s = Array.isArray(v) ? v.map(x => user(x) ? userName(x) : (S.data.orgs.find(o => o.id === x) || {}).name || x).join('، ')
    : typeof v === 'boolean' ? (v ? 'نعم' : 'لا') : v && typeof v === 'object' ? '…' : ALLV[v] || (user(v) || String(v || '').startsWith('n:') ? userName(v) : String(v ?? ''));
  return s.length > 90 ? s.slice(0, 87) + '…' : s;
};
function logEntry(col, id, kind, before, after) {
  if (NOLOG.has(col) || !S.me) return null;
  const b = before || {}, a = after || {};
  const changes = kind === 'update' ? Object.keys(a).filter(k => !SKIPK.has(k) && JSON.stringify(a[k] ?? '') !== JSON.stringify(b[k] ?? '')).slice(0, 12).map(k => ({k, from: short(b[k]), to: short(a[k])})) : [];
  if (kind === 'update' && !changes.length) return null;
  return {projectId: a.projectId || b.projectId || (col === 'projects' ? id : ''), col, docId: id, kind, title: a.title || a.name || b.title || b.name || '', changes, by: S.me.id, byName: S.me.name, at: nowISO()};
}

/* ---------- الخلفية: الوضع التجريبي ---------- */
const DKEY = 'pmo-demo-v4';
const Demo = {
  async init() {
    let d = null, me = null;
    try { d = JSON.parse(localStorage.getItem(DKEY) || 'null'); me = localStorage.getItem(DKEY + '-me'); } catch (e) {}
    S.data = d && d.projects && d.indicators ? d : seed();
    COLS.forEach(c => { S.data[c] = S.data[c] || []; });
    S.me = S.data.users.find(u => u.id === me) || null;
    COLS.forEach(c => S.loaded.add(c)); demoActivity();
    S.ready = true; render(); setTimeout(() => ping(true, true), 1500); setTimeout(maybeWelcome, 700);
  },
  save() { try { localStorage.setItem(DKEY, JSON.stringify(S.data)); } catch (e) {} },
  log(e) { if (e) { S.data.logs.unshift({id: uid(), ...e}); S.data.logs.length = Math.min(S.data.logs.length, 1000); } },
  async add(col, obj) { const o = {id: uid(), ...clean(obj)}; S.data[col].push(o); this.log(logEntry(col, o.id, 'create', null, o)); this.save(); render(); return o.id; },
  async update(col, id, patch) { const o = S.data[col].find(x => x.id === id); if (o) { this.log(logEntry(col, id, 'update', {...o}, clean(patch))); Object.assign(o, clean(patch)); } this.save(); render(); },
  async remove(col, id) { const o = S.data[col].find(x => x.id === id); this.log(logEntry(col, id, 'delete', o, null)); S.data[col] = S.data[col].filter(x => x.id !== id); this.save(); render(); },
  async idToken() { return null; },
  async changePassword() { await new Promise(r => setTimeout(r, 200)); },
  async put(col, id, obj) { S.data[col] = (S.data[col] || []).filter(x => x.id !== id); const o = {id, ...clean(obj)}; S.data[col].push(o); this.log(logEntry(col, id, 'create', null, o)); this.save(); render(); },
  async putQuiet(col, id, obj) { S.data[col] = (S.data[col] || []).filter(x => x.id !== id); S.data[col].push({id, ...clean(obj)}); this.save(); },
  async getOne(col, id) { return (S.data[col] || []).find(x => x.id === id) || null; },
  async ping(day, on) { const id = S.me.id + '_' + day; let a = S.data.activity.find(x => x.id === id); if (!a) { a = {id, uid: S.me.id, date: day, h: {}}; S.data.activity.push(a); } a.seen = nowISO(); a.on = on; this.save(); },
  async track(day, mins) { const id = S.me.id + '_' + day; let a = S.data.activity.find(x => x.id === id); if (!a) { a = {id, uid: S.me.id, date: day, h: {}}; S.data.activity.push(a); } Object.entries(mins).forEach(([h, m]) => { a.h[h] = (a.h[h] || 0) + m; }); this.save(); },
  async set(col, id, obj) { if (!S.data[col]) return; const o = S.data[col].find(x => x.id === id); if (o) Object.assign(o, obj); else S.data[col].push({id, ...obj}); this.save(); },
  async register(data) { S.data.registrations.push({id: uid(), ...data}); this.save(); },
  async createAccount(email, inv) {
    if (S.data.users.some(u => (u.email || '').toLowerCase() === email)) { const u = S.data.users.find(x => (x.email || '').toLowerCase() === email); Object.assign(u, {role: inv.role, org: inv.org, orgRef: inv.orgRef, projectId: inv.projectId}); this.save(); return false; }
    S.data.users.push({id: uid(), name: inv.name, email, phone: inv.phone || '', role: inv.role, org: inv.org, orgRef: inv.orgRef, projectId: inv.projectId, createdAt: nowISO()}); this.save(); return true;
  },
  async publicInfo(pid) { const p = proj(pid); return p ? {title: p.name, open: !!p.regOpen, theme: p.theme || null} : null; },
  async batchEach(ops) { await this.batch(ops); return {fail: 0}; },
  async batch(ops) { ops.forEach(({col, id, patch}) => { const o = S.data[col].find(x => x.id === id); if (o) Object.assign(o, clean(patch)); }); this.save(); render(); },
  async loginAs(id) { popDue(); S.ui = {ptab: 'overview'}; S.me = S.data.users.find(u => u.id === id) || null; try { localStorage.setItem(DKEY + '-me', id); } catch (e) {} go('dashboard'); render(); },
  async logout() { S.me = null; try { localStorage.removeItem(DKEY + '-me'); } catch (e) {} render(); },
  reset() { const id = S.me && S.me.id; S.data = seed(); this.save(); S.me = S.data.users.find(u => u.id === id) || null; render(); }
};

/* ---------- الخلفية: Firebase ---------- */
const FB = {
  unsubs: [], meUnsub: null, pendingName: '',
  async init() {
    try {
      const base = `https://www.gstatic.com/firebasejs/${SDK}/`;
      const [Ap, Au, Fs] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
      this.A = Au; this.F = Fs; this.Ap = Ap;
      const app = Ap.initializeApp(CFG.firebase);
      this.auth = Au.getAuth(app);
      this.auth.languageCode = 'ar';
      // تخزين محلي دائم مشترك بين التبويبات: عند إعادة التحميل تُقرأ المستندات المتغيرة فقط بدل قراءة كل شيء من جديد
      try { this.db = Fs.initializeFirestore(app, {localCache: Fs.persistentLocalCache({tabManager: Fs.persistentMultipleTabManager()})}); }
      catch (e) { console.warn('cache', e); this.db = Fs.getFirestore(app); }
      Au.onAuthStateChanged(this.auth, u => this.onUser(u));
      setTimeout(() => { const ph = pubHash(); if (ph) pubInfo(ph); }, 0); // جلب هوية المشروع مبكراً دون انتظار تسجيل الدخول
    } catch (e) {
      console.error(e);
      $('#app').innerHTML = `<div class="boot"><div><b>تعذّر الاتصال بـ Firebase</b><p class="muted">${esc(e.message)}</p><p class="muted">تأكد من إعدادات config.js ومن اتصال الإنترنت.</p></div></div>`;
    }
  },
  stop() { this.unsubs.forEach(f => { try { f(); } catch (e) {} }); this.unsubs = []; this.lazyQ = {}; this.lazyOn = new Set(); S.srv = new Set(); },
  /* مجموعات تُحمَّل عند فتح شاشتها فقط (سجل التغييرات، سلة المحذوفات، سجل البريد) */
  need(col) { if (!this.lazyQ || !this.lazyQ[col] || this.lazyOn.has(col)) return; this.lazyOn.add(col); this.lazyQ[col](); },
  async onUser(u) {
    this.stop(); if (this.meUnsub) { this.meUnsub(); this.meUnsub = null; }
    COLS.forEach(c => { S.data[c] = []; }); S.loaded.clear();
    S.ui = {ptab: 'overview'};
    if (!u) { S.me = null; S.ready = true; render(); return; }
    const F = this.F, ref = F.doc(this.db, 'users', u.uid);
    try {
      const snap = await F.getDoc(ref), email = (u.email || '').toLowerCase();
      let inv = null;
      if (!snap.exists() || (snap.data() || {}).role === 'pending') { try { const is = await F.getDoc(F.doc(this.db, 'invites', email)); if (is.exists()) inv = is.data(); } catch (e) { console.warn('invite', e); } }
      const invFields = inv ? {role: inv.role, org: inv.org, orgRef: inv.orgRef, projectId: inv.projectId} : null;
      if (!snap.exists()) {
        const admin = (CFG.adminEmails || []).map(x => x.toLowerCase()).includes(email);
        await F.setDoc(ref, {name: this.pendingName || (inv && inv.name) || u.displayName || email.split('@')[0], email, role: admin ? 'pmo' : 'pending', org: '', phone: (inv && inv.phone) || '', createdAt: nowISO(), ...(!admin && invFields ? invFields : {})});
      } else if (invFields) await F.updateDoc(ref, {...invFields, updatedAt: nowISO()});
    } catch (e) { toast(errMsg(e), 'err'); }
    this.meUnsub = F.onSnapshot(ref, s => {
      const prev = S.me && S.me.role;
      S.me = {id: u.uid, ...(s.data() || {role: 'pending', name: u.email})};
      S.ready = true;
      if (prev !== S.me.role) this.subscribe();
      render(); setTimeout(() => ping(true, true), 1500); setTimeout(maybeWelcome, 900);
    }, e => toast(errMsg(e), 'err'));
  },
  subscribe() {
    this.stop();
    const F = this.F, db = this.db, r = role(), me = S.me.id;
    if (!['pmo', 'pm', 'exec', 'member', 'partner', 'assoc', 'consultant'].includes(r)) return;
    const listen = (col, q) => this.unsubs.push(F.onSnapshot(q, {includeMetadataChanges: true}, snap => {
      S.data[col] = snap.docs.map(d => ({id: d.id, ...d.data()})); S.loaded.add(col); if (!snap.metadata.fromCache) S.srv.add(col); scheduleRender();
    }, e => { if (AP_COLS.includes(col) || TN_COLS.includes(col)) { console.warn(col, e); S.loaded.add(col); } else toast(errMsg(e), 'err'); }));
    if (r === 'assoc') {
      const one = (col, id) => this.unsubs.push(F.onSnapshot(F.doc(db, col, id), d => { S.data[col] = d.exists() ? [{id: d.id, ...d.data()}] : []; S.loaded.add(col); scheduleRender(); }, e => console.warn(col, e)));
      S.data.users = [S.me];
      let mgr = '';
      if (S.me.projectId) {
        this.unsubs.push(F.onSnapshot(F.doc(db, 'projects', S.me.projectId), d => {
          S.data.projects = d.exists() ? [{id: d.id, ...d.data()}] : []; S.loaded.add('projects');
          const m = d.exists() && d.data().managerId;
          if (m && m !== mgr) { mgr = m; this.unsubs.push(F.onSnapshot(F.doc(db, 'users', m), u => { S.data.users = [S.me, ...(u.exists() ? [{id: u.id, ...u.data()}] : [])]; scheduleRender(); }, e => console.warn('pm', e))); }
          scheduleRender();
        }, e => console.warn('projects', e))); this.unsubs.push(F.onSnapshot(F.doc(db, 'public', S.me.projectId), d => { S.pub[S.me.projectId] = d.exists() ? d.data() : false; scheduleRender(); }, e => console.warn('public', e))); }
      if (S.me.orgRef) one('orgs', S.me.orgRef);
      if (S.me.projectId) ['announcements', 'popups'].forEach(c => listen(c, F.query(F.collection(db, c), F.where('projectId', '==', S.me.projectId)))); else ['announcements', 'popups'].forEach(c => S.loaded.add(c));
      listen('feedback', F.query(F.collection(db, 'feedback'), F.where('uid', '==', me)));
      one('assocprog', me);
      listen('certs', F.query(F.collection(db, 'certs'), F.where('uid', '==', me)));
      listen('assessresp', F.query(F.collection(db, 'assessresp'), F.where('uid', '==', me)));
      const mo = (S.me.org || '').trim();
      if (S.me.projectId && mo) ['chats', 'reqmsgs'].forEach(c => listen(c, F.query(F.collection(db, c), F.where('projectId', '==', S.me.projectId), F.where('org', '==', mo)))); else ['chats', 'reqmsgs'].forEach(c => S.loaded.add(c));
      if (S.me.projectId) ['assessments', 'stagerefs'].forEach(c => listen(c, F.query(F.collection(db, c), F.where('projectId', '==', S.me.projectId)))); else ['assessments', 'stagerefs'].forEach(c => S.loaded.add(c));
      CHILD.filter(c => !PARTNER_COLS.includes(c) && c !== 'orgs').forEach(c => S.loaded.add(c));
      if (myOrg()) PARTNER_COLS.forEach(c => listen(c, F.query(F.collection(db, c), F.where('org', '==', myOrg()))));
      if (myOrg()) listen('tendertrack', F.query(F.collection(db, 'tendertrack'), F.where('org', '==', myOrg()))); else S.loaded.add('tendertrack');
      one('tprefs', me);
      return;
    }
    listen('users', F.collection(db, 'users'));
    if (isStaff()) {
      this.lazyQ.logs = () => listen('logs', F.query(F.collection(db, 'logs'), F.orderBy('at', 'desc'), F.limit(500)));
      listen('registrations', F.collection(db, 'registrations'));
    }
    if (r === 'pmo') { listen('themes', F.collection(db, 'themes')); if (CFG.mailVia === 'firebase') this.lazyQ.mail = () => listen('mail', F.query(F.collection(db, 'mail'), F.orderBy('createdAt', 'desc'), F.limit(300))); }
    else if (r !== 'pending') {
      const tp = {u: [], o: []}, tm = () => { const m = new Map(); [...tp.u, ...tp.o].forEach(x => m.set(x.id, x)); S.data.themes = [...m.values()]; S.loaded.add('themes'); scheduleRender(); };
      this.unsubs.push(F.onSnapshot(F.query(F.collection(db, 'themes'), F.where('users', 'array-contains', me)), sn => { tp.u = sn.docs.map(d => ({id: d.id, ...d.data()})); tm(); }, e => console.warn('themes', e)));
      if (myOrg()) this.unsubs.push(F.onSnapshot(F.query(F.collection(db, 'themes'), F.where('orgs', 'array-contains', myOrg())), sn => { tp.o = sn.docs.map(d => ({id: d.id, ...d.data()})); tm(); }, e => console.warn('themes', e)));
    }
    if (r === 'pmo') {
      this.lazyQ.trash = () => listen('trash', F.collection(db, 'trash'));
      listen('activity', F.query(F.collection(db, 'activity'), F.where('date', '>=', addDays(todayStr(), -31))));
    }
    // المنافسات: مدير المكتب يرى كل المتابعات، ومدير المشروع والمستشار ما يخص مشاريعهما وما أُضيفا إليه
    if (r === 'pmo') listen('tendertrack', F.collection(db, 'tendertrack'));
    else if (r === 'pm' || r === 'consultant') listen('tendertrack', F.query(F.collection(db, 'tendertrack'), F.where('access', 'array-contains', me)));
    else S.loaded.add('tendertrack');
    if (canTenders()) this.unsubs.push(F.onSnapshot(F.doc(db, 'tprefs', me), d => { S.data.tprefs = d.exists() ? [{id: d.id, ...d.data()}] : []; S.loaded.add('tprefs'); scheduleRender(); }, e => { console.warn('tprefs', e); S.loaded.add('tprefs'); }));
    if (seesAll()) ['projects', ...CHILD, ...AP_COLS].forEach(c => listen(c, F.collection(db, c)));
    else if (r === 'pm') {
      // مدير المشروع: مشاريعه التي يديرها أو هو عضو فيها فقط
      const part = {a: [], b: []}, merge = () => { const m = new Map(); [...part.a, ...part.b].forEach(x => m.set(x.id, x)); S.data.projects = [...m.values()]; };
      let got = 0;
      [['a', F.where('managerId', '==', me)], ['b', F.where('memberIds', 'array-contains', me)]].forEach(([k, w]) => this.unsubs.push(F.onSnapshot(F.query(F.collection(db, 'projects'), w), snap => {
        part[k] = snap.docs.map(d => ({id: d.id, ...d.data()})); merge(); if (++got >= 2) S.loaded.add('projects'); scheduleRender();
      }, e => toast(errMsg(e), 'err'))));
      [...CHILD, ...AP_COLS].forEach(c => listen(c, F.query(F.collection(db, c), F.where('access', 'array-contains', me))));
    } else if (r === 'partner') {
      AP_COLS.forEach(c => S.loaded.add(c));
      listen('projects', F.query(F.collection(db, 'projects'), F.where('memberIds', 'array-contains', me)));
      CHILD.filter(c => !PARTNER_COLS.includes(c)).forEach(c => S.loaded.add(c));
      if (myOrg()) PARTNER_COLS.forEach(c => listen(c, F.query(F.collection(db, c), F.where('org', '==', myOrg()))));
      else PARTNER_COLS.forEach(c => S.loaded.add(c));
    } else {
      listen('projects', F.query(F.collection(db, 'projects'), F.where('memberIds', 'array-contains', me)));
      [...CHILD, ...AP_COLS].forEach(c => listen(c, F.query(F.collection(db, c), F.where('access', 'array-contains', me))));
    }
  },
  log(e) { if (e) this.F.setDoc(this.F.doc(this.db, 'logs', uid()), e).catch(err => console.warn('log', err)); },
  async add(col, obj) { const id = uid(), o = clean(obj); await this.F.setDoc(this.F.doc(this.db, col, id), o); this.log(logEntry(col, id, 'create', null, o)); return id; },
  async update(col, id, patch) { const before = (S.data[col] || []).find(x => x.id === id), p = clean(patch); await this.F.updateDoc(this.F.doc(this.db, col, id), p); this.log(logEntry(col, id, 'update', before, p)); },
  async remove(col, id) { const before = (S.data[col] || []).find(x => x.id === id); await this.F.deleteDoc(this.F.doc(this.db, col, id)); this.log(logEntry(col, id, 'delete', before, null)); },
  async set(col, id, obj) { await this.F.setDoc(this.F.doc(this.db, col, id), clean(obj), {merge: true}); },
  async idToken() { return this.auth.currentUser ? this.auth.currentUser.getIdToken() : null; },
  async put(col, id, obj) { const o = clean(obj); await this.F.setDoc(this.F.doc(this.db, col, id), o); this.log(logEntry(col, id, 'create', null, o)); },
  async putQuiet(col, id, obj) { await this.F.setDoc(this.F.doc(this.db, col, id), clean(obj)); }, // بلا تسجيل في سجل التغييرات (بيانات حساسة)
  async getOne(col, id) { const d = await this.F.getDoc(this.F.doc(this.db, col, id)); return d.exists() ? {id: d.id, ...d.data()} : null; },
  async ping(day, on) { const F = this.F; await F.setDoc(F.doc(this.db, 'activity', S.me.id + '_' + day), {uid: S.me.id, date: day, name: S.me.name || '', seen: new Date().toISOString(), on}, {merge: true}); },
  async track(day, mins) { const F = this.F, h = {}; Object.entries(mins).forEach(([k, m]) => { h[k] = F.increment(m); }); await F.setDoc(F.doc(this.db, 'activity', S.me.id + '_' + day), {uid: S.me.id, date: day, name: S.me.name || '', h}, {merge: true}); },
  async register(data) { await this.F.setDoc(this.F.doc(this.db, 'registrations', uid()), clean(data)); },
  async createAccount(email, inv) {
    await this.F.setDoc(this.F.doc(this.db, 'invites', email), clean({...inv, email, createdAt: nowISO(), createdBy: S.me.id}));
    if (!this.app2) { this.app2 = this.Ap.initializeApp(CFG.firebase, 'invites'); this.auth2 = this.A.initializeAuth(this.app2, {persistence: this.A.inMemoryPersistence}); this.auth2.languageCode = 'ar'; }
    const pw = Array.from(crypto.getRandomValues(new Uint8Array(18)), b => 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#'[b % 61]).join('');
    let created = true;
    try { await this.A.createUserWithEmailAndPassword(this.auth2, email, pw); }
    catch (e) { if (e.code === 'auth/email-already-in-use') created = false; else throw e; }
    finally { try { await this.A.signOut(this.auth2); } catch (e) {} }
    await this.A.sendPasswordResetEmail(this.auth, email, {url: location.href.split('#')[0]});
    return created;
  },
  async publicInfo(pid) { const s = await this.F.getDoc(this.F.doc(this.db, 'public', pid)); return s.exists() ? s.data() : null; },
  async batchEach(ops) {
    let fail = 0; const by = {};
    ops.forEach(o => (by[o.col] = by[o.col] || []).push(o));
    for (const list of Object.values(by)) { try { await this.batch(list); } catch (e) { fail += list.length; console.warn('batch', list[0].col, e); } }
    return {fail};
  },
  async batch(ops) {
    for (let i = 0; i < ops.length; i += 400) {
      const b = this.F.writeBatch(this.db);
      ops.slice(i, i + 400).forEach(o => b.update(this.F.doc(this.db, o.col, o.id), clean(o.patch)));
      await b.commit();
    }
  },
  login(email, pw) { return this.A.signInWithEmailAndPassword(this.auth, email, pw); },
  async signup(name, email, pw) { this.pendingName = name; const c = await this.A.createUserWithEmailAndPassword(this.auth, email, pw); try { await this.A.updateProfile(c.user, {displayName: name}); } catch (e) {} },
  google() { return this.A.signInWithPopup(this.auth, new this.A.GoogleAuthProvider()); },
  reset(email) { return this.A.sendPasswordResetEmail(this.auth, email); },
  hasPassword() { const u = this.auth.currentUser; return !!(u && u.providerData.some(p => p.providerId === 'password')); },
  async changePassword(cur, next) { const u = this.auth.currentUser; const cr = this.A.EmailAuthProvider.credential(u.email, cur); await this.A.reauthenticateWithCredential(u, cr); await this.A.updatePassword(u, next); },
  async logout() { await this.A.signOut(this.auth); try { this.stop(); await this.F.terminate(this.db); await this.F.clearIndexedDbPersistence(this.db); } catch (e) { console.warn('cache-clear', e); } location.reload(); }
};
const B = () => S.mode === 'firebase' ? FB : Demo;

function errMsg(e) {
  const c = (e && e.code) || '';
  const map = {
    'auth/invalid-credential': 'البريد أو كلمة المرور غير صحيحة', 'auth/wrong-password': 'كلمة المرور غير صحيحة', 'auth/user-not-found': 'لا يوجد حساب بهذا البريد',
    'auth/email-already-in-use': 'هذا البريد مسجل مسبقاً، استخدم تسجيل الدخول', 'auth/weak-password': 'كلمة المرور ضعيفة، استخدم 6 أحرف على الأقل',
    'auth/invalid-email': 'صيغة البريد غير صحيحة', 'auth/popup-closed-by-user': 'أُغلقت نافذة Google قبل الإكمال', 'auth/popup-blocked': 'المتصفح منع نافذة Google، اسمح بالنوافذ المنبثقة',
    'auth/unauthorized-domain': 'هذا النطاق غير مضاف في Firebase: أضفه من Authentication ← Settings ← Authorized domains',
    'auth/too-many-requests': 'محاولات كثيرة، حاول بعد قليل', 'auth/network-request-failed': 'تعذّر الاتصال بالإنترنت',
    'permission-denied': 'ليست لديك صلاحية لهذا الإجراء', 'unavailable': 'الخدمة غير متاحة مؤقتاً، تحقق من الاتصال'
  };
  return map[c] || (e && e.message) || 'حدث خطأ غير متوقع';
}
let busyN = 0;
const busy = d => { busyN = Math.max(0, busyN + d); document.body.classList.toggle('busy', busyN > 0); };
async function run(fn, ok) {
  busy(1);
  try { await fn(); if (ok) toast(ok); return true; }
  catch (e) { console.error(e); toast(errMsg(e), 'err'); return false; }
  finally { busy(-1); }
}

/* ---------- واجهة عامة: رسائل ونوافذ ---------- */
function toast(msg, kind) {
  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'err' ? ' err' : '');
  el.setAttribute('role', kind === 'err' ? 'alert' : 'status');
  el.innerHTML = icon(kind === 'err' ? 'info' : 'check') + `<span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => el.remove(), kind === 'err' ? 6000 : 3000);
}
let modalCancel = null;
function openModal(html, onCancel, wide) {
  if (!$('#modal-root').innerHTML) S.lastFocus = document.activeElement;
  $('#modal-root').innerHTML = `<div class="ov" data-ov><div class="mbox${wide ? ' wide' : ''}" role="dialog" aria-modal="true">${html}</div></div>`;
  modalCancel = onCancel || null;
  decorate($('#modal-root'));
  const f = $('#modal-root input:not([type=hidden]):not([disabled]), #modal-root select, #modal-root textarea, #modal-root button');
  if (f) f.focus();
}
function closeModal(cancel) {
  $('#modal-root').innerHTML = '';
  const lf = S.lastFocus; S.lastFocus = null;
  setTimeout(() => { if (lf && document.body.contains(lf)) lf.focus(); }, 0);
  const c = modalCancel; modalCancel = null;
  if (cancel && c) c();
}
function confirmBox(text, ok = 'حذف') {
  return new Promise(res => {
    openModal(`<h3>تأكيد</h3><p>${esc(text)}</p><div class="mact"><button class="btn pri" id="cf-ok">${esc(ok)}</button><button class="btn" data-close>إلغاء</button></div>`, () => res(false));
    $('#cf-ok').onclick = () => { modalCancel = null; closeModal(); res(true); };
  });
}
function fieldHtml(f, v) {
  const id = 'f_' + f.k, req = f.req ? ' required' : '', cls = f.wide ? ' class="wide"' : '';
  const hint = f.hint ? `<span class="hint">${esc(f.hint)}</span>` : '';
  if (f.type === 'check') return `<label class="ck${f.wide ? ' wide' : ''}"><input type="checkbox" id="${id}"${v ? ' checked' : ''}> ${esc(f.label)}</label>`;
  let input;
  if (f.type === 'textarea') input = `<textarea id="${id}"${req}>${esc(v)}</textarea>`;
  else if (f.type === 'select') input = `<select id="${id}"${req}>${f.empty ? `<option value="">${esc(f.empty)}</option>` : ''}${f.options.map(([k, l]) => `<option value="${esc(k)}"${String(v ?? '') === String(k) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
  else if (f.type === 'multi') input = `<div class="checks" id="${id}">${f.options.length ? f.options.map(([k, l]) => `<label><input type="checkbox" value="${esc(k)}"${(v || []).includes(k) ? ' checked' : ''}> ${esc(l)}</label>`).join('') : '<span class="muted">لا توجد خيارات</span>'}</div>`;
  else if (f.type === 'files') input = filesFieldHtml(id, f);
  else if (f.type === 'ro') input = `<span class="ro-val" id="${id}" dir="auto">${esc(v || '—')}</span>`;
  else if (f.type === 'range') input = `<div class="prog"><input type="range" min="0" max="100" step="5" id="${id}" value="${+v || 0}" oninput="this.nextElementSibling.textContent=this.value+'%'"><span>${+v || 0}%</span></div>`;
  else input = `<input type="${f.type || 'text'}" id="${id}" value="${esc(v)}"${req}${f.type === 'number' ? ' min="0" step="any" inputmode="decimal"' : ''}>`;
  if (f.type === 'files') return `<div class="ffw${f.wide ? ' wide' : ''}" role="group" aria-label="${esc(f.label)}"><span class="ffw-l">${esc(f.label)}${f.req ? ' *' : ''}</span>${input}${hint}</div>`;
  return `<label${cls}>${esc(f.label)}${f.req ? ' *' : ''}${input}${hint}</label>`;
}
/* أرقام لاتينية دائماً: كروم يعرض حقول التاريخ والأرقام بأرقام عربية إذا كانت لغة المتصفح عربية، فنستبدلها بحقول نصية */
const latin = s => String(s ?? '').replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776).replace(/[٫]/g, '.').replace(/[٬،]/g, '');
function normDate(v) {
  v = latin(v).trim(); if (!v) return '';
  let m = v.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})$/);
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`;
  m = v.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  return v;
}
const okDate = v => !v || (/^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v + 'T00:00:00')));
function latinize(root) {
  $$('input[type="number"]', root).forEach(i => {
    i.type = 'text'; i.inputMode = 'decimal'; i.classList.add('num-in'); i.autocomplete = 'off';
    i.addEventListener('input', () => { const c = latin(i.value).replace(/[^\d.\-]/g, ''); if (c !== i.value) i.value = c; });
  });
  $$('input[type="date"]:not(.date-pk)', root).forEach(i => {
    const v = i.value; i.type = 'text'; i.value = v; i.classList.add('date-in'); i.placeholder = 'YYYY-MM-DD'; i.autocomplete = 'off'; i.inputMode = 'numeric';
    const wrap = document.createElement('span'); wrap.className = 'date-wrap'; i.replaceWith(wrap); wrap.append(i);
    const pk = document.createElement('input'); pk.type = 'date'; pk.className = 'date-pk'; pk.tabIndex = -1; pk.setAttribute('aria-hidden', 'true');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'date-btn'; b.title = 'اختيار من التقويم'; b.setAttribute('aria-label', 'اختيار من التقويم');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>';
    wrap.append(b, pk);
    b.onclick = () => { pk.value = okDate(i.value) ? i.value : ''; try { pk.showPicker(); } catch { pk.focus(); pk.click(); } };
    pk.addEventListener('change', () => { i.value = pk.value; i.dispatchEvent(new Event('input', {bubbles: true})); i.dispatchEvent(new Event('change', {bubbles: true})); i.classList.remove('bad'); });
    i.addEventListener('blur', () => { const n = normDate(i.value); if (n !== i.value) { i.value = n; i.dispatchEvent(new Event('change', {bubbles: true})); } i.classList.toggle('bad', !okDate(i.value)); });
  });
}
const LAT_Q = 'input[type="number"],input[type="date"]:not(.date-pk)';
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches?.(LAT_Q) || n.querySelector?.(LAT_Q))) latinize(n.parentNode || n); })
  .observe(document.documentElement, {childList: true, subtree: true});
function formModal({title, fields, values = {}, submit = 'حفظ', after = ''}) {
  return new Promise(res => {
    openModal(`<form id="mf" novalidate><h3>${esc(title)}</h3><div class="fgrid">${fields.map(f => fieldHtml(f, values[f.k])).join('')}</div>${after}<p class="err" id="mf-err"></p><div class="mact"><button class="btn pri" type="submit">${esc(submit)}</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, () => res(null));
    fields.filter(f => f.type === 'files').forEach(f => bindFilesField($('#f_' + f.k), f, values[f.k]));
    $('#mf').onsubmit = e => {
      e.preventDefault();
      const out = {};
      for (const f of fields) {
        if (f.type === 'ro') continue;
        if (f.type === 'files') { const fe = $('#f_' + f.k); if (fe._busy) { $('#mf-err').textContent = 'انتظر حتى يكتمل رفع الملفات'; return; } out[f.k] = fe._files || []; if (f.req && !out[f.k].length) { $('#mf-err').textContent = `«${f.label}»: أضف ملفاً أو رابطاً`; return; } continue; }
        const el = $('#f_' + f.k);
        if (f.type === 'multi') out[f.k] = $$('input:checked', el).map(i => i.value);
        else if (f.type === 'check') out[f.k] = el.checked;
        else if (f.type === 'range') out[f.k] = Number(el.value) || 0;
        else if (f.type === 'number') { const t = latin(el.value).trim(); out[f.k] = t === '' ? '' : Number(t); if (t !== '' && isNaN(out[f.k])) { $('#mf-err').textContent = `«${f.label}»: أدخل رقماً صحيحاً`; el.focus(); return; } }
        else if (f.type === 'date') { out[f.k] = normDate(el.value); if (!okDate(out[f.k])) { $('#mf-err').textContent = `«${f.label}»: اكتب التاريخ بصيغة YYYY-MM-DD أو اختره من التقويم`; el.focus(); return; } }
        else out[f.k] = el.value.trim();
        if (f.req && (out[f.k] === '' || out[f.k] == null)) { $('#mf-err').textContent = `الحقل «${f.label}» مطلوب`; el.focus(); return; }
      }
      const s = fields.find(f => f.k === 'startDate'), d = fields.find(f => f.k === 'endDate' || f.k === 'dueDate');
      if (s && d && out[s.k] && out[d.k] && out[d.k] < out[s.k]) { $('#mf-err').textContent = 'تاريخ النهاية قبل تاريخ البداية'; return; }
      modalCancel = null; closeModal(); res(out);
    };
  });
}

let pdfP = null;
function loadPdf() {
  if (window.html2pdf) return Promise.resolve(window.html2pdf);
  if (!pdfP) pdfP = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'; sc.onload = () => res(window.html2pdf); sc.onerror = () => { pdfP = null; rej(new Error('تعذّر تحميل أداة PDF. تحقق من الاتصال وحاول مجدداً')); }; document.head.appendChild(sc); });
  return pdfP;
}
const fileSafe = n => String(n).replace(/[\\/:*?"<>|#&'()]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || 'تقرير';
async function exportPdf(title, html, name) {
  busy(1);
  const box = document.createElement('div');
  box.className = 'pdf-box';
  box.innerHTML = `<div class="rep pdfdoc" dir="rtl"><div class="phead">${printLogo() ? `<img src="${esc(printLogo())}" alt="">` : ''}<div><b>${esc(CFG.orgName || '')}</b><span>${esc(CFG.appName || '')}</span></div><span class="pdate">${fmtD(todayStr())}</span></div><h1 class="ptitle">${esc(title)}</h1>${html}<div class="pfoot">${esc(CFG.appName || '')} · v${APP_VERSION}</div></div>`;
  document.body.appendChild(box);
  try {
    const h2p = await loadPdf();
    rtlCanvas(true);
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await h2p().set({margin: [10, 10, 12, 10], filename: fileSafe(name || title) + '.pdf', image: {type: 'jpeg', quality: 0.95}, html2canvas: {scale: 2, useCORS: true, backgroundColor: '#ffffff', letterRendering: false, scrollX: 0, scrollY: 0}, jsPDF: {unit: 'mm', format: 'a4', orientation: 'portrait'}, pagebreak: {mode: ['avoid-all', 'css']}}).from(box.firstElementChild).save();
    toast('نُزّل ملف PDF');
  } catch (e) { console.error(e); toast(errMsg(e), 'err'); }
  finally { rtlCanvas(false); box.remove(); busy(-1); }
}
/* محرّك PDF يرسم النص من اليسار لليمين، فنرسم المقاطع العربية باتجاه RTL لتبقى علامات الترقيم في مكانها */
function rtlCanvas(on) {
  const P = CanvasRenderingContext2D.prototype;
  if (on && !P._ft0) { P._ft0 = P.fillText; P.fillText = function (t, x, y, w) { if (/[\u0600-\u06FF]/.test(t)) { const d = this.direction, a = this.textAlign; this.direction = 'rtl'; this.textAlign = 'left'; const r = w === undefined ? P._ft0.call(this, t, x, y) : P._ft0.call(this, t, x, y, w); this.direction = d; this.textAlign = a; return r; } return w === undefined ? P._ft0.call(this, t, x, y) : P._ft0.call(this, t, x, y, w); }; }
  else if (!on && P._ft0) { P.fillText = P._ft0; delete P._ft0; }
}
function printHtml(title, html) {
  $('#print-root').innerHTML = `<div class="rep"><div class="phead">${printLogo() ? `<img src="${esc(printLogo())}" alt="">` : ''}<div><b>${esc(CFG.orgName || '')}</b><span>${esc(CFG.appName || '')}</span></div><span class="pdate">${fmtD(todayStr())}</span></div><h1 class="ptitle">${esc(title)}</h1>${html}<div class="pfoot">${esc(CFG.orgName || '')} · ${esc(CFG.appName || '')} · طُبع في ${fmtD(todayStr())}</div></div>`;
  document.body.classList.add('printing');
  setTimeout(() => {
    try { window.print(); } catch (e) { toast('الطباعة غير متاحة في هذه المعاينة، وتعمل بعد نشر النظام'); }
    setTimeout(() => document.body.classList.remove('printing'), 500);
  }, 200);
}
/* ---------- الأيقونات (SVG بخط واحد) ---------- */
const IC = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  cal: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  tasks: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
  risk: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  actions: '<path d="M10 6h10M10 12h10M10 18h10"/><path d="m3 6 1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 18v-3M12 18v-6M16 18v-2"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21v-1a6 6 0 0 1 12 0v1M16 3.1a4 4 0 0 1 0 7.8M22 21v-1a6 6 0 0 0-4-5.7"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1"/>',
  msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 8 0 0 1 16 0v1"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5h13l3.5 7v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-6z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  arrowup: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  flag: '<path d="M4 22V4M4 4h13l-2 4 2 4H4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  medal: '<circle cx="12" cy="15" r="6"/><path d="M8.5 9.8 6 2h4l2 4 2-4h4l-2.5 7.8"/><path d="m12 12.5.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2-1.45-1.4 2-.3z"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
  team: '<circle cx="12" cy="7" r="3"/><circle cx="5" cy="10" r="2"/><circle cx="19" cy="10" r="2"/><path d="M7 21v-2a5 5 0 0 1 10 0v2M2 21v-1a3 3 0 0 1 4-2.8M22 21v-1a3 3 0 0 0-4-2.8"/>',
  gauge: '<path d="M3.3 17a10 10 0 1 1 17.4 0"/><path d="m12 14 4.5-4.5"/><circle cx="12" cy="14" r="1.6"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  wallet: '<path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/><path d="M3 7h16a2 2 0 0 1 2 2v3h-5a2 2 0 0 0 0 4h5"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4"/>',
  alarm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3 2 6M22 6l-3-3"/>',
  calok: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18M9 15.5l2 2 4-4"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18z"/><path d="M6 12H4a2 2 0 0 0-2 2v8h4M18 9h2a2 2 0 0 1 2 2v11h-4M10 6h4M10 10h4M10 14h4M10 18h4"/>',
  present: '<path d="M2 3h20M4 3v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3M12 16v5M8 21h8"/><path d="m8 11 3-3 2 2 3-3"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 17v-4M13 17V8M18 17v-7"/>',
  chats: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7.1-.9l.5.3a2 2 0 0 0 1.4.3L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
  box: '<path d="M21 8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12M7.5 4.3l9 5.2"/>',
  tree: '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3M12 12V8"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  book: '<path d="M2 5a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v15a2.5 2.5 0 0 0-2.5-2.5H2z"/><path d="M22 5a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3v15a2.5 2.5 0 0 1 2.5-2.5H22z"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  palette: '<circle cx="13.5" cy="6.5" r="1.2"/><circle cx="17.5" cy="10.5" r="1.2"/><circle cx="8.5" cy="7.5" r="1.2"/><circle cx="6.5" cy="12.5" r="1.2"/><path d="M12 2a10 10 0 0 0 0 20 2 2 0 0 0 2-2c0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3a2 2 0 0 1 2-2h2.4A5.6 5.6 0 0 0 22 10c0-4.4-4.5-8-10-8z"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>'
};
Object.assign(IC, {list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', chev: '<path d="m15 18-6-6 6-6"/>'});
const icon = (k, cls = '') => IC[k] ? `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${IC[k]}</svg>` : '';
const NAVI = {dashboard: 'grid', executive: 'brief', calendar: 'cal', projects: 'folder', tasks: 'tasks', risks: 'risk', actions: 'actions', alerts: 'bell', reports: 'report', users: 'users', trash: 'trash', themes: 'palette'};
function btnIcon(act) {
  if (/^(export|export-last)$/.test(act)) return 'download';
  if (/^print-/.test(act)) return 'print';
  if (act === 'pdf-report') return 'download';
  if (act === 'trash-restore') return 'history';
  if (act === 'trash-purge') return 'trash';
  if (act === 'new-report') return 'report';
  if (act === 'proj-tools') return 'layers';
  if (act === 'proj-theme') return '';
  if (/^(add-|new-)/.test(act)) return 'plus';
  if (/^(edit-|my-profile)/.test(act)) return act === 'my-profile' ? 'user' : 'edit';
  if (/^del-/.test(act)) return 'trash';
  return {'invite-org': 'user', 'bulk-req': 'upload', submit: 'upload', 'rev-ok': 'check', 'rev-back': 'info', remind: 'msg', logout: 'out', 'import-orgs': 'upload', 'import-seed': 'upload', 'import-projects': 'upload', 'reg-link': 'link', promote: 'arrowup', scores: 'target', att: 'team', 'done-action': 'check', 'reg-accept': 'check', 'send-wa': 'msg', 'demo-reset': 'clock', 'view-report': 'report', 'view-meet': 'report', changelog: 'history'}[act] || '';
}
function decorate(root) {
  $$('button[data-act], a.btn', root).forEach(b => {
    if (b.querySelector('.ic') || !(b.classList.contains('btn') || b.closest('.me'))) return;
    const k = b.tagName === 'A' ? (b.classList.contains('wa') ? 'msg' : 'link') : btnIcon(b.dataset.act);
    if (k) b.insertAdjacentHTML('afterbegin', icon(k));
  });
}

/* ---------- عناصر عرض مشتركة ---------- */
const ragPill = r => `<span class="pill c-${r}"><span class="dot b-${r}"></span>${RAG[r]}</span>`;
const ragDot = r => `<span class="dot b-${r}" title="${RAG[r]}"></span>`;
const LVN = {high: 'أولوية عالية', medium: 'أولوية متوسطة', low: 'أولوية منخفضة'};
const lvDot = lv => `<span class="dot b-${LV[lv]}" role="img" aria-label="${LVN[lv]}" title="${LVN[lv]}"></span>`;
const progBar = (v, plan) => `<div class="prog"><div class="bar" style="flex:1"><i style="width:${clamp(v, 0, 100)}%"></i>${plan != null ? `<em style="inset-inline-start:${clamp(plan, 0, 100)}%" title="المخطط ${pct(plan)}"></em>` : ''}</div><span>${pct(v)}</span></div>`;
const statusTag = (map, v) => `<span class="tag">${esc(map[v] || v || '—')}</span>`;
const projLink = pid => { const p = proj(pid); return p ? `<a href="#project-${esc(p.id)}">${esc(p.name)}</a>` : '—'; };
const empty = t => `<div class="empty">${icon('inbox', 'big')}<p>${esc(t)}</p></div>`;
const sel = (key, map, all) => `<select id="flt-${key}" data-filter="${key}"><option value="">${esc(all)}</option>${(Array.isArray(map) ? map : opts(map)).map(([k, l]) => `<option value="${esc(k)}"${S.ui[key] === k ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
const projOpts = () => visibleProjects().slice().sort(byName).map(p => [p.id, p.name]);
function alertList(list, limit) {
  if (!list.length) return empty('لا توجد تنبيهات حالياً');
  return `<ul class="list">${list.slice(0, limit || list.length).map(a => `<li>${lvDot(a.lv)}<div><a href="#project-${esc(a.pid)}" data-act="goto-alert" data-id="${esc(a.pid)}" data-tab="${esc((a.go || {}).tab || 'overview')}" data-ref="${esc((a.go || {}).ref || '')}" data-ph="${esc((a.go || {}).ph || '')}" title="انتقل إلى موضع التنبيه">${esc(a.text)}</a><small>${esc(a.kind)} · ${esc((proj(a.pid) || {}).name || '')}</small></div></li>`).join('')}</ul>`;
}
function recList(list) {
  if (!list.length) return empty('لا توصيات: المشروع يسير وفق الخطة');
  return `<ul class="list">${list.map(r => `<li>${lvDot(r.lv)}<div>${esc(r.t)}</div></li>`).join('')}</ul>`;
}
function heatMap(risks) {
  const cnt = {}; risks.forEach(r => { const k = (+r.probability || 1) + '-' + (+r.impact || 1); cnt[k] = (cnt[k] || 0) + 1; });
  let h = '';
  for (let p = 5; p >= 1; p--) {
    h += `<span class="ax">${p}</span>`;
    for (let i = 1; i <= 5; i++) { const s = p * i; h += `<div class="h-${s >= 15 ? 'high' : s >= 8 ? 'med' : 'low'}" title="الاحتمال ${p} × الأثر ${i}">${cnt[p + '-' + i] || ''}</div>`; }
  }
  h += '<span></span>' + [1, 2, 3, 4, 5].map(i => `<span class="ax" style="text-align:center">${i}</span>`).join('');
  return `<div class="heat">${h}</div><div class="legend"><span>العمودي: الاحتمال</span><span>الأفقي: الأثر</span><span><span class="dot b-red"></span>عالٍ (15+)</span><span><span class="dot b-amber"></span>متوسط (8–14)</span><span><span class="dot b-green"></span>منخفض</span></div>`;
}

/* ---------- التوجيه والإطار ---------- */
const NAV = [
  ['dashboard', 'لوحة المؤشرات'], ['executive', 'الملخص التنفيذي'], ['calendar', 'التقويم'], ['projects', 'المشاريع'], ['tenders', 'المنافسات', () => canTenders()], ['tasks', 'المهام والمعالم'],
  ['risks', 'المخاطر والقضايا'], ['actions', 'متابعة الإجراءات'], ['reports', 'تقارير الحالة'], ['kb', 'البوابة المعرفية'], ['settings', 'الإعدادات', () => isPMO()]
];
const CNAV = [['cons', 'الجمعيات المستفيدة'], ['tenders', 'المنافسات']];
const PNAV = [['portal', 'بوابتي'], ['tenders', 'المنافسات', () => isAssoc()], ['learn', 'مكتبة التعلّم', () => isAssoc()], ['chat', 'المحادثة', () => isAssoc()], ['ptasks', 'المهام المطلوبة'], ['deliveries', 'التسليمات'], ['calendar', 'التقويم'], ['kb', 'البوابة المعرفية']];
Object.assign(IC, {settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'});
const SET_VIEWS = [['users', 'المستخدمون', 'users'], ['themes', 'الثيمات', 'palette'], ['trash', 'سلة المحذوفات', 'trash']];
const setTabs = cur => `<nav class="set-tabs" aria-label="أقسام الإعدادات">${SET_VIEWS.map(([k, l, ic]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}"${cur === k ? ' aria-current="page"' : ''}>${icon(ic, 'sm')}${l}</a>`).join('')}</nav>`;
Object.assign(NAVI, {chat: 'msg', settings: 'settings', tenders: 'megaphone', cons: 'building', portal: 'grid', ptasks: 'tasks', deliveries: 'upload', kb: 'book', learn: 'medal'});
function route() {
  const h0 = decodeURIComponent(location.hash.slice(1)) || (isPartner() ? 'portal' : 'dashboard'), h = h0.startsWith('tenders') ? 'tenders' : h0;
  if (h === 'tenders' && canTenders()) return {v: 'tenders'};
  if (isPartner()) return {v: PNAV.some(n => n[0] === h) ? h : 'portal'};
  if (isCons()) return h.startsWith('org-') ? {v: 'org', id: h.slice(4)} : {v: 'cons'};
  if (h === 'settings') return {v: isPMO() ? 'users' : 'dashboard'};
  if (h.startsWith('project-')) return {v: 'project', id: h.slice(8)};
  if (h.startsWith('org-')) return {v: 'org', id: h.slice(4)};
  if (h.startsWith('register-')) return {v: 'register', id: h.slice(9)};
  if (h === 'alerts') return {v: 'alerts'};
  if (SET_VIEWS.some(v => v[0] === h)) return {v: isPMO() ? h : 'dashboard'};
  return {v: NAV.some(n => n[0] === h) ? h : 'dashboard'};
}
/* هوية المشروع لصفحات الجمعيات (الدخول والتسجيل): تُحفظ على الجهاز لتظهر من أول لحظة، وتُحدَّث من الخادم في الخلفية */
const pubHash = () => { const m = decodeURIComponent(location.hash.slice(1)).match(/^(?:assoc|register)-(.+)$/); return m ? m[1] : null; };
const PUBK = pid => 'pmo-pub-' + pid, PUBF = {};
const APBOOT = '<div class="boot ap-boot" aria-busy="true" aria-label="جارٍ التحميل"><span class="ap-spin"></span></div>';
function pubInfo(pid) {
  if (!pid) return null;
  if (!PUBF[pid]) {
    PUBF[pid] = 1;
    if (S.pub[pid] == null) { try { const c = JSON.parse(localStorage.getItem(PUBK(pid)) || 'null'); if (c && c.info) S.pub[pid] = c.info; else delete S.pub[pid]; } catch (e) {} }
    Promise.resolve(B().publicInfo(pid)).then(x => {
      S.pub[pid] = x || false;
      try { if (x) localStorage.setItem(PUBK(pid), JSON.stringify({info: x, vars: x.theme ? themeVars(x.theme) : null})); else localStorage.removeItem(PUBK(pid)); } catch (e) {}
      render();
    }).catch(() => { if (S.pub[pid] == null) S.pub[pid] = false; render(); });
  }
  return S.pub[pid];
}
const assocHash = () => { const h = decodeURIComponent(location.hash.slice(1)); return h === 'assoc' ? '' : h.startsWith('assoc-') ? h.slice(6) : null; };
const go = v => { if (location.hash.slice(1) !== v) location.hash = v; };

function shell(r, content) {
  const nAlerts = isPartner() || isCons() ? 0 : alerts().filter(a => a.lv === 'high').length;
  const cur = isCons() ? (r.v === 'tenders' ? 'tenders' : 'cons') : r.v === 'project' || r.v === 'org' ? 'projects' : SET_VIEWS.some(v => v[0] === r.v) ? 'settings' : r.v;
  const nRet = isPartner() ? vis('submissions').filter(x => x.status === 'returned').length : 0;
  const links = (isPartner() ? PNAV : isCons() ? CNAV : NAV).filter(n => !n[2] || n[2]()).map(([k, l]) => `<a href="#${k}" class="${cur === k ? 'on' : ''}"${cur === k ? ' aria-current="page"' : ''}>${icon(NAVI[k])}<span>${l}</span>${k === 'alerts' && nAlerts ? `<span class="cnt" aria-label="${nAlerts} تنبيهات عالية">${nAlerts}</span>` : ''}${k === 'tenders' && S.tnNew ? `<span class="cnt gold" aria-label="${S.tnNew} منافسة جديدة مطابقة">${S.tnNew > 99 ? '99+' : S.tnNew}</span>` : ''}${k === 'chat' && myChatUnread() ? `<span class="cnt" aria-label="${myChatUnread()} رسائل جديدة">${myChatUnread()}</span>` : ''}${k === 'deliveries' && nRet ? `<span class="cnt" aria-label="${nRet} تسليمات معادة">${nRet}</span>` : ''}</a>`).join('');

  const demo = S.mode === 'demo' ? `<div class="demo noprint"><b>وضع تجريبي</b><span>البيانات نموذجية ومحفوظة في هذا المتصفح فقط. لتشغيله فعلياً أضف إعدادات Firebase في config.js.</span><button class="btn sm" data-act="demo-reset">إعادة البيانات النموذجية</button></div>` : '';
  return `<button class="skip" data-act="skip">تخطي إلى المحتوى</button><div class="layout"><aside class="side${S.ui.navOpen ? ' open' : ''}"><button class="navtog" data-act="navtog" aria-expanded="${!!S.ui.navOpen}" aria-controls="sidenav" aria-label="القائمة">${icon(S.ui.navOpen ? 'x' : 'menu')}</button><div class="brand">${sideLogo()}<div class="bname"><b>${isAssoc() ? 'بوابة الجمعية' : isPartner() ? 'بوابة الجهات الشريكة' : isCons() ? 'بوابة المستشار' : esc(CFG.appName || 'منصة إدارة المشاريع')}</b><small${isPartner() ? '' : ' class="en" dir="ltr"'}>${esc(isPartner() ? myOrg() : isCons() ? 'Consultant Portal' : CFG.appNameEn || CFG.orgName || '')}</small></div></div>
  <nav id="sidenav" aria-label="القائمة الرئيسية">${links}</nav>
  <div class="me"><div><b>${esc(S.me.name)}</b><small>${esc(S.me.position || ROLES[role()] || '')}${S.me.org ? ' · ' + esc(S.me.org) : ''}</small></div><button data-act="my-profile">ملفي</button><button data-act="logout">${S.mode === 'demo' ? 'تبديل المستخدم' : 'تسجيل الخروج'}</button>${isPMO() ? `<button class="ver" data-act="changelog" title="سجل التحديثات">الإصدار <span dir="ltr">v${APP_VERSION}</span></button>` : ''}</div></aside>
  <main id="main" tabindex="-1"><div class="topbar noprint"><div class="clock" aria-label="التاريخ والوقت"><span class="ck-i">${icon('cal', 'sm')}<b class="ck-day"></b></span><span class="ck-g"></span><span class="ck-h"></span><span class="ck-t">${icon('clock', 'sm')}<span class="ck-hms" dir="ltr"></span><small class="ck-ap"></small></span></div><div class="tb-r"><button class="search" data-act="palette" aria-keyshortcuts="Control+K">${icon('search')}<span>ابحث أو أضف بسرعة…</span><kbd>Ctrl K</kbd></button>${isPartner() || isCons() ? '' : `<a href="#alerts" class="tb-bell${r.v === 'alerts' ? ' on' : ''}"${r.v === 'alerts' ? ' aria-current="page"' : ''} aria-label="التنبيهات${nAlerts ? ': ' + nAlerts + ' عالية الأهمية' : ''}" title="التنبيهات">${icon('bell')}<span>التنبيهات</span>${nAlerts ? `<b class="tb-n">${nAlerts > 99 ? '99+' : nAlerts}</b>` : ''}</a>`}</div></div>${demo}<div class="view${S.ui.anim ? ' enter' : ''}">${content}</div></main></div>`;
}

const SKEL = `<div class="layout skel" aria-busy="true" aria-label="جارٍ التحميل"><aside class="side"><i class="sk" style="height:70px;background:#ffffff22"></i>${'<i class="sk" style="height:34px;background:#ffffff18"></i>'.repeat(7)}</aside><main><i class="sk" style="height:40px;width:40%"></i><div class="kpis" style="margin-top:20px">${'<i class="sk" style="height:96px"></i>'.repeat(5)}</div><i class="sk" style="height:300px"></i></main></div>`;
let rq = 0;
function scheduleRender() { if (rq) return; rq = requestAnimationFrame(() => { rq = 0; render(); }); }
function render() {
  if (rq) { cancelAnimationFrame(rq); rq = 0; }
  applyTheme();
  const app = $('#app'), ae = document.activeElement, fid = ae && ae.id && app.contains(ae) ? ae.id : null;
  let caret = null; try { caret = fid ? ae.selectionStart : null; } catch (e) {}
  MC.clear();
  if (!S.ready) { app.innerHTML = pubHash() ? APBOOT : SKEL; return; }
  const r = route();
  if (r.v === 'register' && pubInfo(r.id) === undefined) { app.innerHTML = APBOOT; return; }
  if (r.v === 'register') { app.innerHTML = registerView(r.id); regRestore(r.id); const pt = S.pub[r.id] && S.pub[r.id].theme, k = pt ? 'reg:' + pt.id + (pt.updatedAt || '') : 'reg:'; if (themeKey !== k) { themeKey = k; setVars(pt ? themeVars(pt) : null); } return; }
  if (!S.me) { const ah = assocHash(); if (ah !== null) { if (ah && pubInfo(ah) === undefined) { app.innerHTML = APBOOT; return; } app.innerHTML = assocLoginView(ah); alFx(app); return; } app.innerHTML = loginView(); return; }
  if (role() === 'disabled') { app.innerHTML = disabledView(); return; }
  if (!['pmo', 'pm', 'exec', 'member', 'partner', 'assoc', 'consultant'].includes(role())) { app.innerHTML = pendingView(); return; }
  const V = isCons() ? {cons: consView, org: () => orgView(r.id), tenders: tendersView} : isPartner() ? {chat: () => isAssoc() ? assocChatView() : portalView(), tenders: tendersView, portal: () => isAssoc() ? apHome() : portalView(), learn: () => isAssoc() ? apLearnView() : portalView(), ptasks: ptasksView, deliveries: deliveriesView, calendar: calendarView, kb: kbView} : {tenders: tendersView, kb: kbView, dashboard: dashboardView, executive: executiveView, calendar: calendarView, projects: projectsView, project: () => projectView(r.id), org: () => orgView(r.id), tasks: tasksView, risks: risksView, actions: actionsView, alerts: alertsView, reports: reportsView, users: () => isPMO() ? usersView() : dashboardView(), trash: () => isPMO() ? trashView() : dashboardView(), themes: () => isPMO() ? themesView() : dashboardView()};
  const key = r.v + (r.id || '') + (r.v === 'project' ? S.ui.ptab : '');
  S.ui.anim = key !== S.ui.lastKey; S.ui.lastKey = key;
  const body = (V[r.v] || (isPartner() ? portalView : dashboardView))();
  const pillFrom = S.ui.navKey !== r.v ? navPillFrom() : null; S.ui.navKey = r.v;
  app.innerHTML = shell(r, isPMO() && SET_VIEWS.some(v => v[0] === r.v) ? setTabs(r.v) + body : body);
  decorate(app);
  if (r.v === 'tenders') tnMount();
  motionFx(app, r.v + (r.id || ''));
  navPill(pillFrom);
  if (isAssoc()) { apFx(app, S.ui.anim); if (S.ui.anim) apAnimate(app); apReveal(app); }
  fitBrand(app);
  tickClock();
  if (!fitBrand.f && document.fonts) { fitBrand.f = 1; document.fonts.ready.then(() => fitBrand(document)); }
  if (S.ui.hl) { const h = S.ui.hl; S.ui.hl = ''; setTimeout(() => flashTarget(h), 90); }
  if (S.ui.openTask) { const t = S.ui.openTask; S.ui.openTask = ''; setTimeout(() => taskCard(t), 380); }
  if (S.ui.openDg) { const g = S.ui.openDg; S.ui.openDg = null; setTimeout(() => delGroup(g.pid, g.key), 380); }
  bindWhatIf(app);
  $$('.ch-log').forEach(l => { l.scrollTop = l.scrollHeight; });
  tnNewTick();
  if (S.ui.thread && $('#rt-log')) { const q = S.data.requests.find(x => x.id === S.ui.thread), l = $('#rt-log'); if (q) { const h = reqTimeline(q); if (l.dataset.h !== String(h.length)) { l.innerHTML = h; l.dataset.h = h.length; l.scrollTop = l.scrollHeight; } } }
  const gt = $('.g-today');
  if (gt && S.ui.gScroll !== key + (S.ui.gz || '')) { S.ui.gScroll = key + (S.ui.gz || ''); const w = gt.closest('.g-wrap'); w.scrollLeft = 0; const off = gt.getBoundingClientRect().left - w.getBoundingClientRect().left - w.clientWidth / 2; w.scrollLeft += off; }
  setTimeout(() => { ensureSnapshots(); syncPublic(); syncAccess(); purgeOldTrash(); syncAttLog(); popMaybe(); }, 0);
  if (fid) { const el = document.getElementById(fid); if (el) { el.focus(); try { if (caret != null) el.setSelectionRange(caret, caret); } catch (e) {} } }
}


/* الساعة والتاريخ أعلى بطاقة المستخدم: ميلادي وهجري (أم القرى)، تتحدث كل ثانية */
const CKF = (() => { const mk = (loc, o) => { try { return new Intl.DateTimeFormat(loc, o); } catch (e) { return null; } };
  return {day: mk('ar-SA-u-ca-gregory-nu-latn', {weekday: 'long', day: 'numeric', month: 'long'}), g: mk('ar-SA-u-ca-gregory-nu-latn', {day: '2-digit', month: '2-digit', year: 'numeric'}),
    h: mk('ar-SA-u-ca-islamic-umalqura-nu-latn', {day: 'numeric', month: 'long', year: 'numeric'}), t: mk('ar-SA-u-nu-latn', {hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true})}; })();
function tickClock() {
  const els = $$('.clock'); if (!els.length) return;
  const d = new Date(), f = (k, fb) => { try { return CKF[k] ? CKF[k].format(d) : fb; } catch (e) { return fb; } };
  const day = f('day', d.toDateString()), g = f('g', dstr(d)).replace(/\u200f/g, '') + ' م', h = f('h', ''), t = f('t', d.toLocaleTimeString());
  els.forEach(c => { c.querySelector('.ck-day').textContent = day; c.querySelector('.ck-g').textContent = g; c.querySelector('.ck-h').textContent = h ? h.replace(/\s*هـ$/, '') + ' هـ' : ''; const hms = t.match(/\d{1,2}:\d{2}:\d{2}/), ap = /م|PM/i.test(t) ? 'مساءً' : /ص|AM/i.test(t) ? 'صباحاً' : ''; c.querySelector('.ck-hms').textContent = hms ? hms[0] : t; c.querySelector('.ck-ap').textContent = ap; });
}
setInterval(tickClock, 1000);
/* محاذاة الاسم الإنجليزي ليطابق عرض الاسم العربي تماماً */
function fitBrand(root) {
  $$('.bname', root).forEach(n => {
    const ar = n.querySelector('b'), en = n.querySelector('small.en');
    if (!ar || !en || !en.offsetWidth) return;
    en.style.fontSize = ''; en.style.letterSpacing = '';
    const w = ar.getBoundingClientRect().width, f = parseFloat(getComputedStyle(en).fontSize);
    for (let k = 0; k < 3; k++) { const ew = en.getBoundingClientRect().width; if (!ew) return; en.style.fontSize = (parseFloat(en.style.fontSize || f) * w / ew).toFixed(2) + 'px'; }
  });
}
function flashTarget(h) {
  const el = h === 'chat' ? $('#org-chat') : h === 'tabs' ? $('.tabs') : h.startsWith('ph:') ? $(`[data-ph="${CSS.escape(h.slice(3))}"]`) : $(`[data-rid="${CSS.escape(h)}"]`);
  if (!el) return;
  el.scrollIntoView({behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center'});
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  setTimeout(() => el.classList.remove('flash'), 2600);
}
/* ---------- الحركة: عدّاد الأرقام وانزلاق مؤشر التبويب ---------- */
const reduceMotion = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
function odometer(b) {
  const txt = b.textContent, core = txt.replace(/[\u2066-\u2069]/g, '').trim();
  if (!/^[-+]?\d[\d.,]*%?$/.test(core) || core.length > 8 || b.querySelector('*')) return;
  let i = 0;
  b.setAttribute('aria-label', core);
  b.innerHTML = `<span class="odo-w" aria-hidden="true">${[...txt].map(ch => /\d/.test(ch) ? `<span class="odo"><span style="--d:${ch};animation-delay:${(i++) * 70}ms">${'0123456789'.split('').map(n => `<i>${n}</i>`).join('')}</span></span>` : esc(ch)).join('')}</span>`;
  setTimeout(() => { if (b.isConnected) { b.textContent = txt; b.removeAttribute('aria-label'); } }, 1300 + i * 70);
}
function motionFx(app, pageKey) {
  if (reduceMotion()) { S.ui.pillFrom = null; S.ui.odoKey = pageKey; return; }
  if (S.ui.odoKey !== pageKey) { S.ui.odoKey = pageKey; $$('.kpis .kpi b', app).forEach(odometer); }
  const from = S.ui.pillFrom; S.ui.pillFrom = null;
  const bar = $('.tabs', app), on = bar && $('button.on', bar);
  if (!from || !on || (from.x === on.offsetLeft && from.y === on.offsetTop)) return;
  const g = document.createElement('i'); g.className = 'tab-ghost'; g.setAttribute('aria-hidden', 'true');
  Object.assign(g.style, {left: from.x + 'px', top: from.y + 'px', width: from.w + 'px', height: from.h + 'px'});
  bar.prepend(g); on.classList.add('arriving');
  requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(g.style, {left: on.offsetLeft + 'px', top: on.offsetTop + 'px', width: on.offsetWidth + 'px', height: on.offsetHeight + 'px'})));
  const done = () => { on.classList.remove('arriving'); g.remove(); };
  g.addEventListener('transitionend', e => { if (e.propertyName === 'left' || e.propertyName === 'top') done(); });
  setTimeout(done, 600);
}

/* ---------- مؤثرات بوابة الجمعية ----------
   أفكار مستوحاة من Magic UI (Magic Card، Border Beam، Shimmer Button، Ripple، Marquee) وReact Bits (Blur Text، Tilted Card)
   وbeUI (Sliding Number، Animated Sidebar) وAceternity UI (Aurora Background)، مكتوبة هنا بلا React وبلا مكتبات. */
function apFx(root, entering) {
  if (!isAssoc()) return;
  const reduce = AP_REDUCE();
  const h = root.querySelector('.ap-hero h1');
  if (h && entering && !reduce && !h.querySelector('.fx-w')) { const t = h.textContent.trim(); h.setAttribute('aria-label', t); h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="fx-w" style="--i:${i}" aria-hidden="true">${esc(w)}</span>`).join(' '); }
  root.querySelectorAll('.ap-kpis .kpi, .ap .panel, .ap-ev, .ap-next').forEach(el => { if (!el.querySelector(':scope>.fx-glow')) { el.classList.add('fx-spot'); el.insertAdjacentHTML('afterbegin', '<span class="fx-glow" aria-hidden="true"></span>'); } });
  root.querySelectorAll('.ap-badge.on').forEach(el => el.classList.add('fx-tilt'));
  const cta = root.querySelector('.ap-next-b .btn.pri'); if (cta) cta.classList.add('fx-shimmer');
}
/* تتبّع المؤشر: يضيء البطاقة من موضعه ويميل الشارات قليلاً (للفأرة فقط) */
(function fxPointer() {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  let raf = 0, ev = null;
  addEventListener('pointermove', e => { ev = e; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const t = ev.target; if (!t || !t.closest) return;
    const sp = t.closest('.fx-spot'); if (sp) { const r = sp.getBoundingClientRect(); sp.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); sp.style.setProperty('--my', (ev.clientY - r.top) + 'px'); }
    const tl = t.closest('.fx-tilt'); if (tl && !reduceMotion()) { const r = tl.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5; tl.style.setProperty('--rx', (-y * 10).toFixed(2) + 'deg'); tl.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg'); tl.style.setProperty('--sx', ((x + .5) * 100).toFixed(1) + '%'); }
  }); }, {passive: true});
  addEventListener('pointerout', e => { const tl = e.target.closest && e.target.closest('.fx-tilt'); if (tl && !tl.contains(e.relatedTarget)) { tl.style.removeProperty('--rx'); tl.style.removeProperty('--ry'); } }, {passive: true});
})();
/* شريط جانبي بمؤشر ينزلق بين الروابط عند التنقل */
function navPillFrom() { const a = $('#sidenav a.on'), n = $('#sidenav'); if (!a || !n) return null; return {y: a.offsetTop, h: a.offsetHeight, x: a.offsetLeft, w: a.offsetWidth}; }
function navPill(from) {
  if (!from || reduceMotion()) return;
  const n = $('#sidenav'), on = n && $('a.on', n); if (!on || Math.abs(on.offsetTop - from.y) < 2) return;
  const g = document.createElement('i'); g.className = 'nav-ghost'; g.setAttribute('aria-hidden', 'true');
  Object.assign(g.style, {top: from.y + 'px', height: from.h + 'px', left: from.x + 'px', width: from.w + 'px'});
  n.prepend(g); on.classList.add('arriving');
  requestAnimationFrame(() => requestAnimationFrame(() => Object.assign(g.style, {top: on.offsetTop + 'px', height: on.offsetHeight + 'px'})));
  const done = () => { on.classList.remove('arriving'); g.remove(); };
  g.addEventListener('transitionend', done, {once: true}); setTimeout(done, 700);
}

/* ---------- الثيمات: ألوان وشعار خاص بمستخدمين أو جهات محددة ---------- */
const hex2rgb = h => { h = String(h || '').replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return isNaN(n) ? [0, 0, 0] : [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const rgb2hex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; const [r, g, b] = c.map(f); return .2126 * r + .7152 * g + .0722 * b; };
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const darkenTo = (c, ratio, bg = [255, 255, 255]) => { let x = c; for (let k = 0; k < 40 && contrast(x, bg) < ratio; k++) x = mix(x, [0, 0, 0], .08); return x; };
const sat = c => { const mx = Math.max(...c), mn = Math.min(...c); return mx ? (mx - mn) / mx : 0; };
const hue = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return 0; let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; };
function themeVars(t) {
  const side = hex2rgb(t.side || '#17345e'), acc = hex2rgb(t.accent || '#b19452');
  const sideD = contrast(side, [255, 255, 255]) >= 4.5 ? side : darkenTo(side, 4.5);
  return {'--side': rgb2hex(sideD), '--side2': rgb2hex(mix(sideD, [255, 255, 255], .14)), '--pri': `light-dark(${rgb2hex(darkenTo(side, 4.5))}, ${rgb2hex(mix(side, [255, 255, 255], .55))})`,
    '--gold': rgb2hex(acc), '--golddk': rgb2hex(darkenTo(acc, 4.5)), '--goldsoft': `light-dark(${rgb2hex(mix(acc, [255, 255, 255], .86))}, ${rgb2hex(mix(acc, [19, 28, 46], .78))})`};
}
function activeTheme() {
  const th = S.data.themes || [];
  if (isPMO() && S.ui.previewTheme) return th.find(t => t.id === S.ui.previewTheme) || null;
  if (!S.me || isPMO()) return null;
  return th.find(t => (t.users || []).includes(S.me.id)) || (myOrg() ? th.find(t => (t.orgs || []).includes(myOrg())) : null) || projTheme();
}
/* ثيم المشروع: يُنسخ في وثيقة المشروع ليقرأه مديروه والجمعيات المسجلة فيه، وفي الصفحة العامة لرابط التسجيل */
const themeSnap = t => t ? {id: t.id, name: t.name, logo: t.logo || '', logoDark: t.logoDark || '', logoMode: logoMode(t), side: t.side, accent: t.accent, updatedAt: t.updatedAt || ''} : null;
function projTheme() {
  if (!S.me || isPMO()) return null;
  if (role() === 'assoc') return (proj(S.me.projectId) || {}).theme || null;
  if (isCons()) {
    // المستشار: ثيم المشروع المعروض حالياً (أو مشروع الجمعية المفتوحة)
    const ps = S.data.projects.filter(p => canCons(p)), r = route(), o = r.v === 'org' && S.data.orgs.find(x => x.id === r.id);
    const cur = (o && ps.find(p => p.id === o.projectId)) || ps.find(p => p.id === S.ui.cpid) || ps[0];
    return cur && cur.theme || null;
  }
  if (!['pm', 'member'].includes(role())) return null;
  const mine = S.data.projects.filter(p => p.theme && (p.managerId === S.me.id || coMgr(p).includes(S.me.id)));
  if (!mine.length) return null;
  const r = route(), cur = r.v === 'project' && mine.find(p => p.id === r.id);
  return (cur || mine.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')))[0]).theme;
}
async function projThemeForm(p) {
  const th = S.data.themes.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar')), cur = p.themeId || '';
  openModal(`<h3>ثيم المشروع</h3><p class="muted">يظهر الثيم تلقائياً لمدير المشروع والمديرين المشاركين، وللجمعيات المسجلة في المشروع، وعلى رابط نموذج التسجيل. ثيمك أنت لا يتغير.</p>
  <div class="pth-list" role="radiogroup" aria-label="ثيم المشروع">
  <label class="pth${cur ? '' : ' on'}"><input type="radio" name="pth" value=""${cur ? '' : ' checked'}><span class="pth-sw" style="--ts:#17345e;--ta:#b19452"><i></i><i></i></span><b>الثيم الافتراضي للمنصة</b></label>
  ${th.map(t => { const v = themeVars(t); return `<label class="pth${cur === t.id ? ' on' : ''}"><input type="radio" name="pth" value="${esc(t.id)}"${cur === t.id ? ' checked' : ''}><span class="pth-sw" style="--ts:${v['--side']};--ta:${v['--gold']}"><i></i><i></i></span>${t.logo ? `<img src="${esc(t.logo)}" alt="">` : ''}<b>${esc(t.name)}</b></label>`; }).join('')}
  </div>${th.length ? '' : '<p class="muted">لا توجد ثيمات بعد.</p>'}
  <div class="mact"><button class="btn pri" id="pth-save">حفظ</button><button class="btn" data-act="theme-new">ثيم جديد</button><button class="btn" data-close>إلغاء</button></div>`);
  $$('#modal-root [name="pth"]').forEach(r => r.onchange = () => $$('#modal-root .pth').forEach(l => l.classList.toggle('on', l.contains(r) && r.checked)));
  $('#pth-save').onclick = async () => {
    const id = ($('#modal-root [name="pth"]:checked') || {}).value || '', t = th.find(x => x.id === id);
    closeModal();
    await run(async () => { const patch = {themeId: id || null, theme: themeSnap(t), updatedAt: nowISO()}; await B().update('projects', p.id, patch); await publishPublic({...p, ...patch}); }, t ? `طُبّق ثيم «${t.name}» على المشروع` : 'عاد المشروع إلى الثيم الافتراضي');
  };
}
/* عند تعديل ثيم: تُحدَّث نسخته في كل مشروع يستخدمه */
async function syncProjThemes(t) {
  for (const p of S.data.projects.filter(x => x.themeId === t.id)) { const patch = {theme: themeSnap(t), updatedAt: nowISO()}; await B().update('projects', p.id, patch); await publishPublic({...p, ...patch}); }
}
/* يُحفظ ثيم المستخدم في المتصفح ليُطبَّق فوراً عند الفتح التالي، قبل وصول البيانات من Firebase */
const TCACHE_K = 'pmo-theme';
const tCache = () => { try { return JSON.parse(localStorage.getItem(TCACHE_K) || 'null'); } catch (e) { return null; } };
const tCacheSet = v => { try { if (v) localStorage.setItem(TCACHE_K, JSON.stringify(v)); else localStorage.removeItem(TCACHE_K); } catch (e) { /* مساحة المتصفح ممتلئة: نكتفي بعدم الحفظ */ } };
const cachedFor = () => { const c = tCache(); return c && S.me && c.uid === S.me.id && !(S.loaded.has('themes') && S.loaded.has('projects')) && !isPMO() ? c : null; };
let themeKey = null;
function setVars(vars) {
  const st = document.documentElement.style;
  ['--side', '--side2', '--pri', '--gold', '--golddk', '--goldsoft'].forEach(v => st.removeProperty(v));
  if (vars) Object.entries(vars).forEach(([v, x]) => st.setProperty(v, x));
  const mt = $('meta[name="theme-color"]'); if (mt) mt.content = vars ? vars['--side'] : '#17345e';
}
function applyTheme() {
  if (!S.me) { if (themeKey && String(themeKey).startsWith('reg:') && route().v !== 'register' && assocHash() === null) { themeKey = null; setVars(null); } return; }
  const c = cachedFor();
  if (c) { if (themeKey !== 'c:' + c.id) { themeKey = 'c:' + c.id; setVars(c.vars); } return; }
  const t = activeTheme(), k = t ? t.id + (t.updatedAt || '') : '';
  if (k !== themeKey) { themeKey = k; setVars(t ? themeVars(t) : null); }
  if (isPMO() || !S.loaded.has('themes') || !S.loaded.has('projects')) return;
  if (!t) { if (tCache()) tCacheSet(null); return; }
  const logo = logoMode(t) === 'card' ? t.logo : darkSrc(t), prev = tCache();
  if (hasLogo(t) && !logo) return;
  if (!prev || prev.uid !== S.me.id || prev.k !== k || prev.logo !== logo) tCacheSet({uid: S.me.id, id: t.id, k, name: t.name, vars: themeVars(t), mode: logoMode(t), logo});
}
/* نسخة بيضاء من الشعار للقائمة الداكنة: الخلفية البيضاء تُزال، والأجزاء الداكنة والرمادية تصبح بيضاء، والألوان المميزة تبقى */
const LIGHT = new Map();
const logoMode = t => t.logoDark ? 'plain' : t.logoMode || (t.logoCard === false ? 'plain' : 'white');
const hasLogo = t => !!(t && (t.logo || t.logoDark));
/* شعار الخلفية الغامقة: النسخة المرفوعة لها إن وُجدت، وإلا يُشتق من الشعار الأساسي */
const darkSrc = t => !t ? '' : t.logoDark || (!t.logo ? '' : logoMode(t) === 'white' ? lightNow(t.logo) : t.logo);
function lightLogo(src) {
  if (LIGHT.has(src)) return LIGHT.get(src);
  const p = readImg(src).then(img => {
    const sc = Math.min(1, 640 / Math.max(img.naturalWidth || 640, img.naturalHeight || 1)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round((img.naturalWidth || 640) * sc)); c.height = Math.max(1, Math.round((img.naturalHeight || 200) * sc));
    const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height);
    const d = x.getImageData(0, 0, c.width, c.height), px = d.data;
    for (let i = 0; i < px.length; i += 4) {
      const a = px[i + 3]; if (!a) continue;
      const col = [px[i], px[i + 1], px[i + 2]], L = lum(col), S = sat(col);
      if (S < .35 || L < .045) { const k = Math.max(0, Math.min(1, (.93 - L) / .7)); px[i] = px[i + 1] = px[i + 2] = 255; px[i + 3] = Math.round(a * k); }
      else px[i + 3] = Math.round(a * Math.max(0, Math.min(1, (.97 - L) / .25)));
    }
    x.putImageData(d, 0, 0);
    const out = c.toDataURL('image/png'); LIGHT.set(src, out); return out;
  }).catch(() => src);
  LIGHT.set(src, p); return p;
}
const lightNow = src => { const v = LIGHT.get(src); if (typeof v === 'string') return v; if (!v) lightLogo(src).then(() => scheduleRender()); return ''; };
function themeLogoHtml(t, cls) {
  const m = logoMode(t);
  if (m === 'card') return `<div class="logocard th${cls ? ' ' + cls : ''}"><img src="${esc(t.logo)}" alt="${esc(t.name)}"></div>`;
  const src = darkSrc(t);
  return src ? `<img class="logo-plain${cls ? ' ' + cls : ''}" src="${esc(src)}" alt="${esc(t.name)}">` : `<div class="logo-plain logo-wait${cls ? ' ' + cls : ''}" aria-hidden="true"></div>`;
}
function sideLogo() {
  const c = cachedFor();
  if (c) return !c.logo ? '' : c.mode === 'card' ? `<div class="logocard th"><img src="${esc(c.logo)}" alt="${esc(c.name)}"></div>` : `<img class="logo-plain" src="${esc(c.logo)}" alt="${esc(c.name)}">`;
  const t = activeTheme();
  if (hasLogo(t)) return themeLogoHtml(t);
  return LOGO_L ? `<img class="logo-plain" src="${esc(LOGO_L)}" alt="${esc(CFG.orgName || '')}">` : '';
}
const printLogo = () => { const t = activeTheme(); return t && t.logo ? t.logo : CFG.logo || ''; };
/* استخراج لوني الهوية من الشعار: اللون الداكن الغالب للقائمة، واللون المميز للتمييز */
function logoColors(img) {
  const c = document.createElement('canvas'), W = 80, H = Math.max(1, Math.round(80 * img.naturalHeight / Math.max(1, img.naturalWidth)));
  c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(img, 0, 0, W, H);
  const px = x.getImageData(0, 0, W, H).data, bins = new Map();
  for (let i = 0; i < px.length; i += 4) { if (px[i + 3] < 140) continue; const col = [px[i], px[i + 1], px[i + 2]], L = lum(col); if (L > .9) continue; const key = col.map(v => v >> 4).join(','); const b = bins.get(key) || {n: 0, s: [0, 0, 0]}; b.n++; b.s = b.s.map((v, j) => v + col[j]); bins.set(key, b); }
  const cols = [...bins.values()].map(b => ({c: b.s.map(v => v / b.n), n: b.n})).sort((a, b) => b.n - a.n);
  if (!cols.length) return {side: '#17345e', accent: '#b19452'};
  const darks = cols.filter(o => lum(o.c) < .18), side = (darks[0] || cols[0]).c;
  const acc = cols.filter(o => sat(o.c) > .28 && lum(o.c) > .06 && (Math.abs(hue(o.c) - hue(side)) > 28 || Math.abs(lum(o.c) - lum(side)) > .25) && o !== darks[0]).sort((a, b) => b.n * sat(b.c) - a.n * sat(a.c))[0];
  return {side: rgb2hex(lum(side) < .18 ? side : darkenTo(side, 7)), accent: rgb2hex(acc ? acc.c : mix(side, [255, 255, 255], .45))};
}
const readImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('تعذّر قراءة الصورة')); i.src = src; });
async function fileToLogo(f) {
  if (f.size > 3 * 1024 * 1024) throw new Error('حجم الشعار كبير. الحد الأقصى 3 ميغابايت');
  const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(new Error('تعذّر قراءة الملف')); r.readAsDataURL(f); });
  const img = await readImg(url);
  if (/svg/.test(f.type) && url.length < 250000) return {url, img};
  const sc = Math.min(1, 520 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * sc); c.height = Math.round(img.naturalHeight * sc); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const out = c.toDataURL('image/png'); return {url: out.length < 600000 ? out : c.toDataURL('image/webp', .9), img};
}
function themesView() {
  const th = S.data.themes.slice().sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
  const who = t => [...S.data.projects.filter(p => p.themeId === t.id).map(p => `<span class="tag gold">${icon('folder', 'sm')}مشروع: ${esc(p.name)}</span>`), ...(t.orgs || []).map(o => `<span class="tag">${icon('building', 'sm')}${esc(o)}</span>`), ...(t.users || []).map(u => `<span class="tag">${esc(userName(u))}</span>`)].join('') || '<span class="muted">غير مرتبط بأحد بعد</span>';
  return `<div class="head"><div><h1>الثيمات</h1><p>ثيم خاص بجهة أو مستخدمين محددين أو بمشروع كامل (من زر «ثيم المشروع» داخل المشروع): شعاره وألوانه تظهر لهم فقط. ثيمك أنت لا يتغير.</p></div><div class="tools"><button class="btn pri" data-act="theme-new">ثيم جديد</button></div></div>
  ${S.ui.previewTheme ? `<div class="banner">${icon('eye', 'sm')}تعاين الآن ثيم «${esc((th.find(t => t.id === S.ui.previewTheme) || {}).name || '')}» كما يراه أصحابه. <button class="btn sm" data-act="theme-preview" data-id="${esc(S.ui.previewTheme)}">إنهاء المعاينة</button></div>` : ''}
  ${th.length ? `<div class="th-grid">${th.map(t => { const v = themeVars(t); return `<section class="panel th-card"><div class="th-prev" style="--ts:${v['--side']};--ta:${v['--gold']}"><div class="th-side">${hasLogo(t) ? `<div class="${logoMode(t) === 'card' ? 'th-lc' : 'th-lp'}"><img src="${esc(logoMode(t) === 'card' ? t.logo : darkSrc(t) || t.logo)}" alt=""></div>` : ''}<i></i><i class="on"></i><i></i></div><div class="th-main"><b></b><span></span><span></span><em></em></div></div>
    <h3>${esc(t.name)}</h3><div class="th-sw"><span style="background:${v['--side']}" title="لون القائمة"></span><span style="background:${v['--gold']}" title="لون التمييز"></span><code dir="ltr">${esc(t.side)} · ${esc(t.accent)}</code></div>
    <div class="th-who">${who(t)}</div>
    <div class="acts"><button class="btn sm${S.ui.previewTheme === t.id ? ' pri' : ''}" data-act="theme-preview" data-id="${esc(t.id)}">${S.ui.previewTheme === t.id ? 'إنهاء المعاينة' : 'معاينة'}</button><button class="btn sm" data-act="theme-edit" data-id="${esc(t.id)}">تعديل</button><button class="btn sm del" data-act="theme-del" data-id="${esc(t.id)}">حذف</button></div></section>`; }).join('')}</div>`
  : `<section class="panel"><div class="empty">${icon('palette', 'big')}<p>لا توجد ثيمات بعد. أنشئ ثيماً وارفع شعار الجهة، فتُستخرج ألوانها تلقائياً.</p></div></section>`}`;
}
const dropIn = (src, k) => (src ? `<img src="${esc(src)}" alt=""><button type="button" class="th-x" aria-label="إزالة الشعار" title="إزالة">${icon('x', 'sm')}</button><small class="th-chg">اضغط للتغيير</small>` : `${icon('upload', 'big')}<b>${k === 'lt' ? 'ارفع الشعار الأساسي' : 'ارفع النسخة البيضاء'}</b><small class="muted">SVG أو PNG أو JPG${k === 'lt' ? '، وتُستخرج الألوان منه' : ''}</small>`) + `<input type="file" accept="image/svg+xml,image/png,image/jpeg,image/webp" aria-label="${k === 'lt' ? 'شعار الخلفية الفاتحة' : 'شعار الخلفية الغامقة'}">`;
/* «يظهر لـ»: بطاقات قابلة للاختيار مع بحث وعدّاد وتحديد الكل، وتنبيه لمن هو مرتبط بثيم آخر */
function thAudience(v, orgs, us, t) {
  const other = S.data.themes.filter(x => !t || x.id !== t.id), takenO = o => (other.find(x => (x.orgs || []).includes(o)) || {}).name, takenU = u => (other.find(x => (x.users || []).includes(u)) || {}).name;
  const nOrg = o => S.data.users.filter(u => (u.org || '').trim() === o && u.role !== 'pending').length;
  const ini = n => String(n || '؟').replace(/^(م|د|أ|ا)\.\s*/, '').trim().split(/\s+/).filter(w => !/^[—\-–·]$/.test(w)).slice(0, 2).map(w => (w.length > 3 && w.startsWith('ال') ? w.slice(2) : w)[0]).join('');
  const item = (name, val, on, title, sub, lead, tk) => `<label class="tha-it${on ? ' on' : ''}" data-q="${esc((title + ' ' + sub).toLowerCase())}"><input type="checkbox" name="${name}" value="${esc(val)}"${on ? ' checked' : ''}><span class="tha-box" aria-hidden="true">${icon('check', 'sm')}</span>${lead}<span class="tha-tx"><b>${esc(title)}</b><small>${sub ? esc(sub) : ''}${tk ? `<em class="tha-tk" title="سيظهر لهم أول ثيم يطابقهم">مرتبط بثيم «${esc(tk)}»</em>` : ''}</small></span></label>`;
  const grp = (k, ic, title, hint, items) => `<div class="tha-g" data-g="${k}"><div class="tha-gh"><span class="tha-gt">${icon(ic, 'sm')}<b>${title}</b><span class="tha-n" data-n="${k}">0</span></span><small class="muted">${hint}</small><span class="tha-ga"><button type="button" class="linkbtn" data-tha-all="${k}">تحديد الكل</button><button type="button" class="linkbtn" data-tha-none="${k}">إلغاء</button></span></div><div class="tha-list">${items}</div></div>`;
  const oh = orgs.map(o => { const n = nOrg(o); return item('th-org', o, v.orgs.includes(o), o, n ? cnt(n, 'مستخدم واحد', 'مستخدمان', 'مستخدمين', 'مستخدماً') : 'لا يوجد مستخدمون بعد', `<span class="tha-av org">${icon('building', 'sm')}</span>`, takenO(o)); }).join('');
  const uh = us.map(u => item('th-user', u.id, v.users.includes(u.id), u.name || u.email || '', [ROLES[u.role] || '', u.org || ''].filter(Boolean).join(' · '), `<span class="tha-av">${esc(ini(u.name))}</span>`, takenU(u.id))).join('');
  return `<fieldset class="wide tha" id="tha"><legend>${icon('users', 'sm')}يظهر لـ</legend>
  <div class="tha-top"><p class="muted">اختر جهة فيظهر الثيم لكل من يطابق حقل «الجهة» في ملفه اسمها، أو اختر مستخدمين بعينهم.</p><span class="tha-sum" id="tha-sum" aria-live="polite"></span></div>
  <label class="tha-find">${icon('search', 'sm')}<input type="search" id="tha-q" placeholder="ابحث باسم جهة أو مستخدم…" autocomplete="off" aria-label="بحث في الجهات والمستخدمين"></label>
  ${orgs.length ? grp('org', 'building', 'الجهات', 'يشمل كل مستخدمي الجهة الحاليين والقادمين', oh) : ''}
  ${grp('user', 'users', 'المستخدمون', 'لمستخدمين محددين بغض النظر عن جهتهم', uh || '<p class="muted tha-empty0">لا يوجد مستخدمون</p>')}
  <p class="muted tha-none" id="tha-none" hidden>لا توجد نتائج مطابقة للبحث</p></fieldset>`;
}
const cnt = (n, one, two, few, many) => n === 1 ? one : n === 2 ? two : n + ' ' + (n <= 10 ? few : many);
function thAudienceBind() {
  const box = $('#tha'); if (!box) return;
  const paint = () => {
    const c = {}; ['org', 'user'].forEach(k => { c[k] = box.querySelectorAll(`[data-g="${k}"] input:checked`).length; const n = box.querySelector(`[data-n="${k}"]`); if (n) { n.textContent = c[k]; n.classList.toggle('z', !c[k]); } });
    box.querySelectorAll('.tha-it').forEach(l => l.classList.toggle('on', l.querySelector('input').checked));
    $('#tha-sum').innerHTML = c.org || c.user ? `${icon('check', 'sm')}مختار: ${[c.org ? cnt(c.org, 'جهة واحدة', 'جهتان', 'جهات', 'جهة') : '', c.user ? cnt(c.user, 'مستخدم واحد', 'مستخدمان', 'مستخدمين', 'مستخدماً') : ''].filter(Boolean).join(' و')}` : '<span class="muted">لم يُختر أحد بعد: الثيم لن يظهر لأحد</span>';
  };
  box.addEventListener('change', paint);
  box.addEventListener('click', e => { const a = e.target.closest('[data-tha-all],[data-tha-none]'); if (!a) return; const k = a.dataset.thaAll || a.dataset.thaNone, on = !!a.dataset.thaAll;
    box.querySelectorAll(`[data-g="${k}"] .tha-it:not([hidden]) input`).forEach(i => { i.checked = on; }); paint(); });
  $('#tha-q').addEventListener('input', e => { const q = e.target.value.trim().toLowerCase(); let any = 0;
    box.querySelectorAll('.tha-g').forEach(g => { let n = 0; g.querySelectorAll('.tha-it').forEach(l => { const h = !!q && !l.dataset.q.includes(q); l.hidden = h; if (!h) n++; }); g.hidden = !!q && !n; any += n; });
    $('#tha-none').hidden = !q || !!any; });
  paint();
}
async function themeForm(t) {
  const orgs = [...new Set([...S.data.users.map(u => (u.org || '').trim()), ...S.data.orgs.map(o => (o.name || '').trim())].filter(Boolean))].sort((a, b) => a.localeCompare(b, 'ar'));
  const us = S.data.users.filter(u => u.role !== 'pending' && u.id !== S.me.id).sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
  const v = {name: '', logo: '', logoCard: true, side: '#17345e', accent: '#b19452', orgs: [], users: [], ...(t || {})};
  openModal(`<h3>${t ? 'تعديل الثيم' : 'ثيم جديد'}</h3>
  <form id="thf" class="form" novalidate>
  <label class="wide">اسم الثيم *<input id="th-name" required value="${esc(v.name)}" placeholder="مثال: ثيم جمعية أفق للتطوير"></label>
  <div class="wide th-logo"><div class="th-slots"><div class="th-slot lt"><div class="th-slot-h"><b>شعار للخلفية الفاتحة</b><small class="muted">يظهر في الشهادات والطباعة والمستندات</small></div><div class="th-drop" id="th-drop-lt">${dropIn(v.logo, 'lt')}</div></div><div class="th-slot dk"><div class="th-slot-h"><b>شعار للخلفية الغامقة</b><small class="muted">يظهر في القائمة الجانبية وصفحات الدخول والتسجيل (اختياري)</small></div><div class="th-drop" id="th-drop-dk">${dropIn(v.logoDark, 'dk')}</div></div></div>
  <div class="th-cols"><label>لون القائمة الجانبية والعناوين<span class="th-ci"><input type="color" id="th-side" value="${esc(v.side)}"><input id="th-side-t" class="th-hex" dir="ltr" maxlength="7" spellcheck="false" autocomplete="off" value="${esc(v.side)}" aria-label="رمز لون القائمة (Hex)" placeholder="#17345e"></span></label>
  <label>لون التمييز (الأزرار والخطوط والأيقونات)<span class="th-ci"><input type="color" id="th-acc" value="${esc(v.accent)}"><input id="th-acc-t" class="th-hex" dir="ltr" maxlength="7" spellcheck="false" autocomplete="off" value="${esc(v.accent)}" aria-label="رمز لون التمييز (Hex)" placeholder="#b19452"></span></label>
  <label id="th-card-l">طريقة عرض الشعار في القائمة <small class="muted">(عند عدم رفع شعار للخلفية الغامقة)</small><select id="th-card"><option value="white"${logoMode(v) === 'white' ? ' selected' : ''}>نسخة بيضاء تلقائية بلا خلفية (مستحسن)</option><option value="plain"${logoMode(v) === 'plain' ? ' selected' : ''}>الشعار كما هو بلا خلفية (للشعارات البيضاء أصلاً)</option><option value="card"${logoMode(v) === 'card' ? ' selected' : ''}>داخل بطاقة بيضاء</option></select></label>
  <button type="button" class="btn sm" id="th-auto"${v.logo || v.logoDark ? '' : ' disabled'}>${icon('palette', 'sm')}إعادة استخراج الألوان من الشعار</button></div></div>
  <div class="wide th-live" id="th-live"></div>
  ${thAudience(v, orgs, us, t)}
  <div class="mact wide"><button class="btn pri" type="submit">حفظ الثيم</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, null, true);
  thAudienceBind();
  let logo = v.logo || '', logoDk = v.logoDark || '', img = logo ? await readImg(logo).catch(() => null) : logoDk ? await readImg(logoDk).catch(() => null) : null;
  const side = $('#th-side'), acc = $('#th-acc');
  const live = () => { const tv = themeVars({side: side.value, accent: acc.value}); [[side, '#th-side-t'], [acc, '#th-acc-t']].forEach(([c, h]) => { const el = $(h); if (el && document.activeElement !== el) { el.value = c.value; el.classList.remove('bad'); } });
    $('#th-card').disabled = !!logoDk; $('#th-card-l').classList.toggle('off', !!logoDk); $('#th-drop-dk').style.setProperty('--dk', tv['--side']);
    const lm = logoDk ? 'plain' : $('#th-card').value, base = logoDk || logo;
    const lsrc = logoDk ? logoDk : logo && lm === 'white' ? (typeof LIGHT.get(logo) === 'string' ? LIGHT.get(logo) : (lightLogo(logo).then(() => $('#th-live') && live()), logo)) : logo;
    $('#th-live').innerHTML = `<div class="th-prev big" style="--ts:${tv['--side']};--ta:${tv['--gold']}"><div class="th-side">${base ? `<div class="${lm === 'card' ? 'th-lc' : 'th-lp'}"><img src="${esc(lsrc)}" alt=""></div>` : ''}<i></i><i class="on"></i><i></i><i></i></div><div class="th-main">${logo ? `<img class="th-mlogo" src="${esc(logo)}" alt="">` : '<b></b>'}<span></span><span></span><em></em></div></div><small class="muted">معاينة مصغّرة: القائمة الغامقة بشعارها، والمساحة الفاتحة بشعار الخلفية الفاتحة. تباين النص مضبوط تلقائياً.</small>`; };
  [side, acc, $('#th-card')].forEach(el => el.addEventListener('input', live)); live();
  [[side, '#th-side-t'], [acc, '#th-acc-t']].forEach(([c, h]) => { const el = $(h);
    const val = () => { let x = el.value.trim().replace(/^#?/, '#').toLowerCase(); if (/^#[0-9a-f]{3}$/.test(x)) x = '#' + x.slice(1).split('').map(d => d + d).join(''); return /^#[0-9a-f]{6}$/.test(x) ? x : null; };
    el.addEventListener('input', () => { const x = val(); el.classList.toggle('bad', !x && el.value.trim().length >= 4); if (x) { c.value = x; live(); } });
    el.addEventListener('blur', () => { const x = val(); el.value = x || c.value; el.classList.remove('bad'); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } }); });
  const bind = k => { const d = $('#th-drop-' + k); d.querySelector('input[type=file]').onchange = e => e.target.files[0] && setLogo(e.target.files[0], k); const x = d.querySelector('.th-x'); if (x) x.onclick = e => { e.preventDefault(); e.stopPropagation(); if (k === 'lt') logo = ''; else logoDk = ''; d.innerHTML = dropIn('', k); bind(k); $('#th-auto').disabled = !(logo || logoDk); live(); }; };
  const setLogo = async (f, k) => { try { const r = await fileToLogo(f); if (k === 'lt') logo = r.url; else logoDk = r.url; const first = !img || k === 'lt'; if (first) img = r.img; $('#th-drop-' + k).innerHTML = dropIn(r.url, k); bind(k); $('#th-auto').disabled = false;
    if (first) { const c = logoColors(r.img); side.value = c.side; acc.value = c.accent; toast('استُخرجت ألوان الهوية من الشعار، ويمكنك تعديلها'); } else toast('رُفع شعار الخلفية الغامقة');
    live(); } catch (e) { toast(errMsg(e), 'err'); } };
  ['lt', 'dk'].forEach(k => { bind(k); const dr = $('#th-drop-' + k); dr.addEventListener('dragover', e => { e.preventDefault(); dr.classList.add('over'); }); dr.addEventListener('dragleave', () => dr.classList.remove('over')); dr.addEventListener('drop', e => { e.preventDefault(); dr.classList.remove('over'); if (e.dataTransfer.files[0]) setLogo(e.dataTransfer.files[0], k); }); });
  $('#th-auto').onclick = () => { if (img) { const c = logoColors(img); side.value = c.side; acc.value = c.accent; live(); } };
  $('#thf').onsubmit = async e => {
    e.preventDefault();
    const name = $('#th-name').value.trim(); if (!name) { $('#th-name').focus(); toast('اكتب اسم الثيم', 'err'); return; }
    const rec = {name, logo: logo || '', logoDark: logoDk || '', logoMode: $('#th-card').value, logoCard: $('#th-card').value === 'card', side: side.value, accent: acc.value, orgs: $$('[name="th-org"]:checked').map(x => x.value), users: $$('[name="th-user"]:checked').map(x => x.value), updatedAt: nowISO()};
    const taken = S.data.themes.filter(x => !t || x.id !== t.id).flatMap(x => [...(x.users || []).filter(u => rec.users.includes(u)).map(u => userName(u)), ...(x.orgs || []).filter(o => rec.orgs.includes(o))]);
    if (taken.length && !await confirmBox(`مرتبط بثيم آخر أيضاً: ${[...new Set(taken)].join('، ')}. سيظهر لهم أول ثيم يطابقهم. متابعة؟`, 'متابعة')) return;
    closeModal();
    await run(async () => { if (t) { await B().update('themes', t.id, rec); await syncProjThemes({...t, ...rec}); } else await B().add('themes', {...rec, createdAt: nowISO(), createdBy: S.me.id}); }, t ? 'حُفظ الثيم' : 'أُنشئ الثيم');
  };
}

/* ---------- إشعار القبول بالبريد (عبر Google Apps Script) ---------- */
/* الطريقة الأولى (Firebase): المنصة تكتب الرسالة في مجموعة mail، وإضافة «Trigger Email from Firestore» ترسلها */
function approvalHtml(name, role) {
  const url = location.origin + location.pathname, app = CFG.appName || 'منصة إدارة المشاريع';
  return `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:560px;margin:auto;border:1px solid #e3e6ee;border-radius:14px;overflow:hidden"><div style="background:#17345e;color:#fff;padding:18px 22px;border-bottom:4px solid #b19452"><b style="font-size:18px">${esc(app)}</b><br><span style="opacity:.8;font-size:13px">${esc(CFG.appNameEn || '')}</span></div><div style="padding:22px;color:#14223a;line-height:1.9;font-size:15px"><p style="margin-top:0">مرحباً ${esc(name)}،</p><p>يسعدنا إبلاغك بأن حسابك في <b>${esc(app)}</b> قد فُعّل، وصلاحيتك: <b>${esc(role)}</b>.</p><p>تستطيع الدخول الآن بنفس الطريقة التي سجّلت بها:</p><p style="text-align:center;margin:24px 0"><a href="${esc(url)}" style="background:#17345e;color:#fff;text-decoration:none;padding:12px 28px;border-radius:10px;font-weight:bold;display:inline-block">الدخول إلى المنصة</a></p><p style="color:#5d6679;font-size:13px">إن لم تطلب هذا الحساب، تجاهل هذه الرسالة.</p></div><div style="background:#f4f5f8;color:#5d6679;font-size:12px;padding:12px 22px;text-align:center">${esc(CFG.orgName || '')}</div></div>`;
}
const mailOf = uid => (need('mail'), S.data.mail).filter(m => m.uid === uid).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)))[0];
function mailBadge(u) {
  if (u.role === 'pending' || u.role === 'disabled' || (S.me && u.id === S.me.id)) return '';
  if (CFG.mailVia !== 'firebase') return u.notifiedAt
    ? `<button class="btn sm ml-b done" data-act="notify-approval" data-id="${esc(u.id)}" title="أُبلغ في ${esc(fmtD(String(u.notifiedAt).slice(0, 10)))}. اضغط لإعادة الإرسال">${icon('check', 'sm')}أُبلغ بالقبول</button>`
    : `<button class="btn sm ml-b" data-act="notify-approval" data-id="${esc(u.id)}" title="رسالة قبول جاهزة للإرسال">${icon('msg', 'sm')}إشعار القبول</button>`;
  const m = mailOf(u.id), st = m && m.delivery && m.delivery.state;
  if (!m) return `<button class="btn sm ml-b" data-act="notify-approval" data-id="${esc(u.id)}" title="إرسال إشعار القبول بالبريد">${icon('msg', 'sm')}إرسال إشعار</button>`;
  if (st === 'SUCCESS') return `<span class="ml-s ok" title="${esc(fmtD((m.createdAt || '').slice(0, 10)))}">${icon('check', 'sm')}أُرسل الإشعار</span>`;
  if (st === 'ERROR') return `<button class="btn sm ml-b err" data-act="notify-approval" data-id="${esc(u.id)}" title="${esc(m.delivery.error || '')}">${icon('info', 'sm')}تعذّر الإرسال، أعد المحاولة</button>`;
  return `<span class="ml-s" title="بانتظار إضافة البريد في Firebase">${icon('clock', 'sm')}قيد الإرسال</span>`;
}
/* الإشعار اليدوي: نص جاهز يُرسل عبر الواتساب أو البريد أو يُنسخ — بلا أي خدمة مدفوعة */
const waPhone = ph => { let d = String(ph || '').replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g, ''); if (!d) return ''; if (d.startsWith('00')) d = d.slice(2); if (d.startsWith('05') && d.length === 10) d = '966' + d.slice(1); else if (d.startsWith('5') && d.length === 9) d = '966' + d; return d.length >= 10 ? d : ''; };
function approvalText(u, role) {
  const url = location.origin + location.pathname, app = CFG.appName || 'منصة إدارة المشاريع';
  return `مرحباً ${u.name || ''}،\n\nيسعدنا إبلاغك بأن حسابك في «${app}» قد فُعّل، وصلاحيتك: ${role}.\n\nتستطيع الدخول الآن بنفس الطريقة التي سجّلت بها (حساب Google أو البريد وكلمة المرور):\n${url}\n\nمع التحية،\n${S.me.name || ''}\n${CFG.orgName || ''}`;
}
function manualNotify(u, newRole) {
  const role = ROLES[newRole] || newRole, txt = approvalText(u, role), ph = waPhone(u.phone);
  const subj = `تم قبول حسابك في ${CFG.appName || 'منصة إدارة المشاريع'}`;
  openModal(`<h3>إشعار قبول ${esc(u.name || '')}</h3><p class="muted" style="margin-top:0">رسالة جاهزة. أرسلها بالطريقة التي تناسبك، ويمكنك تعديل النص قبل الإرسال.</p>
  <textarea id="nt-txt" class="nt-txt" rows="11" dir="rtl" aria-label="نص الإشعار">${esc(txt)}</textarea>
  <div class="nt-to">${u.phone ? `${icon('msg', 'sm')}<span dir="ltr">${esc(u.phone)}</span>` : `<span class="muted">لا يوجد رقم جوال في ملفه، فسيطلب منك الواتساب اختيار جهة الاتصال.</span>`}${u.email ? ` · <span dir="ltr">${esc(u.email)}</span>` : ''}</div>
  <div class="mact nt-act"><button class="btn pri nt-wa" id="nt-wa">${icon('msg', 'sm')}إرسال عبر الواتساب</button>${u.email ? `<button class="btn" id="nt-mail">${icon('report', 'sm')}فتح في البريد</button>` : ''}<button class="btn" id="nt-copy">${icon('copy', 'sm')}نسخ النص</button><button class="btn" data-close>إغلاق</button></div>`, null, true);
  const done = how => { B().update('users', u.id, {notifiedAt: nowISO(), notifiedVia: how}).catch(e => console.warn('notified', e)); };
  const cur = () => $('#nt-txt').value;
  $('#nt-wa').onclick = () => { window.open(`https://wa.me/${ph}?text=${encodeURIComponent(cur())}`, '_blank', 'noopener'); done('whatsapp'); toast('فُتح الواتساب برسالة القبول'); };
  if (u.email) $('#nt-mail').onclick = () => { location.href = `mailto:${encodeURIComponent(u.email)}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(cur())}`; done('email'); };
  $('#nt-copy').onclick = async () => { try { await navigator.clipboard.writeText(cur()); } catch (e) { $('#nt-txt').select(); document.execCommand('copy'); } done('copy'); toast('نُسخ نص الإشعار'); };
}
async function notifyApproval(u, newRole, manual) {
  if (CFG.mailVia !== 'firebase' && !CFG.mailHook) { manualNotify(u, newRole); return; }
  if (!u.email) { toast(`لا يوجد بريد مسجّل لـ ${u.name}`, 'err'); return; }
  if (CFG.mailVia === 'firebase') {
    const role = ROLES[newRole] || newRole;
    try {
      await B().add('mail', {to: u.email, uid: u.id, by: S.me.id, createdAt: nowISO(), message: {subject: `تم قبول حسابك في ${CFG.appName || 'منصة إدارة المشاريع'}`, html: approvalHtml(u.name || '', role), text: `مرحباً ${u.name || ''}، فُعّل حسابك في ${CFG.appName || 'المنصة'} بصلاحية ${role}. رابط الدخول: ${location.origin + location.pathname}`}});
      toast(`أُرسل إشعار القبول إلى ${u.email}`);
    } catch (e) { toast('تعذّر إرسال إشعار القبول: ' + errMsg(e), 'err'); }
    return;
  }
  if (!CFG.mailHook) { if (manual) toast('إشعار البريد غير مفعّل بعد في config.js', 'err'); return; }
  try {
    const idToken = await B().idToken(); if (!idToken) { if (manual) toast('إرسال البريد يعمل في النسخة الفعلية فقط', 'err'); return; }
    const r = await fetch(CFG.mailHook, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({idToken, uid: u.id, url: location.origin + location.pathname})});
    const j = await r.json().catch(() => ({}));
    if (j.ok) { toast(`أُرسل إشعار القبول إلى ${u.email}`); B().update('users', u.id, {notifiedAt: nowISO()}).catch(() => {}); }
    else toast('تعذّر إرسال إشعار القبول' + (j.error ? `: ${j.error}` : ''), 'err');
  } catch (e) { console.warn('mail', e); toast('تعذّر الاتصال بخدمة البريد. تحقق من رابط mailHook', 'err'); }
}

/* ---------- سلة المحذوفات والتراجع ---------- */
const TRASH_CACHE = new Map();
const TRASH_DAYS = 30;
const stripId = o => { const {id, ...r} = o || {}; return r; };
async function softDelete(col, id, title) {
  const x = col === 'projects' ? proj(id) : findIn(col, id); if (!x) throw new Error('العنصر غير موجود');
  const pid = col === 'projects' ? id : (x.projectId || '');
  const kids = col === 'projects' ? CHILD.flatMap(c => S.data[c].filter(k => k.projectId === id).map(k => ({col: c, id: k.id, data: stripId(k)}))) : [];
  const rec = {col, docId: id, title: String(title || x.title || x.name || '').slice(0, 200), projectId: pid, projectName: (proj(pid) || {}).name || '', data: stripId(x), kids, deletedAt: nowISO(), deletedBy: S.me.id, byName: S.me.name || ''};
  const tid = await B().add('trash', rec);
  TRASH_CACHE.set(tid, {...rec, id: tid});
  for (const k of kids) await B().remove(k.col, k.id);
  await B().remove(col, id);
  return tid;
}
async function restoreTrash(tid) {
  const t = S.data.trash.find(x => x.id === tid) || TRASH_CACHE.get(tid); if (!t) throw new Error('لم يعد العنصر موجوداً في السلة');
  if (t.col !== 'projects' && t.projectId && !proj(t.projectId)) throw new Error('مشروع هذا العنصر محذوف. استعد المشروع أولاً');
  await B().put(t.col, t.docId, t.data);
  for (const k of (t.kids || [])) await B().put(k.col, k.id, k.data);
  await B().remove('trash', tid); TRASH_CACHE.delete(tid);
}
async function trashFlow(col, id, title, msg) {
  if (!await confirmBox(msg || `حذف «${title}»؟ يُنقل إلى سلة المحذوفات ويمكنك استعادته.`)) return false;
  let tid = null;
  const ok = await run(async () => { tid = await softDelete(col, id, title); });
  if (ok && tid) toastUndo(`حُذف «${String(title).slice(0, 40)}» ونُقل إلى سلة المحذوفات`, () => restoreTrash(tid));
  return ok;
}
function toastUndo(msg, fn) {
  const el = document.createElement('div');
  el.className = 'toast undo'; el.setAttribute('role', 'status');
  el.innerHTML = icon('check') + `<span>${esc(msg)}</span><button type="button" class="undo-b">${icon('history')}تراجع</button><i class="undo-bar"></i>`;
  $('#toasts').appendChild(el);
  const t = setTimeout(() => el.remove(), 10000);
  const b = el.querySelector('button');
  b.onclick = async () => { b.disabled = true; clearTimeout(t); el.querySelector('span').textContent = 'جارٍ الاستعادة…'; try { busy(1); await fn(); el.remove(); toast('تم التراجع واستُعيد العنصر'); } catch (e) { el.remove(); toast(errMsg(e), 'err'); } finally { busy(-1); } };
  b.focus({preventScroll: true});
}
/* بيانات مؤكدة من الخادم (لا من التخزين المحلي) قبل أي كتابة تلقائية مبنية عليها */
const fresh = (...c) => S.mode !== 'firebase' || c.every(x => S.srv.has(x));
const need = c => { const b = B(); if (b && b.need) b.need(c); };
function purgeOldTrash() {
  if (!isPMO() || !S.loaded.has('trash') || !fresh('trash') || purgeOldTrash.done) return; purgeOldTrash.done = 1;
  const lim = addDays(todayStr(), -TRASH_DAYS);
  S.data.trash.filter(t => (t.deletedAt || '').slice(0, 10) < lim).forEach(t => B().remove('trash', t.id).catch(e => console.warn('purge', e)));
}
function trashView() {
  need('trash'); if (!S.loaded.has('trash')) return `<div class="head"><div><h1>سلة المحذوفات</h1></div></div><div class="empty">جارٍ تحميل سلة المحذوفات…</div>`;
  const list = S.data.trash.slice().sort((a, b) => String(b.deletedAt).localeCompare(String(a.deletedAt)));
  const age = t => diffDays(todayStr(), (t.deletedAt || '').slice(0, 10));
  return `<div class="head"><div><h1>سلة المحذوفات</h1><p>كل ما حُذف من المنصة. يبقى العنصر هنا ${TRASH_DAYS} يوماً ثم يُحذف نهائياً.</p></div></div>
  <section class="panel">${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>العنصر</th><th>النوع</th><th>المشروع</th><th>حذفه</th><th>تاريخ الحذف</th><th>يُحذف نهائياً بعد</th><th></th></tr></thead><tbody>
  ${list.map(t => `<tr><td><b>${esc(t.title || '—')}</b>${(t.kids || []).length ? `<br><small class="muted">ومعه ${t.kids.length} بنداً تابعاً</small>` : ''}</td><td>${esc(COLL[t.col] || t.col)}</td><td>${esc(t.col === 'projects' ? '—' : t.projectName || '—')}</td><td>${esc(t.byName || userName(t.deletedBy))}</td>
  <td class="n">${t.deletedAt ? new Date(t.deletedAt).toLocaleString('en-GB', {dateStyle: 'short', timeStyle: 'short'}) : ''}</td><td class="n">${Math.max(0, TRASH_DAYS - age(t))} يوماً</td>
  <td class="acts"><button class="btn sm pri" data-act="trash-restore" data-id="${esc(t.id)}">استعادة</button>${isPMO() ? `<button class="btn sm del" data-act="trash-purge" data-id="${esc(t.id)}">حذف نهائي</button>` : ''}</td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty">${icon('check', 'big')}<p>السلة فارغة</p></div>`}</section>`;
}

/* ---------- ساعات العمل: الوقت النشط داخل المنصة بالدقيقة لكل ساعة ---------- */
const WT = {last: Date.now(), pend: {}, day: ''};
['pointerdown', 'keydown', 'wheel', 'touchstart', 'mousemove'].forEach(ev => addEventListener(ev, () => { WT.last = Date.now(); }, {passive: true, capture: true}));
setInterval(() => {
  if (!S.me || !S.ready || role() === 'pending' || role() === 'disabled' || document.visibilityState !== 'visible' || Date.now() - WT.last > 5 * 60000) return;
  const d = new Date(), day = dstr(d), h = pad(d.getHours());
  if (WT.day && day !== WT.day) flushAct();
  WT.day = day; WT.pend[h] = (WT.pend[h] || 0) + 1;
}, 60000);
async function flushAct() {
  const p = WT.pend; if (!S.me || !WT.day || !Object.keys(p).length) return;
  WT.pend = {};
  try { await B().track(WT.day, p); } catch (e) { console.warn('track', e); Object.entries(p).forEach(([h, m]) => { WT.pend[h] = (WT.pend[h] || 0) + m; }); }
}
setInterval(flushAct, 5 * 60000);
addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushAct(); });
addEventListener('pagehide', flushAct);
/* ---------- حالة الاتصال: نبضة كل دقيقتين أثناء الاستخدام، وإشارة خروج عند إخفاء الصفحة أو إغلاقها ---------- */
const PR = {at: 0, on: null};
const prOK = () => S.me && S.ready && S.mode && !['pending', 'disabled'].includes(role());
function ping(on, force) {
  if (!prOK()) return;
  const now = Date.now();
  if (!force && PR.on === on && now - PR.at < 110000) return;
  PR.at = now; PR.on = on;
  B().ping?.(dstr(new Date()), on)?.catch?.(e => console.warn('ping', e));
}
setInterval(() => { if (document.visibilityState === 'visible' && Date.now() - WT.last <= 5 * 60000) ping(true); else if (PR.on) ping(false, true); }, 30000);
addEventListener('visibilitychange', () => ping(document.visibilityState === 'visible', true));
addEventListener('pagehide', () => ping(false, true));
const ONLINE_MS = 4 * 60000;
function presence(uid) {
  let seen = '', on = false;
  for (const a of S.data.activity) if (a.uid === uid && a.seen && a.seen > seen) { seen = a.seen; on = a.on !== false; }
  const t = seen ? new Date(seen).getTime() : 0;
  return {online: !!t && on && Date.now() - t < ONLINE_MS, t};
}
function agoTxt(t) {
  if (!t) return 'لا يوجد ظهور مسجّل بعد';
  const m = Math.floor((Date.now() - t) / 60000);
  if (m < 1) return 'آخر ظهور: قبل أقل من دقيقة';
  if (m < 60) return `آخر ظهور: قبل ${m} د`;
  const h = Math.floor(m / 60); if (h < 24) return `آخر ظهور: قبل ${h} س`;
  const d = Math.floor(h / 24); return `آخر ظهور: قبل ${d} ${d === 1 ? 'يوم' : d === 2 ? 'يومين' : d <= 10 ? 'أيام' : 'يوماً'}`;
}
function presDot(uid) {
  const p = uid === S.me?.id ? {online: true, t: Date.now()} : presence(uid);
  const tip = p.online ? 'متصل الآن على المنصة' : 'غير متصل — ' + agoTxt(p.t);
  return `<span class="pres ${p.online ? 'on' : 'off'}" data-pres="${esc(uid)}" role="img" aria-label="${esc(tip)}" title="${esc(tip)}"></span>`;
}
setInterval(() => { $$('[data-pres]').forEach(el => { const w = document.createElement('span'); w.innerHTML = presDot(el.dataset.pres); el.replaceWith(w.firstChild); }); }, 30000);
const actOf = (uid, day) => S.data.activity.find(a => a.uid === uid && a.date === day);
const actMins = a => a ? Object.values(a.h || {}).reduce((x, y) => x + (+y || 0), 0) : 0;
const hm = m => { m = Math.round(m); const h = Math.floor(m / 60), r = m % 60; return h ? `${h} س${r ? ' ' + r + ' د' : ''}` : `${r} د`; };
function activityProfile(uid) {
  const u = user(uid); if (!u) return;
  const t0 = todayStr(), day = S.ui.actDay || t0, a = actOf(uid, day), hrs = a ? a.h || {} : {};
  const hs = Object.keys(hrs).filter(k => +hrs[k] > 0).map(Number), lo = hs.length ? Math.min(7, ...hs) : 7, hi = hs.length ? Math.max(18, ...hs) : 18;
  const W = 640, H = 210, L = 34, B2 = 26, T = 14, n = hi - lo + 1, bw = (W - L - 8) / n;
  const bars = Array.from({length: n}, (_, k) => { const h = lo + k, m = Math.min(60, +hrs[pad(h)] || 0), bh = m / 60 * (H - T - B2), x = L + k * bw;
    return `<g><rect x="${(x + 3).toFixed(1)}" y="${(H - B2 - bh).toFixed(1)}" width="${(bw - 6).toFixed(1)}" height="${bh.toFixed(1)}" rx="4" class="ab${m >= 45 ? ' hi' : ''}" style="animation-delay:${k * 25}ms"><title>${pad(h)}:00 – ${pad(h + 1)}:00 · ${m} دقيقة</title></rect>${m ? `<text x="${(x + bw / 2).toFixed(1)}" y="${(H - B2 - bh - 4).toFixed(1)}" text-anchor="middle" class="av">${m}</text>` : ''}<text x="${(x + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="at">${h > 12 ? h - 12 : h}${h < 12 ? 'ص' : 'م'}</text></g>`; }).join('');
  const grid = [0, 15, 30, 45, 60].map(v => { const y = H - B2 - v / 60 * (H - T - B2); return `<line x1="${L}" x2="${W - 4}" y1="${y}" y2="${y}" class="ag"/><text x="${L - 6}" y="${y + 4}" text-anchor="end" class="at">${v}</text>`; }).join('');
  const days = Array.from({length: 14}, (_, k) => addDays(t0, k - 13)), tot = days.map(d => actMins(actOf(uid, d))), mx = Math.max(60, ...tot);
  const wk = days.slice(-7).map(d => actMins(actOf(uid, d))), wkAvg = wk.reduce((x, y) => x + y, 0) / 7;
  const dbars = days.map((d, k) => { const m = tot[k], bh = m / mx * 90, x = 6 + k * 45; return `<g class="ad${d === day ? ' on' : ''}" data-act="act-day" data-id="${esc(uid)}" data-day="${d}" role="button" tabindex="0"><title>${fmtD(d)} · ${hm(m)}</title><rect x="${x}" y="${100 - bh}" width="34" height="${Math.max(bh, 1)}" rx="4"/><text x="${x + 17}" y="${96 - bh}" text-anchor="middle" class="av">${m ? (m / 60).toFixed(1) : ''}</text><text x="${x + 17}" y="116" text-anchor="middle" class="at">${fmtD(d).slice(0, 5)}</text></g>`; }).join('');
  const total = actMins(a);
  openModal(`<h3>ساعات عمل ${esc(u.name)}</h3><p class="muted" style="margin-top:0">${esc(ROLES[u.role] || '')}${u.org ? ' · ' + esc(u.org) : ''}</p>
  <div class="act-sum"><div><small>${day === t0 ? 'اليوم' : fmtD(day)}</small><b>${hm(total)}</b></div><div><small>بداية ونهاية النشاط</small><b>${hs.length ? `${pad(Math.min(...hs))}:00 – ${pad(Math.max(...hs) + 1)}:00` : '—'}</b></div><div><small>متوسط آخر 7 أيام</small><b>${hm(wkAvg)}</b></div><div><small>مجموع آخر 7 أيام</small><b>${hm(wk.reduce((x, y) => x + y, 0))}</b></div></div>
  <h4 class="act-h">التوزيع خلال ${day === t0 ? 'اليوم' : 'يوم ' + fmtD(day)} (دقائق نشاط في كل ساعة)</h4>
  ${total ? `<svg class="actc" viewBox="0 0 ${W} ${H}" role="img" aria-label="دقائق النشاط في كل ساعة">${grid}${bars}</svg>` : `<div class="empty"><p>لا يوجد نشاط مسجّل في هذا اليوم</p></div>`}
  <h4 class="act-h">آخر 14 يوماً (ساعات) <small class="muted">اضغط أي يوم لعرض تفاصيله</small></h4>
  <svg class="actd" viewBox="0 0 640 122" role="img" aria-label="ساعات النشاط في آخر 14 يوماً">${dbars}</svg>
  <p class="muted act-note">يُحسب الوقت النشط داخل المنصة فقط: الصفحة مفتوحة أمام المستخدم مع تفاعل (نقر أو كتابة أو تمرير) خلال آخر 5 دقائق. العمل خارج المنصة لا يظهر هنا.</p>
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`, () => { S.ui.actDay = ''; }, true);
}
function demoActivity() {
  if (S.mode !== 'demo' || S.data.activity.length) return;
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  S.data.users.filter(u => u.role !== 'pending').forEach(u => { for (let k = 0; k < 14; k++) { const d = addDays(todayStr(), -k), wd = parseD(d).getDay(); if (wd === 5 || wd === 6) continue; const h = {}, st = rnd(7, 9), en = rnd(14, 17); for (let x = st; x <= en; x++) if (Math.random() > .15) h[pad(x)] = rnd(10, 60); S.data.activity.push({id: u.id + '_' + d, uid: u.id, date: d, h}); } });
  Demo.save();
}

/* ---------- الدخول ---------- */
function loginView() {
  const art = `<div class="art">${LOGO_L ? `<img class="logo-plain big" src="${esc(LOGO_L)}" alt="${esc(CFG.orgName || '')}">` : ''}<h1>${esc(CFG.appName || 'منصة إدارة المشاريع')}</h1>${CFG.appNameEn ? `<p class="en" dir="ltr">${esc(CFG.appNameEn)}</p>` : ''}<p>متابعة المشاريع والمهام والمخاطر والميزانيات في مكان واحد، مع تنبيهات مبكرة وتقارير حالة وملخص تنفيذي للإدارة.</p></div>`;
  if (S.mode === 'demo') {
    const us = S.data.users.filter(u => u.role !== 'pending');
    return `<div class="login">${art}<div class="form"><div class="lbox"><h2>تجربة النظام</h2><p class="muted">وضع تجريبي ببيانات نموذجية. اختر مستخدماً لترى النظام بصلاحيات دوره.</p>
    <div class="users">${us.map(u => `<button data-act="demo-login" data-id="${esc(u.id)}"><span><b>${esc(u.name)}</b><br><small class="muted">${esc(u.org || u.email)}</small></span><span class="tag">${esc(ROLES[u.role])}</span></button>`).join('')}</div></div></div></div>`;
  }
  const su = S.ui.signup;
  return `<div class="login">${art}<div class="form"><form class="lbox" data-form="${su ? 'signup' : 'login'}" novalidate>
    <h2>${su ? 'إنشاء حساب' : 'تسجيل الدخول'}</h2>
    ${su ? '<label class="muted">الاسم الكامل<input id="l-name" autocomplete="name" required></label>' : ''}
    <label class="muted">البريد الإلكتروني<input id="l-email" type="email" autocomplete="email" dir="ltr" required></label>
    <label class="muted">كلمة المرور<input id="l-pw" type="password" autocomplete="${su ? 'new-password' : 'current-password'}" dir="ltr" required></label>
    <p class="err" id="l-err"></p>
    <button class="btn pri" type="submit">${su ? 'إنشاء الحساب' : 'دخول'}</button>
    <div class="or">أو</div>
    <button class="btn" type="button" data-act="google">الدخول بحساب Google</button>
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap">
      <button class="linkbtn" type="button" data-act="toggle-signup">${su ? 'لديّ حساب: تسجيل الدخول' : 'ليس لديّ حساب: إنشاء حساب'}</button>
      ${su ? '' : '<button class="linkbtn" type="button" data-act="forgot">نسيت كلمة المرور</button>'}
    </div>
    ${su ? '<p class="muted" style="font-size:13px">بعد إنشاء الحساب يفعّله مدير مكتب المشاريع ويحدد دورك.</p>' : ''}
  </form></div></div>`;
}
async function dropInvite(email) {
  if (!email) return;
  try { await B().remove('invites', String(email).toLowerCase()); } catch (e) { console.warn('invite', e); }
}
function disabledView() {
  return `<div class="boot"><div class="lbox" style="text-align:center"><h2>تم إيقاف حسابك</h2><p class="muted">حسابك (${esc(S.me.email || '')}) موقوف حالياً ولا يملك صلاحية الدخول إلى ${esc(CFG.appName || 'المنصة')}. إن كان ذلك خطأ فتواصل مع مدير مكتب المشاريع.</p><button class="btn" data-act="logout">تسجيل الخروج</button></div></div>`;
}
function pendingView() {
  return `<div class="boot"><div class="lbox" style="text-align:center"><h2>حسابك بانتظار التفعيل</h2><p class="muted">مرحباً ${esc(S.me.name)}. أُبلغ مدير مكتب المشاريع بتسجيلك، وستظهر لك المشاريع بعد أن يحدد دورك. لا حاجة لإعادة تحميل الصفحة.</p><button class="btn" data-act="logout">تسجيل الخروج</button></div></div>`;
}

/* ---------- لوحة المؤشرات ---------- */
function portfolio() {
  const ps = visibleProjects();
  const active = ps.filter(p => p.status === 'active');
  const ms = active.map(M);
  const budget = active.reduce((a, p) => a + (+p.budget || 0), 0), spent = active.reduce((a, p) => a + (+p.spent || 0), 0);
  const avg = budget > 0 ? active.reduce((a, p) => a + M(p).actual * (+p.budget || 0), 0) / budget : (ms.length ? ms.reduce((a, m) => a + m.actual, 0) / ms.length : 0);
  const rag = {green: 0, amber: 0, red: 0, hold: 0, done: 0}; ps.forEach(p => rag[M(p).rag]++);
  const openRisks = vis('risks').filter(r => r.status !== 'closed');
  const overdue = vis('tasks').filter(t => t.status !== 'done' && t.dueDate && t.dueDate < todayStr() && (proj(t.projectId) || {}).status === 'active');
  return {ps, active, budget, spent, avg, rag, openRisks, high: openRisks.filter(r => score(r) >= 15), overdue};
}
function ragStack(rag) {
  const tot = Object.values(rag).reduce((a, b) => a + b, 0) || 1;
  return `<div class="stackbar">${['green', 'amber', 'red', 'hold', 'done'].filter(k => rag[k]).map(k => `<i class="b-${k}" style="width:${rag[k] / tot * 100}%" title="${RAG[k]}: ${rag[k]}"></i>`).join('')}</div>
  <div class="legend">${['green', 'amber', 'red', 'hold', 'done'].map(k => `<span><span class="dot b-${k}"></span>${RAG[k]}: <b>${rag[k]}</b></span>`).join('')}</div>`;
}

function upcoming(pid, days = 14) {
  const t0 = todayStr(), lim = addDays(t0, days), ids = pid ? new Set([pid]) : visibleIds(), out = [];
  S.data.tasks.filter(t => ids.has(t.projectId) && t.milestone && t.status !== 'done' && t.dueDate && t.dueDate <= lim).forEach(t => out.push({d: t.dueDate, kind: 'معلم', t: t.title, pid: t.projectId, who: userName(t.assigneeId)}));
  S.data.deliverables.filter(d => ids.has(d.projectId) && d.status !== 'done' && d.due && d.due <= lim).forEach(d => out.push({d: d.due, kind: 'تقرير', t: d.title, pid: d.projectId, who: DST[d.status]}));
  S.data.events.filter(e => ids.has(e.projectId) && e.status === 'planned' && e.date && e.date <= lim).forEach(e => out.push({d: e.date, kind: EVT[e.type] || 'فعالية', t: e.title, pid: e.projectId, who: e.presenter || ''}));
  S.data.actions.filter(a => ids.has(a.projectId) && a.status !== 'done' && a.dueDate && a.dueDate <= addDays(t0, 7)).forEach(a => out.push({d: a.dueDate, kind: 'إجراء', t: a.title, pid: a.projectId, who: userName(a.ownerId)}));
  return out.sort((a, b) => a.d.localeCompare(b.d));
}
function upcomingList(list, showProj) {
  if (!list.length) return empty('لا توجد استحقاقات قريبة');
  const t0 = todayStr();
  return `<ul class="list">${list.map(x => { const n = diffDays(x.d, t0); return `<li>${lvDot(n < 0 ? 'high' : n <= 3 ? 'medium' : 'low')}<div><b>${esc(x.t)}</b><small>${esc(x.kind)} · ${fmtD(x.d)} · ${n < 0 ? 'متأخر ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}${x.who ? ' · ' + esc(x.who) : ''}${showProj ? ' · ' + projLink(x.pid) : ''}</small></div></li>`; }).join('')}</ul>`;
}
function indTable(list, can) {
  return `<div class="scroll"><table class="stack"><thead><tr><th>المؤشر</th><th>المستهدف</th><th>المحقق</th><th style="min-width:140px">التقدم</th><th>وسيلة التحقق</th><th>الدورية</th>${can ? '<th></th>' : ''}</tr></thead><tbody>
  ${list.map(i => { const v = indVal(i), p = indPct(i); return `<tr><td><b>${esc(i.name)}</b><br><small class="muted">${esc(i.method || '')}</small></td><td>${+i.target > 0 ? `<b>${indFmt(i, +i.target)}</b>` : ''}${i.targetText ? `<br><small class="muted">${esc(i.targetText)}</small>` : ''}</td><td class="n"><b>${indFmt(i, v)}</b>${i.auto ? '<br><small class="muted">يُحسب تلقائياً</small>' : ''}</td><td>${p != null ? progBar(p) : '<small class="muted">بلا مستهدف رقمي</small>'}</td><td>${esc(i.verification || '—')}</td><td>${esc(i.frequency || '—')}</td>${can ? `<td class="acts"><button class="btn sm" data-act="edit-ind" data-id="${esc(i.id)}">تعديل</button></td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>`;
}
function timeline(p) {
  const phs = (p.phases || []).slice().sort((a, b) => a.start.localeCompare(b.start));
  if (!phs.length) return empty('لم تُعرَّف مراحل للمشروع بعد');
  const s = parseD(p.startDate || phs[0].start), e = parseD(addDays(p.endDate || phs[phs.length - 1].end, 1)), span = (e - s) / 864e5 || 1;
  const pos = d => clamp((parseD(d) - s) / 864e5 / span * 100, 0, 100), tp = pos(todayStr());
  return `<div class="tl">${phs.map(ph => { const i = phaseInfo(p, ph), l = pos(ph.start), w = Math.max(2, pos(addDays(ph.end, 1)) - l), st = i.late ? 'late' : i.st;
    return `<div class="tl-row"><div class="tl-name"><b>${esc(ph.name)}</b><small>${fmtD(ph.start)} – ${fmtD(ph.end)}</small></div><div class="tl-track"><i class="tl-bar st-${st}" style="inset-inline-start:${l}%;width:${w}%" title="${pct(i.prog)}"><span style="width:${i.prog}%"></span></i>${tp > 0 && tp < 100 ? `<em style="inset-inline-start:${tp}%"></em>` : ''}</div><div class="tl-st"><b>${pct(i.prog)}</b><small class="${i.late ? 'c-red' : ''}">${PHST[i.st]}${i.late ? ' · متأخرة' : ''}</small></div></div>`; }).join('')}
  <div class="legend"><span><span class="dot" style="background:var(--gold)"></span>اليوم</span><span><span class="dot b-done"></span>مكتملة</span><span><span class="dot" style="background:var(--pri)"></span>جارية</span><span><span class="dot b-red"></span>متأخرة</span><span><span class="dot b-hold"></span>لم تبدأ</span></div></div>`;
}
const FN_IC = {reg: 'inbox', acc: 'check', enb: 'layers', app: 'target', grad: 'medal'};
function funnel(pid) {
  const ind = k => indsOf(pid).find(i => i.auto === k);
  const rows = [['reg', 'سجّلت'], ['acc', 'قُبلت'], ['enb', 'انتقلت للتمكين'], ['app', 'انتقلت للتطبيق'], ['grad', 'تخرّجت']].map(([k, l]) => ({k, l, v: AUTO[k][1](pid), t: +(ind(k) || {}).target || 0}));
  const max = Math.max(1, ...rows.map(r => Math.max(r.v, r.t)));
  return `<div class="fnl">${rows.map((r, n) => { const ach = r.t ? Math.round(r.v / r.t * 100) : null, prev = rows[n - 1], conv = prev && prev.v ? Math.round(r.v / prev.v * 100) : null;
    return `${n ? `<div class="fnl-conv" aria-hidden="${conv == null}"><i></i><span><small>انتقال</small> <bdi>${conv == null ? '—' : conv + '%'}</bdi></span></div>` : ''}<div class="fnl-row st-${r.k}${r.v ? '' : ' nil'}" style="--i:${n}"><span class="fnl-ic">${icon(FN_IC[r.k])}</span><div class="fnl-b"><div class="fnl-h"><b>${r.l}</b><span class="fnl-n"><b>${r.v}</b>${r.t ? `<small>/ ${r.t}</small>` : ''}</span></div><div class="fnl-bar">${r.t ? `<i class="t" style="transform:scaleX(${(r.t / max).toFixed(3)})"></i>` : ''}<i class="v" style="transform:scaleX(${(r.v / max).toFixed(3)})"></i></div>${ach != null ? `<small class="fnl-p ${ach >= 100 ? 'c-green' : ach >= 50 ? '' : 'muted'}"><bdi>${ach}%</bdi> من المستهدف</small>` : ''}</div></div>`; }).join('')}
  <div class="legend"><span><span class="dot" style="background:var(--side)"></span>المحقق</span><span><span class="dot" style="background:var(--soft2)"></span>المستهدف</span></div></div>`;
}
function dashboardView() {
  const P = portfolio(), al = alerts(), up = upcoming(null, 14);
  const pv = P.active.slice().sort((a, b) => M(a).sv - M(b).sv);
  const openActs = vis('actions').filter(a => a.status !== 'done'), lateActs = openActs.filter(a => a.dueDate && a.dueDate < todayStr());
  const withPhases = P.active.filter(p => (p.phases || []).length);
  const inds = P.active.flatMap(p => indsOf(p.id).filter(i => +i.target > 0).sort((a, b) => (+a.code || 0) - (+b.code || 0))).slice(0, 8);
  return `<div class="head"><div><h1>لوحة المؤشرات</h1><p>${P.active.length === 1 ? esc(P.active[0].name) + ' · ' : ''}حتى ${fmtD(todayStr())} · اضغط أي رقم لعرض تفاصيله</p></div></div>
  <div class="kpis dk">
    <button class="kpi ring-k" data-act="drill" data-k="progress">${ring(P.avg, 78)}<span><small>الإنجاز الفعلي</small><b>${pct(P.avg)}</b><span>المخطط ${pct(avg(P.active.map(p => M(p).planned)) || 0)}</span></span></button>
    ${P.budget > 0 ? `<div class="kpi has-ic">${icon('wallet', 'kico')}<small>المصروف من الميزانية</small><b>${pct(P.spent / P.budget * 100)}</b><span>${money(P.spent)} من ${money(P.budget)}</span></div>` : `<button class="kpi has-ic${lateActs.length ? ' warn' : ''}" data-act="drill" data-k="acts">${icon('actions', 'kico')}<small>إجراءات مفتوحة</small><b>${openActs.length}</b><span>${lateActs.length} متأخرة</span></button>`}
    <button class="kpi has-ic${P.overdue.length ? ' warn' : ''}" data-act="drill" data-k="overdue">${icon('alarm', 'kico')}<small>مهام متأخرة</small><b>${P.overdue.length}</b><span>في المشاريع النشطة</span></button>
    <button class="kpi has-ic${P.high.length ? ' warn' : ''}" data-act="drill" data-k="risks">${icon('risk', 'kico')}<small>مخاطر عالية مفتوحة</small><b>${P.high.length}</b><span>من ${P.openRisks.length} مفتوحة</span></button>
    <button class="kpi has-ic" data-act="drill" data-k="upcoming">${icon('cal', 'kico')}<small>استحقاقات 14 يوماً</small><b>${up.length}</b><span>تقارير وفعاليات ومعالم</span></button>
  </div>
  ${inds.length ? `<section class="panel" style="margin-bottom:16px"><h2>${icon('gauge', 'sm')}المؤشرات الرئيسية ${P.active.length === 1 ? `<a href="#project-${esc(P.active[0].id)}" data-act="ptab-kpis" data-id="${esc(P.active[0].id)}">كل المؤشرات</a>` : ''}</h2>${kpiGrid(inds)}</section>` : ''}
  <div class="grid g2">
    ${withPhases.map(p => `<section class="panel" style="grid-column:1/-1"><h2>${icon('layers', 'sm')}مراحل ${esc(p.name)} <a href="#project-${esc(p.id)}">فتح المشروع</a></h2>${timeline(p)}</section>`).join('')}
    <section class="panel"><h2>${icon('bell', 'sm')}أهم التنبيهات <a href="#alerts">الكل (${al.length})</a></h2>${alertList(al, 6)}</section>
    <section class="panel"><h2>${icon('calok', 'sm')}الاستحقاقات خلال 14 يوماً</h2>${upcomingList(up.slice(0, 10), P.active.length > 1)}</section>
    ${withPhases.length === 1 ? `<section class="panel"><h2>${icon('flag', 'sm')}مسار تصفية الجمعيات</h2>${funnel(withPhases[0].id)}</section>` : ''}

    <section class="panel"><h2>${icon('chart', 'sm')}الإنجاز الفعلي مقابل المخطط</h2>
      ${pv.length ? `<div class="pv">${pv.map(p => { const m = M(p); return `<div class="row"><a href="#project-${esc(p.id)}">${ragDot(m.rag)}${esc(p.name)}</a><div class="bars"><div><span style="width:3.5em">الفعلي</span><div class="bar"><i style="width:${m.actual}%"></i></div><span>${pct(m.actual)}</span></div><div class="plan"><span style="width:3.5em">المخطط</span><div class="bar"><i style="width:${m.planned}%"></i></div><span>${pct(m.planned)}</span></div></div></div>`; }).join('')}</div>` : empty('لا توجد مشاريع نشطة')}
      <h2 style="margin-top:20px">${icon('folder', 'sm')}حالة المشاريع</h2>${ragStack(P.rag)}</section>
    <section class="panel"><h2>${icon('risk', 'sm')}خريطة المخاطر المفتوحة</h2>${heatMap(P.openRisks)}</section>
  </div>`;
}
/* ---------- الملخص التنفيذي ---------- */
function executiveHtml() {
  const P = portfolio();
  const red = P.active.filter(p => M(p).rag === 'red');
  const decisions = red.flatMap(p => recs(p).filter(r => r.lv === 'high').slice(0, 2).map(r => ({p, r})));
  const topRisks = P.openRisks.slice().sort((a, b) => score(b) - score(a)).slice(0, 5);
  const lead = `من بين ${P.active.length} مشاريع نشطة: ${P.rag.green} على المسار، و${P.rag.amber} تحتاج انتباهاً، و${P.rag.red} متعثرة. متوسط الإنجاز ${pct(P.avg)}، والمصروف ${money(P.spent)} من ميزانية إجمالية ${money(P.budget)} (${pct(P.budget ? P.spent / P.budget * 100 : 0)}).`;
  return `<p style="font-size:17px;margin:0 0 14px">${esc(lead)}</p>
  ${ragStack(P.rag)}
  <h4>المشاريع</h4>
  <div class="scroll"><table class="stack"><thead><tr><th>المشروع</th><th>الحالة</th><th>الإنجاز (الفعلي / المخطط)</th><th>الميزانية المصروفة</th><th>الانتهاء المتوقع</th><th>أبرز ملاحظة</th></tr></thead><tbody>
  ${P.active.slice().sort((a, b) => M(a).sv - M(b).sv).map(p => { const m = M(p), a = alerts(p.id)[0]; return `<tr><td><b>${esc(p.name)}</b><br><small class="muted">${esc(userName(p.managerId))}</small></td><td>${ragPill(m.rag)}</td><td class="n">${pct(m.actual)} / ${pct(m.planned)}</td><td class="n">${pct(m.budget ? m.spent / m.budget * 100 : 0)}</td><td class="n">${m.forecastEnd ? fmtD(m.forecastEnd) + (m.delay > 0 ? ` <small class="c-red">(+${m.delay} يوم)</small>` : '') : fmtD(p.endDate)}</td><td>${a ? esc(a.text) : '—'}</td></tr>`; }).join('') || '<tr><td colspan="6">لا توجد مشاريع نشطة</td></tr>'}
  </tbody></table></div>
  ${P.active.filter(p => indsOf(p.id).length).map(p => `<h4>مؤشرات ${esc(p.name)}</h4>${indTable(indsOf(p.id).filter(i => +i.target > 0).sort((a, b) => (+a.code || 0) - (+b.code || 0)), false)}`).join('')}
  <h4>الاستحقاقات خلال 14 يوماً</h4>${upcomingList(upcoming(null, 14), P.active.length > 1)}
  <h4>قرارات ودعم مطلوب من الإدارة</h4>
  ${decisions.length ? `<ul class="list">${decisions.map(({p, r}) => `<li>${lvDot('high')}<div><b>${esc(p.name)}</b><small style="color:inherit">${esc(r.t)}</small></div></li>`).join('')}</ul>` : '<p class="muted">لا توجد مشاريع متعثرة تتطلب قراراً حالياً.</p>'}
  <h4>أعلى المخاطر</h4>
  ${topRisks.length ? `<ul class="list">${topRisks.map(r => `<li>${lvDot(level(score(r)))}<div><b>${esc(r.title)}</b><small>${esc((proj(r.projectId) || {}).name || '')} · الدرجة ${score(r)} · ${r.mitigation ? 'المعالجة: ' + esc(r.mitigation) : '<span class="c-red">بلا خطة معالجة</span>'}</small></div></li>`).join('')}</ul>` : '<p class="muted">لا توجد مخاطر مفتوحة.</p>'}`;
}
function executiveView() {
  return `<div class="head"><div><h1>الملخص التنفيذي</h1><p>للإدارة العليا · ${fmtD(todayStr())}</p></div><div class="tools"><button class="btn" data-act="print-exec">طباعة / PDF</button></div></div>
  <section class="panel rep">${executiveHtml()}</section>`;
}

/* ---------- المشاريع ---------- */
function pcToggle(id) {
  const upd = () => { S.ui.pexp = id; render(); if (id) { const el = document.querySelector(`[data-pcard="${CSS.escape(id)}"]`); if (el) { el.focus({preventScroll: true}); const r = el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight) el.scrollIntoView({block: 'nearest', behavior: AP_REDUCE() ? 'auto' : 'smooth'}); } } };
  if (document.startViewTransition && !AP_REDUCE()) document.startViewTransition(upd); else upd();
}
/* بطاقة المشروع: مختصرة، وتتوسع عند الضغط لعرض كامل بياناته */
function pcRing(v, plan, size) {
  const st = size > 100 ? 10 : 8, r = (size - st) / 2, c = 2 * Math.PI * r, off = c * (1 - clamp(v, 0, 100) / 100);
  const pm = plan != null ? (() => { const a = (clamp(plan, 0, 100) / 100) * 2 * Math.PI - Math.PI / 2, x = size / 2 + r * Math.cos(a), y = size / 2 + r * Math.sin(a); return `<circle class="pl" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${st / 2 + 1.5}"><title>المخطط ${Math.round(plan)}%</title></circle>`; })() : '';
  return `<div class="pc-ring" style="width:${size}px;height:${size}px" role="img" aria-label="الإنجاز ${Math.round(v)}%${plan != null ? '، المخطط ' + Math.round(plan) + '%' : ''}"><svg viewBox="0 0 ${size} ${size}"><g transform="rotate(-90 ${size / 2} ${size / 2})"><circle class="bg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${st}"/><circle class="fg" cx="${size / 2}" cy="${size / 2}" r="${r}" stroke-width="${st}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></g>${pm}</svg><b>${Math.round(v)}<small>%</small></b></div>`;
}
function projCard(p, open) {
  const m = M(p), act = p.status === 'active', ts = m.tasks, done = ts.filter(t => t.status === 'done').length;
  const sv = Math.round(m.sv), left = m.daysLeft, svTxt = !act ? '' : sv >= 0 ? `متقدم ${sv} نقطة` : `متأخر ${-sv} نقطة`;
  const head = `<div class="pc-top"><div class="pc-id"><small class="muted">${esc(p.code || '')}${p.code ? ' · ' : ''}${esc(PST[p.status] || '')}</small>${ragPill(m.rag)}</div>${open ? `<button class="pc-x" data-act="pcard-close" aria-label="تصغير البطاقة" title="تصغير">${icon('x', 'sm')}</button>` : ''}</div>
  <h3 class="pc-name"><a href="#project-${esc(p.id)}">${esc(p.name)}</a></h3>`;
  const ring = pcRing(m.actual, act ? m.planned : null, open ? 128 : 84);
  const facts = `<ul class="pc-facts"><li>${icon('user', 'sm')}<span>${esc(userName(p.managerId))}${coMgr(p).length ? ` <small class="muted">+${coMgr(p).length}</small>` : ''}</span></li><li>${icon('map', 'sm')}<span>${esc(PHASES[p.phase] || '—')}</span></li><li>${icon('cal', 'sm')}<span class="n">${fmtD(p.endDate)}${act && left != null ? ` <small class="${left < 0 ? 'c-red' : 'muted'}">${left < 0 ? `متأخر ${-left} يوم` : `بعد ${left} يوم`}</small>` : ''}</span></li>${open ? '' : `<li class="pc-xtra">${icon('risk', 'sm')}<span>${m.risks.length} مخاطر مفتوحة${m.high.length ? ` <small class="c-red">${m.high.length} عالية</small>` : ''}</span></li><li class="pc-xtra">${icon('actions', 'sm')}<span>${m.actsOverdue.length ? `<span class="c-red">${m.actsOverdue.length} إجراءات متأخرة</span>` : 'لا إجراءات متأخرة'}</span></li><li class="pc-xtra">${icon('team', 'sm')}<span>فريق من ${projAccess(p).length} أعضاء</span></li>`}</ul>`;
  if (!open) return `<article class="panel pc" data-pcard="${esc(p.id)}" tabindex="0" aria-expanded="false" aria-label="${esc(p.name)}: اضغط لعرض كامل البيانات">${head}<div class="pc-mid">${ring}${facts}</div>
    <div class="pc-foot">${act ? `<span class="${sv >= 0 ? 'c-green' : sv <= TH.svRed ? 'c-red' : 'c-amber'}">${svTxt}</span>` : '<span></span>'}<span class="muted">${done}/${ts.length} مهمة</span><span class="pc-more">التفاصيل ${icon('chev', 'sm')}</span></div></article>`;
  const team = projAccess(p), orgs = projHas(p, 'orgs') ? orgsOf(p.id).length : 0, bu = m.budget ? m.spent / m.budget : 0;
  const st = (l, v, sub, cls = '') => `<div class="pc-st${cls ? ' ' + cls : ''}"><small>${l}</small><b>${v}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
  const qt = [['overview', 'نظرة عامة'], ['plan', 'الخطة والمهام'], ...(projHas(p, 'orgs') ? [['orgs', 'الجمعيات المستفيدة']] : []), ['kpis', 'المؤشرات'], ['actions', 'الإجراءات']];
  return `<article class="panel pc open" data-pcard="${esc(p.id)}" aria-expanded="true">${head}
  ${p.description ? `<p class="pc-desc">${esc(p.description)}</p>` : ''}
  <div class="pc-body"><div class="pc-side">${ring}<div class="pc-leg">${act ? `<span><i class="a"></i>المنجز <bdi>${Math.round(m.actual)}%</bdi></span><span><i class="p"></i>المخطط <bdi>${Math.round(m.planned)}%</bdi></span>` : ''}</div>${act ? `<b class="${sv >= 0 ? 'c-green' : sv <= TH.svRed ? 'c-red' : 'c-amber'}">${svTxt}</b>` : ''}</div>
  <div class="pc-stats">
    ${st('مدير المشروع', esc(userName(p.managerId)), coMgr(p).length ? 'ومعه: ' + coMgr(p).map(u => esc(userName(u))).join('، ') : '')}
    ${st('المرحلة', esc(PHASES[p.phase] || '—'))}
    ${st('المدة', `<span class="n">${fmtD(p.startDate)} ← ${fmtD(p.endDate)}</span>`, act && left != null ? (left < 0 ? `<span class="c-red">تجاوز الموعد بـ ${-left} يوم</span>` : `متبقٍ ${left} يوم`) : '')}
    ${m.forecastEnd ? st('الانتهاء المتوقع', `<span class="n">${fmtD(m.forecastEnd)}</span>`, m.delay > 0 ? `<span class="c-red">تأخير متوقع ${m.delay} يوم</span>` : 'ضمن الموعد') : ''}
    ${st('المهام', `<span class="n">${done} / ${ts.length}</span>`, `${m.overdue.length ? `<span class="c-red">${m.overdue.length} متأخرة</span>` : 'لا متأخرات'}${m.blocked.length ? ` · <span class="c-red">${m.blocked.length} متعثرة</span>` : ''}`)}
    ${st('المخاطر المفتوحة', `<span class="n">${m.risks.length}</span>`, m.high.length ? `<span class="c-red">${m.high.length} عالية</span>` : 'لا مخاطر عالية')}
    ${st('الإجراءات المتأخرة', `<span class="n">${m.actsOverdue.length}</span>`, '', m.actsOverdue.length ? 'warn' : '')}
    ${orgs ? st('الجمعيات المستفيدة', `<span class="n">${orgs}</span>`) : ''}
    ${m.budget ? st('الميزانية', `<span class="n">${money(m.spent)}</span>`, `من ${money(m.budget)}${m.cpi ? ` · CPI ${m.cpi.toFixed(2)}` : ''}<span class="pc-bar"><i style="transform:scaleX(${clamp(bu, 0, 1)})"></i></span>`, 'wide2') : ''}
    ${st('الفريق', `<span class="n">${team.length}</span> عضو`, team.slice(0, 6).map(u => esc(userName(u))).join('، ') + (team.length > 6 ? ` و${team.length - 6} آخرون` : ''), 'wide2')}
    ${isStaff() ? `<div class="pc-st"><small>الاتجاه (8 أسابيع)</small>${healthCell(p)}</div>` : ''}
  </div></div>
  <div class="pc-acts"><a class="btn pri" href="#project-${esc(p.id)}">فتح المشروع ${icon('chev', 'sm')}</a>${qt.map(([k, l]) => `<button class="btn sm" data-act="pcard-tab" data-id="${esc(p.id)}" data-tab="${k}">${l}</button>`).join('')}</div></article>`;
}
function projectsView() {
  if (S.ui.pview == null) { try { S.ui.pview = localStorage.getItem('pmo-pview') || 'cards'; } catch (e) { S.ui.pview = 'cards'; } }
  const q = (S.ui.pq || '').toLowerCase();
  let ps = visibleProjects().filter(p => (!S.ui.pst || p.status === S.ui.pst) && (!S.ui.prag || M(p).rag === S.ui.prag) && (!q || (p.name + ' ' + (p.code || '')).toLowerCase().includes(q)));
  ps = ps.slice().sort((a, b) => (a.status === 'active' ? 0 : 1) - (b.status === 'active' ? 0 : 1) || byName(a, b));
  const mine = visibleProjects().filter(p => p.status === 'active' && canManage(p));
  const top = isStaff() && mine.length ? `<div class="dec">${decisionPanel(mine, true, 'dqAll')}</div>` : '';
  return `<div class="head"><div><h1>المشاريع</h1><p>${visibleProjects().length} مشروع</p></div>
  <div class="tools"><span class="seg pv-seg" role="group" aria-label="طريقة العرض"><button class="${S.ui.pview === 'table' ? '' : 'on'}" data-act="pview" data-id="cards" aria-pressed="${S.ui.pview !== 'table'}" title="بطاقات">${icon('layout', 'sm')}بطاقات</button><button class="${S.ui.pview === 'table' ? 'on' : ''}" data-act="pview" data-id="table" aria-pressed="${S.ui.pview === 'table'}" title="جدول">${icon('list', 'sm')}جدول</button></span><input id="flt-pq" data-filter="pq" type="search" placeholder="بحث بالاسم أو الرمز" value="${esc(S.ui.pq || '')}">${sel('pst', PST, 'كل الحالات')}${sel('prag', RAG, 'كل المؤشرات')}${canCreateProject() ? '<button class="btn" data-act="import-projects">استيراد من Excel</button><button class="btn pri" data-act="add-project">مشروع جديد</button>' : ''}${isPMO() && S.mode === 'firebase' && !S.data.projects.some(p => p.code === 'ACC-ASIR-01') ? '<button class="btn" data-act="import-seed">تحميل بيانات مسرعة الإسناد</button>' : ''}</div></div>
  ${S.ui.pview === 'table' ? `<section class="panel">${ps.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المشروع</th><th>المؤشر</th><th>مدير المشروع</th><th>المرحلة</th><th>الإنجاز</th><th>الانتهاء</th><th>الميزانية</th>${isStaff() ? '<th>الاتجاه (8 أسابيع)</th>' : ''}</tr></thead><tbody>
  ${ps.map(p => { const m = M(p); return `<tr class="click" data-href="project-${esc(p.id)}"><td><a href="#project-${esc(p.id)}"><b>${esc(p.name)}</b></a><br><small class="muted">${esc(p.code || '')} · ${esc(PST[p.status] || '')}</small></td><td>${ragPill(m.rag)}</td><td>${esc(userName(p.managerId))}</td><td>${esc(PHASES[p.phase] || '—')}</td><td style="min-width:150px">${progBar(m.actual, p.status === 'active' ? m.planned : null)}</td><td class="n">${fmtD(p.endDate)}</td><td class="n">${money(m.spent)}<br><small class="muted">من ${money(m.budget)}</small></td>${isStaff() ? `<td>${healthCell(p)}</td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>` : empty('لا توجد مشاريع مطابقة')}</section>` : ps.length ? `<div class="pc-grid">${ps.map(p => projCard(p, S.ui.pexp === p.id)).join('')}</div>` : `<section class="panel">${empty('لا توجد مشاريع مطابقة')}</section>`}
  ${top}
  ${isStaff() ? `<div class="grid g2 dec" style="margin-top:16px">
  <section class="panel" style="grid-column:1/-1"><h2>${icon('target', 'sm')}مصفوفة المحفظة</h2>${portfolioMatrix(visibleProjects())}</section>
  <section class="panel" style="grid-column:1/-1"><h2>${icon('cal', 'sm')}الـ14 يوماً القادمة</h2>${upStrip(upcoming(null, 14), true)}</section>
  <section class="panel" style="grid-column:1/-1"><h2>${icon('team', 'sm')}عبء الفريق خلال الأسابيع الستة القادمة</h2>${workload(visibleProjects().filter(p => p.status === 'active'))}</section></div>` : ''}`;
}

/* ---------- أدوات القرار لمدير المشروع ---------- */
const LVO = {high: 0, medium: 1, low: 2};
const LVL = {high: 'عاجل', medium: 'مهم', low: 'للمتابعة'};
function decisionItems(ps) {
  const ids = new Set(ps.map(p => p.id)), t0 = todayStr(), out = [];
  const b = (a, id, l, cls = '', extra = '') => `<button class="btn sm ${cls}" data-act="${a}" data-id="${esc(id)}"${extra}>${l}</button>`;
  ps.filter(p => canChat(p)).forEach(p => orgsOf(p.id).forEach(o => { const n = chatUnread(p.id, o.name); if (n) { const L = chatOf(p.id, o.name), m = L[L.length - 1]; out.push({lv: 'medium', ic: 'msg', kind: 'رسائل جديدة من جمعية', t: `${o.name}: ${n} ${n === 1 ? 'رسالة' : 'رسائل'}`, sub: String(m.text).slice(0, 80), pid: p.id, d: localDate(m.at) || t0, btn: b('org-chat', o.id, 'فتح المحادثة', 'pri')}); } }));
  assessQueue(ps).forEach(x => out.push({lv: x.r.status === 'reviewed' ? 'high' : 'medium', ic: 'gauge', kind: x.r.status === 'reviewed' ? 'نتيجة قياس تنتظر اعتمادك' : 'اختبار قياس ينتظر المراجعة', t: `${x.r.org}: «${x.a.title}»`, sub: x.r.status === 'reviewed' && x.r.score != null ? `الدرجة ${x.r.score} من ${x.r.max}` : '', pid: x.p.id, d: localDate(x.r.consAt || x.r.submittedAt) || t0, btn: b('as-rev', x.r.id, x.r.status === 'reviewed' ? 'اعتماد' : 'مراجعة', 'pri')}));
  (S.data.certs || []).filter(c => ids.has(c.projectId) && c.status === 'pending').forEach(c => out.push({lv: 'high', ic: 'inbox', kind: 'طلب شهادة إتمام', t: `${c.orgName} تطلب شهادة إتمام البرنامج`, sub: '', pid: c.projectId, d: localDate(c.requestedAt) || t0, btn: b('cert-ok', c.id, 'اعتماد', 'pri') + b('cert-no', c.id, 'رفض')}));
  S.data.submissions.filter(x => ids.has(x.projectId) && x.status === 'submitted').forEach(x => out.push({lv: 'high', ic: 'inbox', kind: 'تسليم ينتظر مراجعتك', t: `«${x.title}» من ${x.org}`, sub: x.link ? `<a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}">فتح الملف</a>` : '', pid: x.projectId, d: localDate(x.createdAt) || t0, btn: b('rev-ok', x.id, 'قبول', 'pri') + b('rev-back', x.id, 'إعادة')}));
  S.data.tasks.filter(t => ids.has(t.projectId) && t.status !== 'done').forEach(t => {
    const late = t.dueDate && t.dueDate < t0 ? diffDays(t0, t.dueDate) : 0;
    if (t.status === 'blocked') out.push({lv: 'high', ic: 'flag', kind: 'مهمة متعثرة تحتاج رفع عائق', t: t.title, sub: 'المسؤول: ' + esc(userName(t.assigneeId)), pid: t.projectId, d: t.dueDate || t0, btn: b('edit-task', t.id, 'معالجة', 'pri')});
    else if (late) out.push({lv: late > 7 ? 'high' : 'medium', ic: 'alarm', kind: `مهمة متأخرة ${late} يوم`, t: t.title, sub: 'المسؤول: ' + esc(userName(t.assigneeId)), pid: t.projectId, d: t.dueDate, btn: remBtn('tasks', t) + b('edit-task', t.id, 'تحديث')});
    if (!t.assigneeId) { const n = t.dueDate ? diffDays(t.dueDate, t0) : 99; out.push({lv: n <= 7 ? 'high' : n <= 21 ? 'medium' : 'low', ic: 'user', kind: 'مهمة بلا مسؤول', t: t.title, sub: t.dueDate ? 'تستحق ' + fmtD(t.dueDate) : '', pid: t.projectId, d: t.dueDate || addDays(t0, 99), btn: b('edit-task', t.id, 'إسناد', 'pri')}); }
  });
  S.data.risks.filter(r => ids.has(r.projectId) && r.status !== 'closed' && score(r) >= 8 && !String(r.mitigation || '').trim()).forEach(r => out.push({lv: score(r) >= 15 ? 'high' : 'medium', ic: 'risk', kind: `${RTYPE[r.type] || 'خطر'} بلا خطة معالجة (الدرجة ${score(r)})`, t: r.title, pid: r.projectId, d: t0, btn: b('edit-risk', r.id, 'خطة معالجة', 'pri')}));
  S.data.actions.filter(a => ids.has(a.projectId) && a.status !== 'done' && a.dueDate && a.dueDate < t0).forEach(a => out.push({lv: 'medium', ic: 'actions', kind: `إجراء متأخر ${diffDays(t0, a.dueDate)} يوم`, t: a.title, sub: 'المسؤول: ' + esc(userName(a.ownerId)), pid: a.projectId, d: a.dueDate, btn: b('done-action', a.id, 'تم') + b('edit-action', a.id, 'تحديث')}));
  ps.forEach(p => {
    const n = projHas(p, 'orgs') ? S.data.registrations.filter(x => x.projectId === p.id).length : 0;
    if (n) out.push({lv: 'medium', ic: 'building', kind: 'طلبات تسجيل جمعيات', t: `${n} ${n === 1 ? 'طلب ينتظر' : 'طلبات تنتظر'} القبول أو الرفض`, pid: p.id, d: t0, btn: b('goto-ptab', p.id, 'مراجعة', 'pri', ' data-tab="orgs"')});
    const last = S.data.reports.filter(x => x.projectId === p.id).map(x => x.date).sort().pop();
    if (!last || diffDays(t0, last) > 7) out.push({lv: 'low', ic: 'report', kind: 'تقرير الحالة الأسبوعي', t: last ? `آخر تقرير قبل ${diffDays(t0, last)} يوم` : 'لم يصدر تقرير حالة بعد', pid: p.id, d: t0, btn: b('new-report', p.id, 'إعداد المسودة', 'pri', ' data-type="weekly"')});
  });
  S.data.deliverables.filter(d => ids.has(d.projectId) && d.status !== 'done' && d.due && diffDays(d.due, t0) <= 7).forEach(d => { const n = diffDays(d.due, t0); out.push({lv: n < 0 ? 'high' : 'medium', ic: 'report', kind: n < 0 ? `تقرير متأخر ${-n} يوم` : `تقرير يُسلَّم ${n === 0 ? 'اليوم' : 'خلال ' + n + ' يوم'}`, t: d.title, pid: d.projectId, d: d.due, btn: b('edit-del', d.id, 'تحديث')}); });
  return out.sort((a, b2) => LVO[a.lv] - LVO[b2.lv] || String(a.d).localeCompare(String(b2.d)));
}
function decisionPanel(ps, showProj, key) {
  const list = decisionItems(ps), all = S.ui[key], lim = 6, shown = all ? list : list.slice(0, lim);
  const c = {high: 0, medium: 0, low: 0}; list.forEach(x => c[x.lv]++);
  return `<section class="panel dq-panel"><h2>${icon('inbox', 'sm')}قائمة القرارات المنتظرة <span class="dq-sum">${['high', 'medium', 'low'].filter(k => c[k]).map(k => `<span class="pill c-${LV[k]}">${LVL[k]} ${c[k]}</span>`).join('')}</span></h2>
  ${list.length ? `<ul class="dq">${shown.map(x => `<li class="dq-${x.lv}"><span class="dq-ic">${icon(x.ic)}</span><div class="dq-b"><small>${esc(x.kind)}${showProj ? ` · <a href="#project-${esc(x.pid)}">${esc((proj(x.pid) || {}).code || (proj(x.pid) || {}).name || '')}</a>` : ''}</small><b>${esc(x.t)}</b>${x.sub ? `<small class="muted">${x.sub}</small>` : ''}</div><div class="acts">${x.btn}</div></li>`).join('')}</ul>
  ${list.length > lim ? `<button class="btn sm dq-more" data-act="dq-more" data-k="${key}">${all ? 'عرض أقل' : 'عرض الكل (' + list.length + ')'}</button>` : ''}` : `<div class="empty">${icon('check', 'big')}<p>لا شيء ينتظر قرارك الآن</p></div>`}</section>`;
}

function portfolioMatrix(ps) {
  const W = 940, H = 280, L = 46, R = 14, T = 14, B = 40, ymin = -40, ymax = 20;
  const X = v => L + clamp(v, 0, 100) / 100 * (W - L - R), Y = v => T + (ymax - clamp(v, ymin, ymax)) / (ymax - ymin) * (H - T - B);
  const act = ps.filter(p => p.status === 'active' || p.status === 'hold');
  if (!act.length) return empty('لا توجد مشاريع نشطة');
  const grid = [0, 25, 50, 75, 100].map(v => `<line x1="${X(v)}" x2="${X(v)}" y1="${T}" y2="${H - B}" class="pm-g"/><text x="${X(v)}" y="${H - B + 16}" text-anchor="middle" class="pm-t">${v}%</text>`).join('') +
    [20, 0, -10, -20, -40].map(v => `<line x1="${L}" x2="${W - R}" y1="${Y(v)}" y2="${Y(v)}" class="pm-g${v === 0 ? ' z' : ''}"/><text x="${L - 6}" y="${Y(v) + 4}" text-anchor="end" class="pm-t">${v > 0 ? '+' : ''}${v}</text>`).join('');
  const bands = `<rect x="${L}" y="${Y(ymax)}" width="${W - L - R}" height="${Y(-5) - Y(ymax)}" class="pm-ok"/><rect x="${L}" y="${Y(-5)}" width="${W - L - R}" height="${Y(-15) - Y(-5)}" class="pm-warn"/><rect x="${L}" y="${Y(-15)}" width="${W - L - R}" height="${Y(ymin) - Y(-15)}" class="pm-bad"/>
  <text x="${W - R - 6}" y="${Y(ymax) + 14}" text-anchor="end" class="pm-lb ok">على الخطة أو متقدم</text><text x="${W - R - 6}" y="${Y(-15) + 16}" text-anchor="end" class="pm-lb bad">يحتاج تدخلاً</text>`;
  const dots = act.map((p, k) => { const m = M(p), r = 9 + Math.min(13, Math.sqrt(m.tasks.length) * 1.5); return `<a href="#project-${esc(p.id)}" class="pm-a"><title>${esc(p.name)}: الإنجاز ${Math.round(m.actual)}%، الانحراف ${Math.round(m.sv)} نقطة، ${m.overdue.length} مهام متأخرة</title><circle cx="${X(m.actual)}" cy="${Y(m.sv)}" r="${r}" class="pm-b ${m.rag}" style="animation-delay:${k * 80}ms"/><text x="${X(m.actual)}" y="${Y(m.sv) - r - 5}" text-anchor="middle" class="pm-c">${esc(p.code || p.name.slice(0, 14))}</text></a>`; }).join('');
  return `<svg class="pmx" viewBox="0 0 ${W} ${H}" role="img" aria-label="مصفوفة المحفظة: الإنجاز الفعلي مقابل انحراف الجدول">${bands}${grid}<text x="${(W + L - R) / 2}" y="${H - 6}" text-anchor="middle" class="pm-ax">الإنجاز الفعلي ←</text><text x="12" y="${(H - B + T) / 2}" text-anchor="middle" class="pm-ax" transform="rotate(-90 12 ${(H - B + T) / 2})">انحراف الجدول (نقطة)</text>${dots}</svg>
  <p class="muted pm-note">كل دائرة مشروع، وحجمها بعدد مهامه. اضغط الدائرة لفتح المشروع.</p>`;
}

function weekStart(d) { const x = parseD(d) || today(); x.setDate(x.getDate() - x.getDay()); return dstr(x); }
function workload(ps, weeks = 6) {
  const ids = new Set(ps.map(p => p.id)), t0 = todayStr(), w0 = weekStart(t0), maxL = CFG.loadMax || 5;
  const cols = Array.from({length: weeks}, (_, k) => ({s: addDays(w0, k * 7), e: addDays(w0, k * 7 + 6)}));
  const by = new Map();
  S.data.tasks.filter(t => ids.has(t.projectId) && t.status !== 'done' && t.assigneeId).forEach(t => {
    if (!by.has(t.assigneeId)) by.set(t.assigneeId, {late: [], cols: cols.map(() => []), all: 0});
    const r = by.get(t.assigneeId); r.all++;
    if (t.dueDate && t.dueDate < t0) r.late.push(t);
    const s = t.startDate || t.dueDate, e = t.dueDate || t.startDate;
    if (s) cols.forEach((c, k) => { if (s <= c.e && (e < t0 ? t0 : e) >= c.s) r.cols[k].push(t); });
  });
  if (!by.size) return empty('لا توجد مهام مفتوحة مسندة');
  const rows = [...by.entries()].map(([id, r]) => ({id, ...r, peak: Math.max(...r.cols.map(c => c.length))})).sort((a, b) => b.peak - a.peak || b.all - a.all);
  const lvl = n => n === 0 ? 0 : n <= 2 ? 1 : n < maxL ? 2 : 3;
  const tip = ts => esc(ts.slice(0, 8).map(t => '• ' + t.title).join('\n') + (ts.length > 8 ? `\n+${ts.length - 8}` : ''));
  const heavy = rows.filter(r => r.peak >= maxL), free = rows.filter(r => r.peak <= 1 && !r.late.length);
  return `<div class="scroll"><table class="wl"><thead><tr><th>العضو</th><th>متأخرة</th>${cols.map((c, k) => `<th class="n">${k === 0 ? 'هذا الأسبوع' : fmtD(c.s).slice(0, 5)}</th>`).join('')}<th class="n">المفتوحة</th></tr></thead><tbody>
  ${rows.map(r => `<tr><td><b>${esc(userName(r.id))}</b></td><td class="n">${r.late.length ? `<span class="wl-late" title="${tip(r.late)}">${r.late.length}</span>` : '<span class="muted">—</span>'}</td>${r.cols.map(c => `<td class="n"><span class="wl-c w${lvl(c.length)}" title="${c.length ? tip(c) : 'لا مهام'}">${c.length || ''}</span></td>`).join('')}<td class="n"><b>${r.all}</b></td></tr>`).join('')}
  </tbody></table></div>
  <div class="wl-leg"><span><i class="wl-c w1"></i>خفيف (1–2)</span><span><i class="wl-c w2"></i>متوسط (3–${maxL - 1})</span><span><i class="wl-c w3"></i>مثقل (${maxL}+)</span></div>
  ${heavy.length || free.length ? `<p class="wl-ins">${heavy.length ? `${icon('alarm', 'sm')}<b>مثقل:</b> ${heavy.map(r => esc(userName(r.id))).join('، ')}. ` : ''}${free.length ? `<b>لديه سعة:</b> ${free.map(r => esc(userName(r.id))).join('، ')}${heavy.length ? '، فكّر في إعادة إسناد بعض المهام إليه' : ''}.` : ''}</p>` : ''}`;
}

function blockers(p) {
  const t0 = todayStr(), ts = tasksOf(p.id), tw = ts.reduce((a, x) => a + (+x.weight || 1), 0) || 1;
  const ms = ts.filter(t => t.milestone && t.status !== 'done' && t.dueDate).sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const phs = (p.phases || []).slice().sort((a, b) => String(a.start).localeCompare(String(b.start)));
  return ts.filter(t => !t.milestone && t.status !== 'done' && (t.status === 'blocked' || (t.dueDate && t.dueDate < t0))).map(t => {
    const late = t.dueDate && t.dueDate < t0 ? diffDays(t0, t.dueDate) : 0, ref = t.dueDate || t0;
    const m = ms.find(x => x.phaseId === t.phaseId && x.dueDate >= ref) || ms.find(x => x.dueDate >= ref);
    const pi = phs.findIndex(x => x.id === t.phaseId), next = pi >= 0 ? phs[pi + 1] : null;
    const dur = t.startDate && t.dueDate ? Math.max(1, diffDays(t.dueDate, t.startDate) + 1) : 7, need = Math.ceil(dur * (100 - (+t.progress || 0)) / 100);
    const margin = m ? diffDays(m.dueDate, t0) : next ? diffDays(next.start, t0) : null, slip = margin == null ? null : Math.max(0, need - margin);
    const sev = (t.status === 'blocked' ? 30 : 0) + late + (slip || 0) * 2 + (margin != null && margin <= 7 ? 20 : 0);
    return {t, late, m, next, margin, need, slip, share: (+t.weight || 1) / tw * 100, sev};
  }).sort((a, b) => b.sev - a.sev);
}
function blockersPanel(p, can) {
  const list = blockers(p);
  const hit = new Set(list.filter(x => x.m && x.slip > 0).map(x => x.m.id));
  return `<section class="panel" style="grid-column:1/-1"><h2>${icon('flag', 'sm')}المهام المعطِّلة والمسار الحرج ${list.length ? `<span class="muted" style="font-size:13px;font-weight:500">${list.length} مهمة تعطّل التقدم${hit.size ? ` · ${hit.size} معلم مهدد بالتأخر` : ''}</span>` : ''}</h2>
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المهمة</th><th>المسؤول</th><th>الحالة</th><th>ما تعطّله</th><th>الأثر المتوقع</th><th></th></tr></thead><tbody>
  ${list.slice(0, 10).map(x => `<tr${x.slip > 0 ? ' class="crit"' : ''}><td><b>${esc(x.t.title)}</b><br><small class="muted">وزنها ${Math.round(x.share)}% من المشروع · يتبقى نحو ${x.need} يوم عمل</small></td><td>${esc(userName(x.t.assigneeId))}</td><td>${x.t.status === 'blocked' ? '<span class="pill c-red">متعثرة</span>' : ''}${x.late ? `<span class="pill c-${x.late > 7 ? 'red' : 'amber'}">متأخرة ${x.late} يوم</span>` : ''}</td>
  <td>${x.m ? `المعلم «${esc(x.m.title)}»<br><small class="muted">${fmtD(x.m.dueDate)} · بعد ${x.margin} يوم</small>` : x.next ? `بدء مرحلة «${esc(x.next.name)}»<br><small class="muted">${fmtD(x.next.start)}</small>` : '<span class="muted">نهاية المشروع</span>'}</td>
  <td>${x.slip == null ? '<span class="muted">—</span>' : x.slip > 0 ? `<b class="c-red">تأخر ${x.slip} يوم</b><br><small class="muted">إن استمرت بوتيرتها المخططة</small>` : `<span class="c-green">ضمن الهامش</span><br><small class="muted">إن بدأت معالجتها الآن</small>`}</td>
  <td class="acts">${remBtn('tasks', x.t)}${can || canUpdateOwn(x.t, 'assigneeId') ? `<button class="btn sm" data-act="edit-task" data-id="${esc(x.t.id)}">${x.t.status === 'blocked' ? 'معالجة' : 'تحديث'}</button>` : ''}</td></tr>`).join('')}
  </tbody></table></div>` : `<div class="empty">${icon('check', 'big')}<p>لا توجد مهام متأخرة أو متعثرة تعطّل المعالم</p></div>`}</section>`;
}

function paceInfo(p, m) {
  const t0 = todayStr(), sn = S.data.snapshots.filter(x => x.projectId === p.id && x.actual != null && diffDays(t0, x.date) >= 14).sort((a, b) => a.date.localeCompare(b.date));
  const old = sn.filter(x => diffDays(t0, x.date) <= 42)[0] || sn[sn.length - 1];
  if (old && m.actual > +old.actual) { const w = diffDays(t0, old.date) / 7; return {rate: (m.actual - +old.actual) / w, basis: `حسب آخر ${Math.round(w)} أسابيع`}; }
  const el = p.startDate ? diffDays(t0, p.startDate) / 7 : 0;
  if (el >= 1 && m.actual > 0) return {rate: m.actual / el, basis: 'منذ بداية المشروع'};
  return {rate: null, basis: ''};
}
function whatIfPanel(p, m) {
  if (p.status !== 'active' || m.actual >= 100) return '';
  const {rate, basis} = paceInfo(p, m), v = (S.ui.wi && S.ui.wi.pid === p.id) ? S.ui.wi : {pace: 0, scope: 0, end: p.endDate};
  return `<section class="panel wi-panel"><h2>${icon('activity', 'sm')}محاكي «ماذا لو»</h2>
  ${rate ? `<div id="wi" data-pid="${esc(p.id)}" data-rate="${rate}" data-remain="${100 - m.actual}">
  <p class="muted wi-base">الوتيرة الحالية <b>${rate.toFixed(1)}%</b> أسبوعياً ${esc(basis)}، والمتبقي ${pct(100 - m.actual)}.</p>
  <label class="wi-l">تغيير الوتيرة (زيادة الموارد أو نقصها) <output id="wi-pv"></output><input type="range" id="wi-pace" min="-50" max="100" step="10" value="${v.pace}"></label>
  <label class="wi-l">تقليص النطاق المتبقي <output id="wi-sv"></output><input type="range" id="wi-scope" min="0" max="40" step="5" value="${v.scope}"></label>
  <label class="wi-l">موعد النهاية المستهدف<input type="date" id="wi-end" value="${esc(v.end || '')}"></label>
  <div id="wi-out" class="wi-out" aria-live="polite"></div></div>` : empty('لا تتوفر بيانات كافية بعد لحساب الوتيرة. يعمل المحاكي بعد أسبوع من بدء التنفيذ وتسجيل إنجاز.')}</section>`;
}
function bindWhatIf(root) {
  const w = $('#wi', root); if (!w) return;
  const f = () => {
    const pace = +$('#wi-pace', w).value, scope = +$('#wi-scope', w).value, end = $('#wi-end', w).value, t0 = todayStr();
    S.ui.wi = {pid: w.dataset.pid, pace, scope, end};
    $('#wi-pv', w).textContent = (pace > 0 ? '+' : '') + pace + '%'; $('#wi-sv', w).textContent = scope + '%';
    const r = +w.dataset.rate * (1 + pace / 100), rem = +w.dataset.remain * (1 - scope / 100), fin = addDays(t0, Math.ceil(rem / r * 7));
    const d = end ? diffDays(fin, end) : null, wl = end ? diffDays(end, t0) / 7 : 0, need = wl > 0 ? rem / wl : null, inc = need ? (need / +w.dataset.rate - 1) * 100 : null;
    $('#wi-out', w).innerHTML = `<div class="wi-fin"><small>الانتهاء المتوقع</small><b>${fmtD(fin)}</b>${d == null ? '' : d > 0 ? `<span class="pill c-red">بعد الموعد بـ ${d} يوم</span>` : `<span class="pill c-green">${d === 0 ? 'في الموعد' : 'قبل الموعد بـ ' + -d + ' يوم'}</span>`}</div>
    ${need ? `<p>لتنتهي في ${fmtD(end)} تحتاج وتيرة <b>${need.toFixed(1)}%</b> أسبوعياً${inc > 0 ? `، أي <b class="c-red">أسرع بـ ${Math.round(inc)}%</b> من الوتيرة الحالية` : '، والوتيرة الحالية تكفي'}.</p>` : end ? '<p class="c-red">الموعد المستهدف مضى.</p>' : ''}`;
  };
  w.addEventListener('input', f); f();
}

function upStrip(list, showProj) {
  if (!list.length) return empty('لا توجد استحقاقات خلال 14 يوماً');
  const t0 = todayStr(), KI = {'معلم': 'flag', 'تقرير': 'report', 'إجراء': 'actions'};
  return `<div class="ustrip">${list.map((x, k) => { const n = diffDays(x.d, t0); return `<a class="ucard${n < 0 ? ' late' : n <= 3 ? ' soon' : ''}" href="#project-${esc(x.pid)}" style="--i:${k}"><div class="ucount">${n === 0 ? '<b>اليوم</b>' : `<b>${Math.abs(n)}</b><small>${n < 0 ? 'يوم تأخر' : n === 1 ? 'يوم' : n <= 10 ? 'أيام' : 'يوماً'}</small>`}</div><div class="ubody"><span class="ukind">${icon(KI[x.kind] || 'cal', 'sm')}${esc(x.kind)}</span><b>${esc(x.t)}</b><small>${fmtD(x.d)}${x.who ? ' · ' + esc(x.who) : ''}</small>${showProj ? `<small class="muted">${esc((proj(x.pid) || {}).code || '')}</small>` : ''}</div></a>`; }).join('')}</div>`;
}

function healthSeries(p) {
  const m = M(p), t0 = todayStr();
  const pts = S.data.snapshots.filter(x => x.projectId === p.id && x.actual != null && x.date < t0 && diffDays(t0, x.date) <= 56).sort((a, b) => a.date.localeCompare(b.date)).map(x => ({d: x.date, v: +x.actual - +x.planned}));
  return [...pts, {d: t0, v: Math.round(m.sv)}];
}
function healthCell(p) {
  if (p.status !== 'active') return '<span class="muted">—</span>';
  const s = healthSeries(p);
  if (s.length < 2) return `<span class="spark-empty">يظهر بعد أسبوع</span>`;
  const d = s[s.length - 1].v - s[0].v;
  return `<div class="ht">${spark(s, 90, 26)}<small class="${d > 1 ? 'c-green' : d < -1 ? 'c-red' : 'muted'}">${d > 1 ? '▲ تحسّن ' + Math.round(d) : d < -1 ? '▼ تراجع ' + Math.round(-d) : 'مستقر'}</small></div>`;
}

const PTABI = {overview: 'layout', plan: 'map', orgs: 'building', events: 'present', kpis: 'chart', actions: 'actions', meetings: 'chats', partners: 'handshake', risks: 'risk', reports: 'report', wps: 'box', logframe: 'tree', team: 'team', calendar: 'cal', log: 'history'};
/* أدوات المشروع: يحددها مدير المكتب لكل مشروع حسب طبيعته (إن لم تُحدد تظهر كلها) */
const projHas = (p, k) => k === 'overview' || !p || !Array.isArray(p.tools) || p.tools.includes(k) || (k === 'calendar' && p.calTool === undefined);
const TOOL_HINT = {plan: 'المراحل والمهام والمعالم ومخطط جانت', orgs: 'الجهات المستفيدة ومراحلها والتسجيل العام والتسليمات', events: 'الورش والفعاليات والحضور', kpis: 'مؤشرات الأداء ومستهدفاتها', actions: 'متابعة الإجراءات والقرارات', meetings: 'محاضر الاجتماعات وبنود المتابعة', partners: 'الجهات المنفذة ومهامها وبوابتها', risks: 'سجل المخاطر والقضايا', reports: 'تقارير الحالة وجدول التقارير المطلوبة', wps: 'حزم العمل والمخرجات', logframe: 'الإطار المنطقي (الغاية والنتائج والمخرجات)', team: 'فريق المشروع وعبء العمل', calendar: 'تقويم شهري لمهام المشروع ومعالمه وفعالياته وتقاريره واجتماعاته', log: 'سجل التغييرات'};
const TOOL_PRESETS = {all: ['مسرعة / برنامج جمعيات (كل الأدوات)', null], tech: ['مشروع تقني أو تطوير منتج', ['plan', 'kpis', 'actions', 'meetings', 'partners', 'risks', 'reports', 'wps', 'logframe', 'team', 'calendar', 'log']], light: ['مشروع خفيف (خطة ومتابعة فقط)', ['plan', 'actions', 'meetings', 'risks', 'reports', 'team', 'calendar', 'log']]};
function projTools(p) {
  const cur = Array.isArray(p.tools) ? p.tools.concat(projHas(p, 'calendar') ? ['calendar'] : []) : PTABS.map(t => t[0]), lb = p.labels || {};
  openModal(`<h3>تخصيص أدوات المشروع</h3><p class="muted" style="margin-top:0">اختر التبويبات التي تظهر في «${esc(p.name)}»، ويمكنك تسمية أي تبويب باسم يناسب المشروع. «نظرة عامة» تظهر دائماً، ولا تُحذف أي بيانات عند إخفاء تبويب.</p>
  <div class="tool-pre"><b>قوالب جاهزة:</b>${Object.entries(TOOL_PRESETS).map(([k, [l]]) => `<button type="button" class="btn sm" data-pre="${k}">${esc(l)}</button>`).join('')}</div>
  <div class="tool-list">${PTABS.filter(([k]) => k !== 'overview').map(([k, l]) => `<label class="tool-row"><input type="checkbox" name="tl" value="${k}"${cur.includes(k) ? ' checked' : ''}><span class="tool-ic">${icon(PTABI[k])}</span><span class="tool-t"><b>${esc(l)}</b><small class="muted">${esc(TOOL_HINT[k] || '')}</small></span><input class="tool-name" data-k="${k}" value="${esc(lb[k] || '')}" placeholder="اسم مخصص (اختياري)" aria-label="اسم مخصص لتبويب ${esc(l)}"></label>`).join('')}</div>
  <div class="mact"><button class="btn pri" id="tool-save">حفظ الأدوات</button><button class="btn" data-close>إلغاء</button></div>`, null, true);
  $$('[data-pre]').forEach(b => b.onclick = () => { const set = TOOL_PRESETS[b.dataset.pre][1]; $$('[name="tl"]').forEach(c => { c.checked = !set || set.includes(c.value); }); });
  $('#tool-save').onclick = () => {
    const on = $$('[name="tl"]:checked').map(c => c.value), labels = {};
    $$('.tool-name').forEach(i => { const v = i.value.trim(); if (v) labels[i.dataset.k] = v.slice(0, 40); });
    const all = PTABS.filter(([k]) => k !== 'overview').every(([k]) => on.includes(k));
    closeModal();
    run(() => B().update('projects', p.id, {tools: all ? null : on, calTool: on.includes('calendar'), labels, updatedAt: nowISO()}), 'حُفظت أدوات المشروع');
  };
}
const TOOL_AR = () => Object.fromEntries(PTABS.map(([k, l]) => [impNorm(l), k]));
const PTABS = [['overview', 'نظرة عامة'], ['plan', 'الخطة والمراحل'], ['orgs', 'الجمعيات المستفيدة'], ['events', 'الورش والاستضافات'], ['kpis', 'المؤشرات'], ['actions', 'الإجراءات'], ['meetings', 'الاجتماعات'], ['partners', 'الجهات الشريكة'], ['risks', 'المخاطر والقضايا'], ['reports', 'التقارير'], ['wps', 'حزم العمل'], ['logframe', 'الإطار المنطقي'], ['team', 'الفريق'], ['calendar', 'التقويم'], ['log', 'سجل التغييرات']];

function projectView(id) {
  const p = visibleProjects().find(x => x.id === id);
  if (!p) return `<div class="panel">${empty('المشروع غير موجود أو ليست لديك صلاحية عليه')}<p style="text-align:center"><a href="#projects">العودة للمشاريع</a></p></div>`;
  const m = M(p), can = canManage(p);
  const tabs = PTABS.filter(([k]) => projHas(p, k)).map(([k, l]) => [k, (p.labels || {})[k] || l]).filter(([k]) => k === 'log' ? isStaff() : !['orgs', 'events', 'kpis', 'wps', 'logframe'].includes(k) || S.data[{orgs: 'orgs', events: 'events', kpis: 'indicators', wps: 'wps', logframe: 'logframe'}[k]].some(x => x.projectId === p.id) || canWork(p));
  const tab = tabs.some(t => t[0] === S.ui.ptab) ? S.ui.ptab : 'overview';
  const T = {overview: projOverview, plan: projPlan, wps: projWps, orgs: projOrgs, events: projEvents, kpis: projKpis, logframe: projLogframe, risks: projRisks, actions: projActions, reports: projReports, team: projTeam, meetings: projMeetings, log: projLog, partners: projPartners, calendar: projCalendar};
  const cur = (p.phases || []).find(ph => phaseInfo(p, ph).current);
  const indOk = indsOf(p.id).filter(i => +i.target > 0);
  const tiles = [
    `<div class="kpi has-ic">${icon('gauge','kico')}<small>الإنجاز الفعلي</small><b>${pct(m.actual)}</b><span>المخطط حتى اليوم ${pct(m.planned)}</span></div>`,
    `<div class="kpi has-ic${m.sv <= TH.svAmber && p.status === 'active' ? ' warn' : ''}">${icon('activity','kico')}<small>انحراف الجدول</small><b>${signed(m.sv)}</b><span>نقطة مئوية</span></div>`,
    cur ? `<div class="kpi has-ic">${icon('layers','kico')}<small>المرحلة الحالية</small><b style="font-size:20px">${esc(cur.name)}</b><span>حتى ${fmtD(cur.end)}</span></div>` : '',
    m.budget > 0 ? `<div class="kpi has-ic">${icon('wallet','kico')}<small>المصروف</small><b>${pct(m.spent / m.budget * 100)}</b><span>${money(m.spent)} من ${money(m.budget)}</span></div>` : '',
    m.budget > 0 ? `<div class="kpi has-ic${m.cpi !== null && m.cpi < TH.cpiAmber ? ' warn' : ''}">${icon('coins','kico')}<small>مؤشر أداء التكلفة</small><b>${m.cpi !== null ? m.cpi.toFixed(2) : '—'}</b><span>1.00 أو أكثر جيد</span></div>` : '',
    `<div class="kpi has-ic${m.overdue.length ? ' warn' : ''}">${icon('alarm','kico')}<small>مهام متأخرة</small><b>${m.overdue.length}</b><span>من ${m.tasks.filter(t => t.status !== 'done').length} مفتوحة</span></div>`,
    `<div class="kpi has-ic${m.delay > 7 ? ' warn' : ''}">${icon('calok','kico')}<small>الانتهاء المتوقع</small><b style="font-size:20px">${m.forecastEnd ? fmtD(m.forecastEnd) : fmtD(p.endDate)}</b><span>${m.forecastEnd ? (m.delay > 0 ? `بتأخير ${m.delay} يوم بالوتيرة الحالية` : 'ضمن الموعد') : 'المخطط · بعد ' + (m.daysLeft ?? '—') + ' يوم'}</span></div>`,
    indOk.length ? `<div class="kpi has-ic">${icon('target','kico')}<small>مؤشرات بلغت المستهدف</small><b>${indOk.filter(i => indPct(i) >= 100).length}</b><span>من ${indOk.length} مؤشراً رقمياً</span></div>` : ''
  ].filter(Boolean).join('');
  return `<div class="head"><div><p><a href="#projects">المشاريع</a> / ${esc(p.code || '')}</p><h1>${esc(p.name)}</h1><p style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">${ragPill(m.rag)} ${statusTag(PST, p.status)} <span class="tag">مدير المشروع: ${esc(userName(p.managerId))}${coMgr(p).length ? ` · مشاركون: ${coMgr(p).map(id => esc(userName(id))).join('، ')}` : ''}</span> <span class="tag">${fmtD(p.startDate)} – ${fmtD(p.endDate)}</span></p></div>
  <div class="tools">${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">مجلد المستندات</a>` : ''}${isPMO() ? `<button class="btn" data-act="proj-theme" data-id="${esc(p.id)}">${icon('palette', 'sm')}ثيم المشروع${p.theme ? `<span class="pth-dot" style="background:${esc(themeVars(p.theme)['--gold'])}" title="${esc(p.theme.name)}"></span>` : ''}</button><button class="btn" data-act="proj-tools" data-id="${esc(p.id)}">تخصيص الأدوات</button>` : ''}${can ? `<button class="btn" data-act="new-report" data-id="${esc(p.id)}" data-type="weekly">مسودة التقرير الأسبوعي</button><button class="btn" data-act="edit-project" data-id="${esc(p.id)}">تعديل المشروع</button>` : ''}${isPMO() ? `<button class="btn del" data-act="del-project" data-id="${esc(p.id)}">حذف</button>` : ''}</div></div>
  <div class="kpis pk">${tiles}</div>
  <div class="tabs" role="tablist">${tabs.map(([k, l]) => `<button role="tab" aria-selected="${tab === k}" class="${tab === k ? 'on' : ''}" data-act="ptab" data-id="${k}">${icon(PTABI[k])}<span>${l}</span></button>`).join('')}</div>
  ${(T[tab] || projOverview)(p, m, can)}`;
}

function projOverview(p, m, can) {
  const hasOrgs = indsOf(p.id).some(i => i.auto === 'reg');
  return `<div class="grid g2">
  ${can && p.status === 'active' ? `<div style="grid-column:1/-1">${decisionPanel([p], false, 'dqP')}</div>` : ''}
  <section class="panel" style="grid-column:1/-1"><h2>${icon('cal', 'sm')}الـ14 يوماً القادمة</h2>${upStrip(upcoming(p.id, 14))}</section>
  ${(p.phases || []).length ? `<section class="panel" style="grid-column:1/-1"><h2>${icon('layers', 'sm')}المراحل</h2>${timeline(p)}</section>` : ''}
  ${p.status === 'active' ? blockersPanel(p, can) : ''}
  ${whatIfPanel(p, m)}
  <section class="panel"><h2>${icon('info', 'sm')}توصيات استباقية</h2>${recList(recs(p))}</section>
  ${hasOrgs ? `<section class="panel"><h2>${icon('flag', 'sm')}مسار تصفية الجمعيات</h2>${funnel(p.id)}</section>` : ''}
  <section class="panel"><h2>${icon('bell', 'sm')}تنبيهات المشروع</h2>${alertList(alerts(p.id))}</section>
  <section class="panel" style="grid-column:1/-1"><h2>${icon('info', 'sm')}بيانات المشروع</h2>
  ${p.description ? `<p style="margin-top:0">${esc(p.description)}</p>` : ''}
  <dl class="info"><div><dt>مدير المشروع</dt><dd>${esc(userName(p.managerId))}</dd></div><div><dt>الجهة الراعية / الممولة</dt><dd>${esc(p.sponsor || '—')}</dd></div>
  <div><dt>البداية</dt><dd>${fmtD(p.startDate)}</dd></div><div><dt>النهاية المخططة</dt><dd>${fmtD(p.endDate)}</dd></div>
  ${m.budget > 0 ? `<div><dt>الميزانية</dt><dd>${money(m.budget)}</dd></div><div><dt>التكلفة المتوقعة عند الإكمال</dt><dd class="${m.eac > m.budget * 1.05 ? 'c-red' : ''}">${money(m.eac)}</dd></div>` : '<div><dt>الميزانية</dt><dd class="muted">لم تُدخل</dd></div>'}
  <div><dt>المهام</dt><dd>${m.tasks.filter(t => t.status === 'done').length} مكتملة من ${m.tasks.length}</dd></div><div><dt>المخاطر والقضايا المفتوحة</dt><dd>${m.risks.length} (${m.high.length} عالية)</dd></div></dl></section></div>`;
}

function taskRows(ts, can) {
  const t0 = todayStr();
  return `<div class="scroll"><table class="stack"><thead><tr><th>المهمة</th><th>المسؤول</th><th>الفترة</th><th>الحالة</th><th>الإنجاز</th><th></th></tr></thead><tbody>
  ${ts.map(t => { const late = t.status !== 'done' && t.dueDate && t.dueDate < t0; const edit = can || canUpdateOwn(t, 'assigneeId'); return `<tr data-rid="${esc(t.id)}" data-tid="${esc(t.id)}" class="tk-row" title="اضغط لعرض تفاصيل المهمة"><td>${t.milestone ? '<span class="tag gold">معلم</span> ' : ''}<b>${esc(t.title)}</b>${t.note ? `<br><small class="muted">${esc(t.note)}</small>` : ''}${linksHtml(t)}</td><td>${esc(userName(t.assigneeId))}</td><td class="n${late ? ' c-red' : ''}">${t.startDate && t.startDate !== t.dueDate ? fmtD(t.startDate) + ' –<br>' : ''}${fmtD(t.dueDate)}${late ? `<br><small>متأخرة ${diffDays(t0, t.dueDate)} يوم</small>` : ''}</td><td>${statusTag(TST, t.status)}</td><td style="min-width:120px">${progBar(t.status === 'done' ? 100 : +t.progress || 0)}</td><td class="acts">${remBtn('tasks', t)}${edit ? `<button class="btn sm" data-act="edit-task" data-id="${esc(t.id)}">${can ? 'تعديل' : 'تحديث'}</button>` : ''}${can ? ` <button class="btn sm del" data-act="del-task" data-id="${esc(t.id)}">حذف</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}
function projPlan(p, m, can) {
  const phs = (p.phases || []).slice().sort((a, b) => a.start.localeCompare(b.start));
  const sortT = a => a.slice().sort((x, y) => String(x.startDate || x.dueDate).localeCompare(String(y.startDate || y.dueDate)) || String(x.dueDate).localeCompare(String(y.dueDate)));
  const none = m.tasks.filter(t => !phs.some(ph => ph.id === t.phaseId));
  const open = S.ui.openPh || (phs.find(ph => phaseInfo(p, ph).current) || phs[0] || {}).id;
  return `<section class="panel"><h2>${icon('cal', 'sm')}المخطط الزمني ${`<span class="tools"><button class="btn sm" data-act="export" data-k="tasks" data-id="${esc(p.id)}">تصدير Excel</button>${can ? `<button class="btn sm" data-act="add-phase" data-id="${esc(p.id)}">مرحلة جديدة</button><button class="btn sm pri" data-act="add-task" data-id="${esc(p.id)}">مهمة جديدة</button>` : ''}</span>`}</h2>${(p.phases || []).length ? gantt(p, can) : ''}</section>
  ${phs.map(ph => { const i = phaseInfo(p, ph); return `<details class="panel phase" data-ph="${esc(ph.id)}"${open === ph.id ? ' open' : ''}><summary><span><b>${esc(ph.name)}</b> <small class="muted">${fmtD(ph.start)} – ${fmtD(ph.end)} · ${i.ts.length} مهمة · ${pct(i.prog)}</small></span><span class="pill c-${i.late ? 'red' : i.st === 'done' ? 'done' : i.st === 'doing' ? 'amber' : 'hold'}">${PHST[i.st]}${i.late ? ' · متأخرة' : ''}</span></summary>
  ${can ? `<div class="tools" style="margin:10px 0"><button class="btn sm" data-act="add-task" data-id="${esc(p.id)}" data-ph="${esc(ph.id)}">مهمة في هذه المرحلة</button><button class="btn sm" data-act="edit-phase" data-id="${esc(p.id)}" data-ph="${esc(ph.id)}">تعديل المرحلة</button>${i.ts.length ? '' : `<button class="btn sm del" data-act="del-phase" data-id="${esc(p.id)}" data-ph="${esc(ph.id)}">حذف المرحلة</button>`}</div>` : ''}
  ${i.ts.length ? taskRows(sortT(i.ts), can) : empty('لا توجد مهام في هذه المرحلة')}</details>`; }).join('')}
  ${none.length || !phs.length ? `<section class="panel"><h2>${icon('tasks', 'sm')}${phs.length ? 'مهام بدون مرحلة' : 'المهام'} ${!phs.length && can ? `<button class="btn sm pri" data-act="add-task" data-id="${esc(p.id)}">مهمة جديدة</button>` : ''}</h2>${none.length ? taskRows(sortT(none), can) : empty('لا توجد مهام بعد')}</section>` : ''}`;
}
function riskRows(list, showProj) {
  return `<div class="scroll"><table class="stack"><thead><tr><th>النوع</th><th>العنوان</th>${showProj ? '<th>المشروع</th>' : ''}<th>الدرجة</th><th>المسؤول</th><th>خطة المعالجة</th><th>الحالة</th><th></th></tr></thead><tbody>
  ${list.map(r => { const s = score(r), p = proj(r.projectId), can = canManage(p); return `<tr data-rid="${esc(r.id)}"><td>${statusTag(RTYPE, r.type)}</td><td><b>${esc(r.title)}</b></td>${showProj ? `<td>${projLink(r.projectId)}</td>` : ''}<td class="n"><span class="pill c-${LV[level(s)]}">${s} = ${+r.probability || 1}×${+r.impact || 1}</span></td><td>${esc(userName(r.ownerId))}</td><td>${r.mitigation ? esc(r.mitigation) : '<span class="c-red">لا توجد</span>'}</td><td>${statusTag(RST, r.status)}</td><td class="acts">${can ? `<button class="btn sm" data-act="edit-risk" data-id="${esc(r.id)}">تعديل</button> <button class="btn sm del" data-act="del-risk" data-id="${esc(r.id)}">حذف</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}
function projRisks(p, m, can) {
  const list = risksOf(p.id).slice().sort((a, b) => (a.status === 'closed') - (b.status === 'closed') || score(b) - score(a));
  return `<div class="grid g2"><section class="panel" style="grid-column:1/-1"><h2>${icon('risk', 'sm')}سجل المخاطر والقضايا ${can ? `<button class="btn sm pri" data-act="add-risk" data-id="${esc(p.id)}">إضافة</button>` : ''}</h2>${list.length ? riskRows(list) : empty('لا توجد مخاطر مسجلة')}</section>
  <section class="panel"><h2>${icon('risk', 'sm')}خريطة المخاطر المفتوحة</h2>${heatMap(m.risks)}</section></div>`;
}
function actionRows(list, showProj) {
  const t0 = todayStr();
  return `<div class="scroll"><table class="stack"><thead><tr><th>الإجراء</th>${showProj ? '<th>المشروع</th>' : ''}<th>المسؤول</th><th>الاستحقاق</th><th>المصدر</th><th>الحالة</th><th></th></tr></thead><tbody>
  ${list.map(a => { const late = a.status !== 'done' && a.dueDate && a.dueDate < t0, p = proj(a.projectId), can = canManage(p), own = canUpdateOwn(a, 'ownerId'); return `<tr data-rid="${esc(a.id)}"><td><b>${esc(a.title)}</b>${a.note ? `<br><small class="muted">${esc(a.note)}</small>` : ''}</td>${showProj ? `<td>${projLink(a.projectId)}</td>` : ''}<td>${esc(userName(a.ownerId))}</td><td class="n${late ? ' c-red' : ''}">${fmtD(a.dueDate)}${late ? '<br><small>متأخر</small>' : ''}</td><td>${esc(a.source || '—')}</td><td>${statusTag(AST, a.status)}</td><td class="acts">${remBtn('actions', a)}${(can || own) && a.status !== 'done' ? `<button class="btn sm" data-act="done-action" data-id="${esc(a.id)}">تم</button> ` : ''}${can || own ? `<button class="btn sm" data-act="edit-action" data-id="${esc(a.id)}">${can ? 'تعديل' : 'تحديث'}</button>` : ''}${can ? ` <button class="btn sm del" data-act="del-action" data-id="${esc(a.id)}">حذف</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}
function projActions(p, m, can) {
  const list = actionsOf(p.id).slice().sort((a, b) => (a.status === 'done') - (b.status === 'done') || String(a.dueDate).localeCompare(String(b.dueDate)));
  return `<section class="panel"><h2>${icon('actions', 'sm')}قائمة متابعة الإجراءات ${can ? `<button class="btn sm pri" data-act="add-action" data-id="${esc(p.id)}">إجراء جديد</button>` : ''}</h2>${list.length ? actionRows(list) : empty('لا توجد إجراءات')}</section>`;
}
function reportRows(list, showProj) {
  return `<div class="scroll"><table class="stack"><thead><tr><th>التقرير</th>${showProj ? '<th>المشروع</th>' : ''}<th>المؤشر</th><th>الإنجاز</th><th>أعدّه</th><th></th></tr></thead><tbody>
  ${list.map(r => `<tr><td><b>تقرير ${esc(RTYPES[r.type] || '')}</b><br><small class="muted">${fmtD(r.periodStart)} – ${fmtD(r.date)}</small></td>${showProj ? `<td>${projLink(r.projectId)}</td>` : ''}<td>${ragPill(r.rag || 'green')}</td><td class="n">${pct((r.metrics || {}).actual)}</td><td>${esc(userName(r.createdBy))}</td><td class="acts"><button class="btn sm" data-act="view-report" data-id="${esc(r.id)}">عرض</button><button class="btn sm" data-act="pdf-report" data-id="${esc(r.id)}" title="تنزيل PDF">PDF</button>${canManage(proj(r.projectId)) ? ` <button class="btn sm del" data-act="del-report" data-id="${esc(r.id)}">حذف</button>` : ''}</td></tr>`).join('')}
  </tbody></table></div>`;
}

function projReports(p, m, can) {
  const list = S.data.reports.filter(r => r.projectId === p.id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const dl = delsOf(p.id).slice().sort((a, b) => String(a.due).localeCompare(String(b.due))), t0 = todayStr(), work = canWork(p);
  return `<section class="panel"><h2>${icon('report', 'sm')}جدول التقارير المرحلية والختامي ${can ? `<button class="btn sm" data-act="add-del" data-id="${esc(p.id)}">إضافة تقرير للجدول</button>` : ''}</h2>
  ${dl.length ? `<div class="scroll"><table class="stack"><thead><tr><th>#</th><th>التقرير</th><th>الفترة</th><th>موعد التسليم</th><th>الحالة</th><th></th></tr></thead><tbody>
  ${dl.map(d => { const n = d.due ? diffDays(d.due, t0) : null, late = d.status !== 'done' && n !== null && n < 0; return `<tr data-rid="${esc(d.id)}"><td class="n">${esc(d.num || '')}</td><td><b>${esc(d.title)}</b>${d.link ? ` · <a href="${esc(d.link)}" target="_blank" rel="noopener">الملف</a>` : ''}${d.notes ? `<br><small class="muted">${esc(d.notes)}</small>` : ''}</td><td>${esc(d.period || '—')}</td><td class="n${late ? ' c-red' : ''}">${fmtD(d.due)}${d.status !== 'done' && n !== null ? `<br><small>${n < 0 ? 'متأخر ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}</small>` : ''}</td><td>${statusTag(DST, d.status)}</td><td class="acts">${work ? `<button class="btn sm" data-act="edit-del" data-id="${esc(d.id)}">تحديث</button>` : ''}${can ? ` <button class="btn sm del" data-act="del-del" data-id="${esc(d.id)}">حذف</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>` : empty('لا يوجد جدول تقارير')}</section>
  <section class="panel" style="margin-top:16px"><h2>${icon('report', 'sm')}تقارير الحالة الدورية ${can ? `<span class="tools"><button class="btn sm pri" data-act="new-report" data-id="${esc(p.id)}" data-type="weekly">تقرير أسبوعي</button><button class="btn sm" data-act="new-report" data-id="${esc(p.id)}" data-type="monthly">تقرير شهري</button></span>` : ''}</h2>${list.length ? reportRows(list) : empty('لم يصدر تقرير حالة بعد. يُبنى التقرير تلقائياً من بيانات المشروع ثم تكمله.')}</section>`;
}
const PROJ_ROLES = ['مدير المشروع', 'نائب مدير المشروع', 'منسق المشروع', 'محلل أعمال', 'قائد الفريق التقني', 'مطوّر', 'مصمم تجربة المستخدم', 'مسؤول الجودة والاختبار', 'مسؤول الأمن السيبراني', 'مسؤول الامتثال', 'مستشار', 'مدرب', 'مسؤول التواصل والتسويق', 'مسؤول مالي', 'ممثل الجهة الشريكة', 'ممثل الجهة المستفيدة', 'راعي المشروع', 'عضو اللجنة التوجيهية'];
function roleSelect(p, id, u) {
  const cur = (p.teamRoles || {})[id] || '', def = id === p.managerId ? 'مدير المشروع' : coMgr(p).includes(id) ? 'مدير مشارك' : '';
  const list = cur && !PROJ_ROLES.includes(cur) ? [cur, ...PROJ_ROLES] : PROJ_ROLES;
  return `<select class="trole" data-pid="${esc(p.id)}" data-uid="${esc(id)}" data-cur="${esc(cur)}" aria-label="دور ${esc(u.name)} في المشروع"><option value=""${cur ? '' : ' selected'}>${esc(def ? def + ' (افتراضي)' : '— بدون دور —')}</option>${list.map(r => `<option value="${esc(r)}"${r === cur ? ' selected' : ''}>${esc(r)}</option>`).join('')}<option value="__other">✎ دور آخر…</option></select>`;
}
function projTeam(p) {
  const ids = projAccess(p), can = canManage(p);
  return `<section class="panel"><h2>${icon('team', 'sm')}فريق المشروع</h2><div class="scroll"><table class="stack"><thead><tr><th>الاسم</th><th>الدور في المشروع</th><th>الدور في النظام</th><th>الجهة</th><th>مهام مفتوحة</th></tr></thead><tbody>
  ${ids.map(id => { const u = user(id) || {name: '—'}, r = teamRole(p, id); const open = tasksOf(p.id).filter(t => t.assigneeId === id && t.status !== 'done').length;
    return `<tr><td><b>${esc(u.name)}</b>${id === p.managerId ? ' <span class="tag">مدير المشروع</span>' : coMgr(p).includes(id) ? ' <span class="tag gold">مدير مشارك</span>' : ''}</td>
    <td>${can ? roleSelect(p, id, u)  : r ? `<span class="tag gold">${esc(r)}</span>` : '<span class="muted">—</span>'}</td>
    <td>${esc(ROLES[u.role] || '—')}</td><td>${esc(u.org || '—')}</td><td class="n">${open}</td></tr>`; }).join('')}
  </tbody></table></div>${can ? '<p class="muted" style="font-size:13px">اختر الدور من القائمة ويُحفظ مباشرة، أو اختر «دور آخر…» لكتابة دور غير موجود. ويظهر الدور بجانب الاسم عند إسناد المهام والإجراءات. لإضافة أعضاء: «تعديل المشروع» ثم اختر من قائمة الفريق.</p>' : ''}</section>
  <section class="panel" style="margin-top:16px"><h2>${icon('team', 'sm')}عبء الفريق خلال الأسابيع الستة القادمة</h2>${workload([p])}</section>`;
}


/* ---------- وحدات المسرعة ---------- */
function projWps(p, m, can) {
  const list = wpsOf(p.id).slice().sort((a, b) => (+a.code || 0) - (+b.code || 0));
  return `<section class="panel"><h2>${icon('box', 'sm')}هيكل تجزئة العمل وتوزيع المسؤوليات ${can ? `<button class="btn sm pri" data-act="add-wp" data-id="${esc(p.id)}">حزمة جديدة</button>` : ''}</h2>
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>#</th><th>حزمة العمل</th><th>الأعمال الرئيسة</th><th>المخرج الرئيس</th><th>المسؤول</th><th>الأدوار المساندة</th><th>الحالة</th>${can ? '<th></th>' : ''}</tr></thead><tbody>
  ${list.map(w => `<tr><td class="n">${esc(w.code)}</td><td><b>${esc(w.name)}</b></td><td>${esc(w.works || '')}</td><td>${esc(w.output || '')}</td><td>${esc(userName(w.ownerId))}</td><td><small>${esc(w.support || '')}</small></td><td>${statusTag(WPST, w.status)}</td>${can ? `<td class="acts"><button class="btn sm" data-act="edit-wp" data-id="${esc(w.id)}">تعديل</button> <button class="btn sm del" data-act="del-wp" data-id="${esc(w.id)}">حذف</button></td>` : ''}</tr>`).join('')}
  </tbody></table></div>` : empty('لا توجد حزم عمل')}</section>`;
}

/* ==========================================================================
   المستشار، مرفقات الطلبات، اختبارات القياس، المراجع العلمية للمراحل
   ========================================================================== */
const isCons = () => role() === 'consultant';
const canCons = p => !!p && isCons() && (p.memberIds || []).includes(S.me.id);
/* من يدير الجمعيات المستفيدة: مدير المشروع أو مستشار المشروع */
const canOrgs = p => canManage(p) || canCons(p);
const consOf = p => S.data.users.filter(u => u.role === 'consultant' && (p.memberIds || []).includes(u.id));

/* ---------- الملفات المرفقة: رفع إلى Google Drive أو رابط ---------- */
const fExt = n => { const m = String(n || '').match(/\.([a-z0-9]{1,5})(?:$|\?)/i); return m ? m[1].toLowerCase() : ''; };
const fTypeCls = n => (kbType({x: fExt(n)}) || [])[1] || 'oth';
function fileChips(files, cls = '') {
  const l = (files || []).filter(f => f && f.url);
  if (!l.length) return '';
  return `<ul class="fchips ${cls}">${l.map(f => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener" data-pv="${esc(f.name || 'ملف')}" title="معاينة"><span class="kb-type t-${fTypeCls(f.name || f.url)}">${esc((fExt(f.name) || 'رابط').toUpperCase())}</span><span class="fc-t"><b>${esc(f.name || 'ملف')}</b>${f.size ? `<small>${kbSize(f.size)}</small>` : ''}</span>${icon('eye', 'sm')}</a></li>`).join('')}</ul>`;
}
async function driveSend(file, ctx) {
  if (file.size > DRIVE_MAX_MB * 1048576) throw new Error(`حجم «${file.name}» ${(file.size / 1048576).toFixed(1)} م.ب، والحد ${DRIVE_MAX_MB} م.ب. أضفه رابطاً بدلاً من ذلك.`);
  if (S.mode !== 'firebase') return {url: URL.createObjectURL(file), name: file.name, size: file.size, demo: true};
  if (!CFG.driveHook) throw new Error('رفع الملفات غير مفعّل، أضف الملف رابطاً');
  const data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(new Error('تعذّرت قراءة الملف')); r.readAsDataURL(file); });
  const idToken = await B().idToken();
  const resp = await fetch(CFG.driveHook, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({idToken, projectId: ctx.projectId, org: ctx.org || 'مرفقات', title: ctx.title || '', note: ctx.note || '', fileName: file.name, mimeType: file.type || 'application/octet-stream', data})});
  const j = await resp.json().catch(() => ({ok: false, error: 'استجابة غير متوقعة من خادم الرفع'}));
  if (!j.ok) throw new Error(j.error || 'تعذّر الرفع');
  return {url: j.url, name: file.name, size: file.size, driveId: j.id};
}
const filesFieldHtml = (id, f) => `<div class="ff" id="${id}"><ul class="ff-list"></ul>
  <div class="ff-acts"><label class="btn sm ff-up" tabindex="0">${icon('upload', 'sm')}رفع ملف<input type="file" multiple hidden></label><button type="button" class="btn sm ff-lb">${icon('link', 'sm')}إضافة رابط</button>${f.hint ? '' : `<small class="muted">${S.mode === 'firebase' && CFG.driveHook ? 'تُحفظ الملفات في Google Drive' : S.mode === 'firebase' ? 'أضف المستندات روابطاً' : 'وضع تجريبي: الملف يبقى في هذا المتصفح فقط'}</small>`}</div>
  <div class="ff-lk" hidden><input class="ff-n" placeholder="اسم المستند"><input class="ff-u" dir="ltr" type="url" placeholder="https://"><button type="button" class="btn sm pri ff-add">إضافة</button></div>
  <small class="ff-st" aria-live="polite"></small></div>`;
function bindFilesField(el, f, init) {
  el._files = (init || []).filter(x => x && x.url).map(x => ({...x})); el._busy = 0;
  const list = el.querySelector('.ff-list'), st = el.querySelector('.ff-st');
  const draw = () => { list.innerHTML = el._files.map((x, k) => `<li><span class="kb-type t-${fTypeCls(x.name || x.url)}">${esc((fExt(x.name) || 'رابط').toUpperCase())}</span><span class="fc-t"><b>${esc(x.name)}</b>${x.size ? `<small>${kbSize(x.size)}</small>` : ''}</span><button type="button" class="ff-x" data-k="${k}" aria-label="إزالة ${esc(x.name)}">${icon('x', 'sm')}</button></li>`).join(''); };
  draw();
  list.onclick = e => { const b = e.target.closest('.ff-x'); if (b) { el._files.splice(+b.dataset.k, 1); draw(); } };
  const inp = el.querySelector('input[type=file]'), up = el.querySelector('.ff-up');
  up.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } };
  inp.onchange = async () => {
    const fs = [...inp.files]; inp.value = '';
    for (const file of fs) {
      el._busy++; st.className = 'ff-st'; st.textContent = `جارٍ رفع «${file.name}»…`;
      try { const r = await driveSend(file, typeof f.ctx === 'function' ? f.ctx() : f.ctx || {}); el._files.push(r); draw(); st.textContent = `رُفع «${file.name}»`; }
      catch (e) { st.className = 'ff-st c-red'; st.textContent = errMsg(e) || String(e.message || e); }
      finally { el._busy--; }
    }
  };
  const lk = el.querySelector('.ff-lk');
  el.querySelector('.ff-lb').onclick = () => { lk.hidden = !lk.hidden; if (!lk.hidden) lk.querySelector('.ff-u').focus(); };
  const add = () => { const u = lk.querySelector('.ff-u').value.trim(), n = lk.querySelector('.ff-n').value.trim(); if (!/^https?:\/\//i.test(u)) { st.className = 'ff-st c-red'; st.textContent = 'الرابط يجب أن يبدأ بـ https://'; return; } el._files.push({url: u, name: n || u.replace(/^https?:\/\//, '').slice(0, 60)}); lk.querySelector('.ff-u').value = ''; lk.querySelector('.ff-n').value = ''; lk.hidden = true; st.textContent = ''; draw(); };
  lk.querySelector('.ff-add').onclick = add;
  lk.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); add(); } };
}

/* ---------- واجهة المستشار: الجمعيات المستفيدة فقط ---------- */
function consView() {
  const ps = visibleProjects().filter(p => canCons(p));
  if (!ps.length) return `<div class="head"><div><h1>الجمعيات المستفيدة</h1></div></div><section class="panel">${empty('لم تُضف بعد إلى فريق أي مشروع. اطلب من مدير المشروع إضافتك إلى فريق المشروع.')}</section>`;
  const p = ps.find(x => x.id === S.ui.cpid) || ps[0];
  const q = assessQueue([p]);
  return `<div class="head"><div><h1>${icon('building')} الجمعيات المستفيدة</h1><p>${esc(p.name)}${p.code ? ` · ${esc(p.code)}` : ''} · ${orgsOf(p.id).length} جمعية</p></div>
  ${ps.length > 1 ? `<div class="tools"><select data-filter="cpid" aria-label="المشروع">${ps.map(x => `<option value="${esc(x.id)}"${x.id === p.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>` : ''}</div>
  ${q.length ? `<section class="panel cs-q"><h2>${icon('inbox', 'sm')}بانتظار مراجعتك</h2><ul class="list">${q.map(x => x.html).join('')}</ul></section>` : ''}
  ${projOrgs(p, M(p), true)}`;
}

/* ---------- المراجع العلمية لكل مرحلة ---------- */
const REF_STAGES = ['accepted', 'foundation', 'enablement', 'application', 'graduated'];
const refsOf = (pid, st) => (S.data.stagerefs || []).filter(r => r.projectId === pid && (!st || r.stage === st)).sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
function refsPanel(p) {
  const can = canOrgs(p), sel = REF_STAGES.includes(S.ui.rst) ? S.ui.rst : REF_STAGES[0], list = refsOf(p.id, sel);
  return `<section class="panel refs" style="margin-top:16px"><h2>${icon('book', 'sm')}المراجع العلمية للمراحل <small class="muted" style="font-weight:400">${refsOf(p.id).length} مرجع · تظهر للجمعيات في «مكتبة التعلّم» حسب مرحلتها</small>${can ? `<span class="tools"><button class="btn sm pri" data-act="ref-add" data-id="${esc(p.id)}" data-st="${sel}">${icon('plus', 'sm')}مرجع لمرحلة «${esc(OST[sel])}»</button></span>` : ''}</h2>
  <div class="seg rf-tabs" role="tablist">${REF_STAGES.map(st => `<button role="tab" aria-selected="${st === sel}" class="${st === sel ? 'on' : ''}" data-act="rst" data-id="${st}">${esc(OST[st])} <small>${refsOf(p.id, st).length}</small></button>`).join('')}</div>
  ${list.length ? `<div class="rf-list">${list.map(r => `<article class="rf-item"><div class="rf-h"><b>${esc(r.title)}</b>${can ? `<span class="acts"><button class="btn sm" data-act="ref-edit" data-id="${esc(r.id)}">تعديل</button><button class="btn sm danger" data-act="ref-del" data-id="${esc(r.id)}">حذف</button></span>` : ''}</div>${r.note ? `<p class="muted">${esc(r.note)}</p>` : ''}${fileChips(r.files)}<small class="muted">أضافه ${esc(r.byName || userName(r.by) || '')} · ${fmtD(localDate(r.createdAt))}</small></article>`).join('')}</div>` : empty(`لا توجد مراجع لمرحلة «${OST[sel]}» بعد${can ? '. أضف ملفات أو روابط تحتاجها الجمعيات في هذه المرحلة.' : ''}`)}</section>`;
}
async function refForm(p, r, st) {
  const v = await formModal({title: r ? 'تعديل المرجع' : 'مرجع علمي جديد', values: r || {stage: st || 'accepted'}, fields: [
    {k: 'stage', label: 'المرحلة', type: 'select', req: true, options: REF_STAGES.map(s => [s, OST[s]])},
    {k: 'title', label: 'عنوان المرجع', req: true, wide: true, hint: 'مثال: دليل إعداد السياسات المالية'},
    {k: 'note', label: 'نبذة أو توجيه للجمعيات', type: 'textarea', wide: true},
    {k: 'files', label: 'الملفات أو الروابط', type: 'files', wide: true, req: true, ctx: () => ({projectId: p.id, org: 'المراجع العلمية', title: ($('#f_title') || {}).value || ''})}]});
  if (!v) return;
  if (!v.files.length) { toast('أضف ملفاً أو رابطاً واحداً على الأقل', 'err'); return refForm(p, {...(r || {}), ...v}, v.stage); }
  S.ui.rst = v.stage;
  if (r) run(() => B().update('stagerefs', r.id, {...v, updatedAt: nowISO()}), 'حُفظ المرجع');
  else run(() => B().add('stagerefs', {...v, projectId: p.id, by: S.me.id, byName: S.me.name || '', createdAt: nowISO(), access: projAccess(p)}), 'أُضيف المرجع وصار متاحاً للجمعيات');
}
function apRefsHtml(st) {
  const s = apState(); if (!s.p) return '';
  const l = refsOf(s.p.id, st);
  if (!l.length) return '';
  return `<section class="panel ap-rise ap-refs"><h2>${icon('book', 'sm')}مراجع مدير البرنامج لهذه المرحلة</h2>${l.map(r => `<article class="rf-item"><b>${esc(r.title)}</b>${r.note ? `<p class="muted">${esc(r.note)}</p>` : ''}${fileChips(r.files)}</article>`).join('')}</section>`;
}

/* ---------- اختبارات القياس ---------- */
const QTYPES = {mcq: 'اختيار من متعدد', scale: 'مقياس متدرج', yn: 'نعم / لا', text: 'إجابة نصية'};
const ASST = {draft: 'مسودة', open: 'منشور', closed: 'مغلق'};
const ARST = {submitted: 'بانتظار المستشار', reviewed: 'بانتظار الاعتماد', approved: 'معتمد'};
const qMax = q => q.type === 'mcq' ? Math.max(0, ...(q.opts || []).map(o => +o.s || 0)) : q.type === 'scale' ? (+q.max || 5) : q.type === 'yn' ? Math.max(+q.yes || 0, +q.no || 0) : (+q.max || 0);
const aMax = a => (a.questions || []).reduce((t, q) => t + qMax(q), 0);
const qScore = (q, v, manual) => {
  if (q.type === 'text') return manual != null && manual !== '' ? Math.min(+manual || 0, qMax(q)) : null;
  if (v == null || v === '') return 0;
  if (q.type === 'mcq') { const o = (q.opts || [])[+v]; return o ? +o.s || 0 : 0; }
  if (q.type === 'scale') return +v || 0;
  if (q.type === 'yn') return v === 'yes' ? +q.yes || 0 : +q.no || 0;
  return 0;
};
const scoreOf = (a, r, manual) => { let t = 0, pend = 0; (a.questions || []).forEach(q => { const s = qScore(q, (r.answers || {})[q.id], (manual || r.manual || {})[q.id]); if (s == null) pend++; else t += s; }); return {t, pend}; };
const assessOf = pid => (S.data.assessments || []).filter(a => a.projectId === pid).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
const respOf = aid => (S.data.assessresp || []).filter(r => r.assessId === aid);
const aTargets = a => { const os = orgsOf(a.projectId).filter(o => !['excluded', 'withdrawn'].includes(o.stage)); return a.target && a.target !== 'all' ? os.filter(o => o.stage === a.target) : os; };
const pctOf = (t, m) => m ? Math.round(t / m * 100) : 0;
/* ما ينتظرني: المستشار يراجع ما أُرسل، ومدير المشروع يعتمد ما راجعه المستشار (أو ما أُرسل إن لم يكن للمشروع مستشار) */
function assessQueue(ps) {
  const out = [];
  ps.forEach(p => {
    const hasCons = consOf(p).length > 0, mineC = canCons(p), mineM = canManage(p);
    (S.data.assessresp || []).filter(r => r.projectId === p.id).forEach(r => {
      const a = (S.data.assessments || []).find(x => x.id === r.assessId); if (!a) return;
      const need = (r.status === 'submitted' && (mineC || (mineM && !hasCons))) || (r.status === 'reviewed' && mineM);
      if (!need) return;
      out.push({r, a, p, html: `<li>${lvDot(r.status === 'reviewed' ? 'high' : 'medium')}<div style="flex:1"><b>${esc(r.org)}</b> أرسلت «${esc(a.title)}»<small>${r.status === 'reviewed' ? `راجعه ${esc(r.consByName || 'المستشار')} · بانتظار اعتمادك` : 'بانتظار المراجعة ورصد الدرجات'} · ${fmtD(localDate(r.submittedAt))}</small></div><button class="btn sm pri" data-act="as-rev" data-id="${esc(r.id)}">${r.status === 'reviewed' ? 'اعتماد' : 'مراجعة'}</button></li>`});
    });
  });
  return out;
}
function assessPanel(p) {
  const can = canOrgs(p), list = assessOf(p.id), q = assessQueue([p]);
  return `<section class="panel asm" style="margin-top:16px"><h2>${icon('gauge', 'sm')}اختبارات القياس <small class="muted" style="font-weight:400">${q.length ? `<span class="c-amber">${q.length} بانتظارك</span>` : `${list.length} اختبار`}</small>${can ? `<span class="tools"><button class="btn sm pri" data-act="as-new" data-id="${esc(p.id)}">${icon('plus', 'sm')}اختبار جديد</button></span>` : ''}</h2>
  ${!isCons() && q.length ? `<ul class="list">${q.map(x => x.html).join('')}</ul>` : ''}
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>الاختبار</th><th>الحالة</th><th>موجّه إلى</th><th>الموعد</th><th>الاستجابات</th><th>متوسط المعتمد</th><th></th></tr></thead><tbody>${list.map(a => {
    const rs = respOf(a.id), ap = rs.filter(r => r.status === 'approved'), tg = aTargets(a), mx = aMax(a);
    const avg = ap.length ? Math.round(ap.reduce((t, r) => t + pctOf(+r.score || 0, +r.max || mx), 0) / ap.length) : null;
    return `<tr><td><b>${esc(a.title)}</b><br><small class="muted">${(a.questions || []).length} سؤال · ${mx} درجة</small></td><td>${statusTag(ASST, a.status)}</td><td>${a.target && a.target !== 'all' ? 'مرحلة: ' + esc(OST[a.target]) : 'كل الجمعيات'} <small class="muted">(${tg.length})</small></td><td class="n">${a.due ? fmtD(a.due) : '—'}</td><td class="n">${rs.length} / ${tg.length}${rs.filter(r => r.status !== 'approved').length ? `<br><small class="c-amber">${rs.filter(r => r.status !== 'approved').length} قيد المراجعة</small>` : ''}</td><td class="n">${avg == null ? '—' : avg + '%'}</td>
    <td class="acts"><button class="btn sm" data-act="as-res" data-id="${esc(a.id)}">النتائج</button>${can ? `${a.status === 'draft' ? `<button class="btn sm pri" data-act="as-pub" data-id="${esc(a.id)}">نشر</button>` : a.status === 'open' ? `<button class="btn sm" data-act="as-close" data-id="${esc(a.id)}">إغلاق</button>` : `<button class="btn sm" data-act="as-pub" data-id="${esc(a.id)}">إعادة فتح</button>`}<button class="btn sm" data-act="as-edit" data-id="${esc(a.id)}">${rs.length ? 'عرض' : 'تعديل'}</button>${!rs.length ? `<button class="btn sm danger" data-act="as-del" data-id="${esc(a.id)}">حذف</button>` : ''}` : ''}</td></tr>`; }).join('')}</tbody></table></div>` : empty(can ? 'لا توجد اختبارات بعد. أنشئ اختبار قياس بأسئلة متنوعة ودرجات، ثم انشره للجمعيات.' : 'لا توجد اختبارات قياس بعد')}</section>`;
}
/* منشئ الاختبار */
function assessBuilder(p, a) {
  const locked = a && respOf(a.id).length > 0;
  const st = {title: a ? a.title : '', desc: a ? a.desc || '' : '', target: a ? a.target || 'all' : 'all', due: a ? a.due || '' : addDays(todayStr(), 14), qs: a ? JSON.parse(JSON.stringify(a.questions || [])) : []};
  const nq = type => ({id: uid().slice(0, 8), type, q: '', ...(type === 'mcq' ? {opts: [{t: '', s: 0}, {t: '', s: 1}]} : type === 'scale' ? {max: 5, lo: 'ضعيف', hi: 'ممتاز'} : type === 'yn' ? {yes: 1, no: 0} : {max: 5})});
  const qHtml = (q, k) => `<div class="qb" data-k="${k}"><div class="qb-h"><span class="qb-n">${k + 1}</span><span class="tag">${QTYPES[q.type]}</span><small class="muted">حتى ${qMax(q)} درجة</small>${locked ? '' : `<span class="acts"><button type="button" class="btn sm" data-q="up" ${k ? '' : 'disabled'} aria-label="تحريك لأعلى">↑</button><button type="button" class="btn sm" data-q="dn" ${k < st.qs.length - 1 ? '' : 'disabled'} aria-label="تحريك لأسفل">↓</button><button type="button" class="btn sm danger" data-q="rm" aria-label="حذف السؤال">${icon('trash', 'sm')}</button></span>`}</div>
    <label class="muted">نص السؤال<textarea rows="2" data-f="q" ${locked ? 'disabled' : ''}>${esc(q.q)}</textarea></label>
    ${q.type === 'mcq' ? `<div class="qb-opts">${(q.opts || []).map((o, j) => `<div class="qb-o"><input data-o="${j}" data-f="t" placeholder="الخيار ${j + 1}" value="${esc(o.t)}" ${locked ? 'disabled' : ''}><label class="qb-s">الدرجة<input data-o="${j}" data-f="s" inputmode="decimal" value="${esc(o.s)}" ${locked ? 'disabled' : ''}></label>${locked || q.opts.length < 3 ? '' : `<button type="button" class="ff-x" data-q="orm" data-o="${j}" aria-label="حذف الخيار">${icon('x', 'sm')}</button>`}</div>`).join('')}${locked ? '' : '<button type="button" class="linkbtn" data-q="oadd">+ خيار آخر</button>'}</div>`
    : q.type === 'scale' ? `<div class="qb-row"><label class="muted">أعلى درجة<select data-f="max" ${locked ? 'disabled' : ''}>${[3, 4, 5, 7, 10].map(n => `<option${+q.max === n ? ' selected' : ''}>${n}</option>`).join('')}</select></label><label class="muted">وصف الأدنى<input data-f="lo" value="${esc(q.lo || '')}" ${locked ? 'disabled' : ''}></label><label class="muted">وصف الأعلى<input data-f="hi" value="${esc(q.hi || '')}" ${locked ? 'disabled' : ''}></label></div>`
    : q.type === 'yn' ? `<div class="qb-row"><label class="muted">درجة «نعم»<input data-f="yes" inputmode="decimal" value="${esc(q.yes)}" ${locked ? 'disabled' : ''}></label><label class="muted">درجة «لا»<input data-f="no" inputmode="decimal" value="${esc(q.no)}" ${locked ? 'disabled' : ''}></label></div>`
    : `<div class="qb-row"><label class="muted">الدرجة القصوى (يرصدها المستشار)<input data-f="max" inputmode="decimal" value="${esc(q.max)}" ${locked ? 'disabled' : ''}></label></div>`}</div>`;
  openModal(`<div class="asb"><h3>${a ? (locked ? 'عرض الاختبار' : 'تعديل الاختبار') : 'اختبار قياس جديد'}</h3>${locked ? `<p class="ap-note">${icon('lock', 'sm')}وصلت استجابات على هذا الاختبار، فلا يمكن تعديل أسئلته أو درجاته حتى تبقى النتائج عادلة.</p>` : ''}
  <div class="fgrid"><label class="wide">عنوان الاختبار *<input id="as-title" value="${esc(st.title)}" ${locked ? 'disabled' : ''}></label>
  <label class="wide">تعليمات للجمعيات<textarea id="as-desc" rows="2" ${locked ? 'disabled' : ''}>${esc(st.desc)}</textarea></label>
  <label>موجّه إلى<select id="as-target" ${locked ? 'disabled' : ''}><option value="all">كل الجمعيات في المشروع</option>${ORDER.filter(s => !['excluded', 'withdrawn'].includes(s)).map(s => `<option value="${s}"${st.target === s ? ' selected' : ''}>الجمعيات في مرحلة: ${esc(OST[s])}</option>`).join('')}</select></label>
  <label>آخر موعد للإجابة<input id="as-due" type="date" value="${esc(st.due)}" ${locked ? 'disabled' : ''}></label></div>
  <h4 class="asb-h">الأسئلة <small class="muted" id="as-tot"></small></h4><div id="as-qs"></div>
  ${locked ? '' : `<div class="asb-add"><span class="muted">إضافة سؤال:</span>${Object.entries(QTYPES).map(([k, l]) => `<button type="button" class="btn sm" data-add="${k}">${icon('plus', 'sm')}${l}</button>`).join('')}</div>`}
  <p class="err" id="as-err"></p>
  <div class="mact">${locked ? '<button class="btn" data-close>إغلاق</button>' : `<button class="btn pri" id="as-save" data-pub="1">حفظ ونشر للجمعيات</button><button class="btn" id="as-draft">حفظ مسودة</button><button class="btn" data-close>إلغاء</button>`}</div></div>`, null, true);
  const box = $('#as-qs'), draw = () => { box.innerHTML = st.qs.length ? st.qs.map(qHtml).join('') : `<p class="muted asb-empty">لم تُضف أسئلة بعد. اختر نوع السؤال من الأزرار أدناه.</p>`; $('#as-tot').textContent = st.qs.length ? `· ${st.qs.length} سؤال · المجموع ${st.qs.reduce((t, q) => t + qMax(q), 0)} درجة` : ''; };
  draw();
  if (locked) return;
  box.addEventListener('input', e => { const el = e.target, qb = el.closest('.qb'); if (!qb) return; const q = st.qs[+qb.dataset.k], f = el.dataset.f;
    if (el.dataset.o != null) q.opts[+el.dataset.o][f] = f === 's' ? latin(el.value).trim() : el.value; else q[f] = ['max', 'yes', 'no'].includes(f) ? latin(el.value).trim() : el.value;
    if (['s', 'max', 'yes', 'no'].includes(f)) { qb.querySelector('.qb-h small').textContent = `حتى ${qMax(q)} درجة`; $('#as-tot').textContent = `· ${st.qs.length} سؤال · المجموع ${st.qs.reduce((t, x) => t + qMax(x), 0)} درجة`; } });
  box.addEventListener('click', e => { const b = e.target.closest('[data-q]'); if (!b) return; const k = +b.closest('.qb').dataset.k, a2 = b.dataset.q;
    if (a2 === 'rm') st.qs.splice(k, 1); else if (a2 === 'up' && k) [st.qs[k - 1], st.qs[k]] = [st.qs[k], st.qs[k - 1]]; else if (a2 === 'dn' && k < st.qs.length - 1) [st.qs[k + 1], st.qs[k]] = [st.qs[k], st.qs[k + 1]];
    else if (a2 === 'oadd') st.qs[k].opts.push({t: '', s: 0}); else if (a2 === 'orm') st.qs[k].opts.splice(+b.dataset.o, 1);
    draw(); });
  $$('#modal-root [data-add]').forEach(b => b.onclick = () => { st.qs.push(nq(b.dataset.add)); draw(); const last = box.lastElementChild; if (last) { last.scrollIntoView({block: 'nearest', behavior: 'smooth'}); const t = last.querySelector('textarea'); if (t) t.focus(); } });
  const save = async pub => {
    const err = t => { $('#as-err').textContent = t; };
    const title = $('#as-title').value.trim(); if (!title) return err('اكتب عنوان الاختبار');
    if (!st.qs.length) return err('أضف سؤالاً واحداً على الأقل');
    for (const [k, q] of st.qs.entries()) {
      if (!String(q.q).trim()) return err(`السؤال ${k + 1}: اكتب نص السؤال`);
      if (q.type === 'mcq') { if (q.opts.some(o => !String(o.t).trim())) return err(`السؤال ${k + 1}: اكتب نص كل الخيارات`); if (q.opts.some(o => isNaN(+o.s))) return err(`السؤال ${k + 1}: درجة كل خيار يجب أن تكون رقماً`); q.opts = q.opts.map(o => ({t: String(o.t).trim(), s: +o.s || 0})); }
      if (['yes', 'no', 'max'].some(f => q[f] != null && isNaN(+q[f]))) return err(`السؤال ${k + 1}: الدرجات يجب أن تكون أرقاماً`);
      ['yes', 'no', 'max'].forEach(f => { if (q[f] != null) q[f] = +q[f] || 0; });
      if (q.type === 'text' && !(q.max > 0)) return err(`السؤال ${k + 1}: حدد الدرجة القصوى`);
      q.q = String(q.q).trim();
    }
    const due = normDate($('#as-due').value); if (due && !okDate(due)) return err('اكتب الموعد بصيغة YYYY-MM-DD');
    const rec = {title, desc: $('#as-desc').value.trim(), target: $('#as-target').value, due, questions: st.qs, status: pub ? 'open' : (a ? a.status : 'draft'), updatedAt: nowISO()};
    if (pub && !aTargets({...rec, projectId: p.id}).length && !await confirmBox('لا توجد جمعيات في الفئة المحددة حالياً. سيظهر الاختبار لها عند انضمامها. متابعة النشر؟', 'نشر')) return;
    closeModal();
    if (a) run(() => B().update('assessments', a.id, rec), pub ? 'نُشر الاختبار للجمعيات' : 'حُفظ الاختبار');
    else run(() => B().add('assessments', {...rec, projectId: p.id, createdAt: nowISO(), createdBy: S.me.id, createdByName: S.me.name || '', access: projAccess(p)}), pub ? 'نُشر الاختبار للجمعيات' : 'حُفظت المسودة');
  };
  $('#as-save').onclick = () => save(true); $('#as-draft').onclick = () => save(false);
}
/* نتائج اختبار: جدول الجمعيات */
function assessResults(a) {
  const p = proj(a.projectId), mx = aMax(a), rs = respOf(a.id), tg = aTargets(a);
  const rows = [...tg.map(o => ({o, r: rs.find(r => r.orgId === o.id || r.org === o.name.trim())})), ...rs.filter(r => !tg.some(o => o.id === r.orgId || o.name.trim() === r.org)).map(r => ({o: {name: r.org}, r}))];
  rows.sort((x, y) => (y.r ? (y.r.status === 'approved' ? 3 : 2) : 0) - (x.r ? (x.r.status === 'approved' ? 3 : 2) : 0) || (+(y.r || {}).score || 0) - (+(x.r || {}).score || 0));
  const ap = rs.filter(r => r.status === 'approved'), avg = ap.length ? Math.round(ap.reduce((t, r) => t + pctOf(+r.score, +r.max || mx), 0) / ap.length) : null;
  openModal(`<h3>نتائج: ${esc(a.title)}</h3><div class="kpis sm"><div class="kpi"><small>أجابت</small><b>${rs.length}</b><span>من ${tg.length} جمعية</span></div><div class="kpi"><small>معتمدة</small><b>${ap.length}</b><span>${rs.length - ap.length} قيد المراجعة</span></div><div class="kpi"><small>متوسط الدرجات المعتمدة</small><b>${avg == null ? '—' : avg + '%'}</b><span>من ${mx} درجة</span></div></div>
  <div class="scroll"><table class="stack"><thead><tr><th>الجمعية</th><th>الحالة</th><th>الدرجة</th><th>أُرسل</th><th></th></tr></thead><tbody>${rows.map(({o, r}) => `<tr><td><b>${esc(o.name)}</b></td><td>${r ? statusTag(ARST, r.status) : '<span class="tag">لم تُجب</span>'}</td><td class="n">${r ? (r.status === 'submitted' && scoreOf(a, r).pend ? `<span class="muted">${scoreOf(a, r).t} + نصية</span>` : `<b>${+r.score || scoreOf(a, r).t}</b> / ${+r.max || mx} <small class="muted">(${pctOf(+r.score || scoreOf(a, r).t, +r.max || mx)}%)</small>`) : '—'}</td><td class="n">${r ? fmtD(localDate(r.submittedAt)) : '—'}</td><td>${r ? `<button class="btn sm" data-act="as-rev" data-id="${esc(r.id)}">${(r.status === 'submitted' && (canCons(p) || (canManage(p) && !consOf(p).length))) || (r.status === 'reviewed' && canManage(p)) ? 'مراجعة' : 'عرض'}</button>` : ''}</td></tr>`).join('')}</tbody></table></div>
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`, null, true);
}
/* مراجعة استجابة: المستشار يرصد درجات الأسئلة النصية ويكتب رأيه، ومدير المشروع يعتمد */
function assessReview(rid) {
  const r = (S.data.assessresp || []).find(x => x.id === rid), a = r && (S.data.assessments || []).find(x => x.id === r.assessId), p = a && proj(a.projectId);
  if (!r || !a || !p) return;
  const hasCons = consOf(p).length > 0;
  const stepC = r.status === 'submitted' && (canCons(p) || (canManage(p) && !hasCons));
  const stepM = (r.status === 'reviewed' || (r.status === 'submitted' && !hasCons)) && canManage(p);
  const manual = {...(r.manual || {})}, mx = aMax(a);
  const ans = (q, v) => q.type === 'mcq' ? esc(((q.opts || [])[+v] || {}).t || '—') : q.type === 'yn' ? (v === 'yes' ? 'نعم' : v === 'no' ? 'لا' : '—') : q.type === 'scale' ? `${esc(v)} من ${q.max}` : `<span class="as-txt">${esc(v || '—')}</span>`;
  openModal(`<div class="asr"><h3>${esc(r.org)} · ${esc(a.title)}</h3><p class="muted" style="margin:0 0 10px">أُرسل ${fmtD(localDate(r.submittedAt))}${r.byName ? ' · ' + esc(r.byName) : ''} · ${statusTag(ARST, r.status)}</p>
  <div class="asr-score"><b id="asr-t">0</b><span>/ ${mx}</span><small id="asr-p"></small></div>
  <ol class="asr-qs">${(a.questions || []).map(q => { const v = (r.answers || {})[q.id], s = qScore(q, v, manual[q.id]); return `<li><div class="asr-q"><b>${esc(q.q)}</b><small class="muted">${QTYPES[q.type]} · حتى ${qMax(q)}</small></div><div class="asr-a">${ans(q, v)}</div><div class="asr-s">${q.type === 'text' && stepC ? `<label>الدرجة<input data-mq="${esc(q.id)}" inputmode="decimal" value="${esc(manual[q.id] ?? '')}" placeholder="0–${qMax(q)}" aria-label="درجة السؤال"></label>` : `<span class="tag ${s == null ? '' : s >= qMax(q) ? 'ok' : ''}">${s == null ? 'تحتاج درجة' : s + ' / ' + qMax(q)}</span>`}</div></li>`; }).join('')}</ol>
  ${r.consNote ? `<div class="asr-note"><small>رأي المستشار${r.consByName ? ' · ' + esc(r.consByName) : ''}</small><p>${esc(r.consNote)}</p></div>` : ''}
  ${r.pmNote && r.status === 'approved' ? `<div class="asr-note pm"><small>رأي مدير المشروع${r.pmByName ? ' · ' + esc(r.pmByName) : ''}</small><p>${esc(r.pmNote)}</p></div>` : ''}
  ${r.pmReturn && r.status === 'submitted' ? `<div class="asr-note warn"><small>أعاده مدير المشروع للمراجعة</small><p>${esc(r.pmReturn)}</p></div>` : ''}
  ${stepC ? `<label class="muted">${hasCons ? 'رأيك وملاحظات التحسين للجمعية' : 'ملاحظات التحسين للجمعية'}<textarea id="asr-cn" rows="3">${esc(r.consNote || '')}</textarea></label>` : ''}
  ${stepM && !stepC ? `<label class="muted">رأي مدير المشروع (يظهر للجمعية مع الدرجة)<textarea id="asr-pn" rows="3">${esc(r.pmNote || '')}</textarea></label>` : ''}
  <p class="err" id="asr-err"></p>
  <div class="mact">${stepC && hasCons ? '<button class="btn pri" id="asr-send">إرسال الدرجات لمدير المشروع</button>' : ''}${stepC && !hasCons && stepM ? '<button class="btn pri" id="asr-ok">رصد الدرجات واعتمادها</button>' : ''}${stepM && !stepC ? '<button class="btn pri" id="asr-ok">اعتماد النتيجة</button><button class="btn" id="asr-back">إعادة للمستشار</button>' : ''}<button class="btn" data-close>${stepC || stepM ? 'إلغاء' : 'إغلاق'}</button></div></div>`, null, true);
  const upd = () => { const {t, pend} = scoreOf(a, r, manual); $('#asr-t').textContent = t; $('#asr-p').textContent = pend ? `${pend} سؤال نصي بانتظار الدرجة` : `${pctOf(t, mx)}%`; return {t, pend}; };
  upd();
  $$('#modal-root [data-mq]').forEach(el => el.oninput = () => { const v = latin(el.value).trim(), q = a.questions.find(x => x.id === el.dataset.mq); el.classList.toggle('bad', v !== '' && (isNaN(+v) || +v < 0 || +v > qMax(q))); manual[el.dataset.mq] = v === '' || isNaN(+v) ? '' : Math.min(Math.max(+v, 0), qMax(q)); upd(); $('#asr-err').textContent = ''; });
  const err = t => { $('#asr-err').textContent = t; };
  const grade = () => { const {t, pend} = upd(); if (pend) { err('ارصد درجة كل الأسئلة النصية أولاً'); return null; } return t; };
  const send = $('#asr-send');
  if (send) { const cn = $('#asr-cn'); send.onclick = () => { const t = grade(); if (t == null) return; const note = cn.value.trim(); closeModal(); run(() => B().update('assessresp', r.id, {manual, score: t, max: mx, consNote: note, status: 'reviewed', consBy: S.me.id, consByName: S.me.name || '', consAt: nowISO(), pmReturn: ''}), 'أُرسلت الدرجات لمدير المشروع للاعتماد'); }; }
  const ok = $('#asr-ok'); if (ok) ok.onclick = () => {
    const t = stepC ? grade() : (+r.score || scoreOf(a, r).t); if (t == null) return;
    const patch = {status: 'approved', score: t, max: mx, pmBy: S.me.id, pmByName: S.me.name || '', pmAt: nowISO(), pmReturn: ''};
    if (stepC) Object.assign(patch, {manual, consNote: ($('#asr-cn') || {}).value ? $('#asr-cn').value.trim() : '', consBy: S.me.id, consByName: S.me.name || '', consAt: nowISO()});
    else patch.pmNote = ($('#asr-pn') || {}).value ? $('#asr-pn').value.trim() : '';
    closeModal(); run(() => B().update('assessresp', r.id, patch), 'اعتُمدت النتيجة وظهرت للجمعية');
  };
  const back = $('#asr-back'); if (back) back.onclick = async () => { closeModal(); const v = await formModal({title: 'إعادة للمستشار', submit: 'إعادة', fields: [{k: 'why', label: 'ما المطلوب مراجعته؟', type: 'textarea', req: true, wide: true}]}); if (v) run(() => B().update('assessresp', r.id, {status: 'submitted', pmReturn: v.why}), 'أُعيدت للمستشار'); };
}
/* ---------- اختبارات القياس من جهة الجمعية ---------- */
function apAssessments(s) {
  if (!s.o || !s.p) return [];
  return (S.data.assessments || []).filter(a => a.projectId === s.p.id && a.status !== 'draft' && (!a.target || a.target === 'all' || a.target === s.o.stage || (S.data.assessresp || []).some(r => r.assessId === a.id)))
    .map(a => ({a, r: (S.data.assessresp || []).find(r => r.assessId === a.id && r.uid === S.me.id)}))
    .filter(x => x.a.status === 'open' || x.r)
    .sort((x, y) => (x.r ? 1 : 0) - (y.r ? 1 : 0) || String(x.a.due || '9').localeCompare(String(y.a.due || '9')));
}
function apAssessSection(s) {
  const l = apAssessments(s); if (!l.length) return '';
  return `<section class="panel ap-rise ap-rv ap-asm"><h2>${icon('gauge', 'sm')}اختبارات القياس</h2><div class="ap-asl">${l.map(({a, r}) => {
    const mx = +((r || {}).max) || aMax(a), late = !r && a.due && a.due < todayStr();
    if (r && r.status === 'approved') { const pc = pctOf(+r.score, mx); return `<article class="ap-as done"><div class="ap-as-ring" style="--p:${pc}"><b>${pc}%</b></div><div><b>${esc(a.title)}</b><small>درجتكم ${+r.score} من ${mx} · اعتُمدت ${fmtD(localDate(r.pmAt))}</small>${r.consNote ? `<p><small class="muted">ملاحظات المستشار:</small> ${esc(r.consNote)}</p>` : ''}${r.pmNote ? `<p><small class="muted">رأي مدير البرنامج:</small> ${esc(r.pmNote)}</p>` : ''}</div></article>`; }
    if (r) return `<article class="ap-as wait"><span class="ap-as-ic">${icon('clock')}</span><div><b>${esc(a.title)}</b><small>أُرسلت إجاباتكم ${fmtD(localDate(r.submittedAt))} · قيد المراجعة ورصد الدرجات</small></div></article>`;
    return `<article class="ap-as todo${late ? ' late' : ''}"><span class="ap-as-ic">${icon('tasks')}</span><div><b>${esc(a.title)}</b><small>${(a.questions || []).length} سؤال${a.due ? ` · ${late ? '<span class="c-red">انتهى الموعد ' + fmtD(a.due) + '</span>' : 'آخر موعد ' + fmtD(a.due)}` : ''}</small>${a.desc ? `<p class="muted">${esc(a.desc)}</p>` : ''}</div><button class="btn pri" data-act="as-take" data-id="${esc(a.id)}">ابدأ الاختبار</button></article>`;
  }).join('')}</div></section>`;
}
function assessTake(aid) {
  const s = apState(), a = (S.data.assessments || []).find(x => x.id === aid); if (!a || !s.o) return;
  if ((S.data.assessresp || []).some(r => r.assessId === a.id && r.uid === S.me.id)) { toast('أرسلتم إجاباتكم على هذا الاختبار من قبل'); return; }
  const key = 'pmo-as-' + a.id; let ans = {}; try { ans = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
  const qs = a.questions || [];
  const qIn = (q, k) => { const v = ans[q.id], n = 'q' + k;
    if (q.type === 'mcq') return `<div class="tk-opts" role="radiogroup">${q.opts.map((o, j) => `<label class="tk-o"><input type="radio" name="${n}" value="${j}"${String(v) === String(j) ? ' checked' : ''}><span>${esc(o.t)}</span></label>`).join('')}</div>`;
    if (q.type === 'yn') return `<div class="tk-opts row" role="radiogroup"><label class="tk-o"><input type="radio" name="${n}" value="yes"${v === 'yes' ? ' checked' : ''}><span>نعم</span></label><label class="tk-o"><input type="radio" name="${n}" value="no"${v === 'no' ? ' checked' : ''}><span>لا</span></label></div>`;
    if (q.type === 'scale') return `<div class="tk-scale" role="radiogroup">${q.lo ? `<small>${esc(q.lo)}</small>` : ''}${Array.from({length: +q.max || 5}, (_, i) => i + 1).map(i => `<label><input type="radio" name="${n}" value="${i}"${+v === i ? ' checked' : ''}><span>${i}</span></label>`).join('')}${q.hi ? `<small>${esc(q.hi)}</small>` : ''}</div>`;
    return `<textarea name="${n}" rows="3" maxlength="3000">${esc(v || '')}</textarea>`; };
  openModal(`<form class="tk" id="tk-f" novalidate><h3>${esc(a.title)}</h3>${a.desc ? `<p class="muted">${esc(a.desc)}</p>` : ''}<div class="tk-prog"><span class="ap-bar gold"><i id="tk-bar" style="transform:scaleX(0)"></i></span><small id="tk-n"></small></div>
  <ol class="tk-qs">${qs.map((q, k) => `<li data-k="${k}"><b class="tk-q">${esc(q.q)}</b>${qIn(q, k)}</li>`).join('')}</ol>
  <p class="muted" style="font-size:13px">تُحفظ إجاباتكم في هذا الجهاز تلقائياً حتى ترسلوها. بعد الإرسال لا يمكن التعديل.</p><p class="err" id="tk-err"></p>
  <div class="mact"><button class="btn pri" type="submit">إرسال الإجابات</button><button class="btn" type="button" data-close>لاحقاً</button></div></form>`, null, true);
  const f = $('#tk-f');
  const read = () => { qs.forEach((q, k) => { const el = f.elements['q' + k]; if (!el) return; const v = q.type === 'text' ? el.value.trim() : (el.value || ''); if (v === '') delete ans[q.id]; else ans[q.id] = v; }); try { localStorage.setItem(key, JSON.stringify(ans)); } catch (e) {} const n = qs.filter(q => ans[q.id] != null && ans[q.id] !== '').length; $('#tk-bar').style.transform = `scaleX(${qs.length ? n / qs.length : 0})`; $('#tk-n').textContent = `${n} من ${qs.length} سؤال`; return n; };
  const onEdit = e => { const li = e.target.closest('li.miss'); if (li) li.classList.remove('miss'); read(); };
  f.addEventListener('input', onEdit); f.addEventListener('change', onEdit); read();
  f.onsubmit = async e => {
    e.preventDefault(); const n = read();
    if (n < qs.length) { const miss = qs.findIndex(q => ans[q.id] == null || ans[q.id] === ''); $('#tk-err').textContent = `أجيبوا عن كل الأسئلة (السؤال ${miss + 1} بلا إجابة)`; const li = f.querySelector(`li[data-k="${miss}"]`); if (li) { li.classList.add('miss'); li.scrollIntoView({block: 'center', behavior: 'smooth'}); } return; }
    if (!await confirmBox('إرسال الإجابات لمدير البرنامج؟ لا يمكن تعديلها بعد الإرسال.', 'إرسال')) return;
    const {t} = scoreOf(a, {answers: ans}), p = s.p;
    await run(async () => {
      await B().put('assessresp', S.me.id + '_' + a.id, {assessId: a.id, projectId: a.projectId, org: myOrg() || s.o.name, orgId: s.o.id, uid: S.me.id, byName: S.me.name || '', answers: ans, auto: t, max: aMax(a), status: 'submitted', submittedAt: nowISO(), access: projAccess(p)});
      try { localStorage.removeItem(key); } catch (er) {}
    }, 'أُرسلت إجاباتكم، وستظهر درجتكم بعد اعتمادها');
  };
}

const FIELD_IC = {'الصحة': 'activity', 'التقنية': 'layout', 'الثقافة': 'palette', 'السياحة': 'map', 'البيئة': 'tree', 'الترفيه': 'star', 'الرياضة': 'medal', 'الخدمات الاجتماعية': 'handshake', 'التعليم والتدريب': 'present', 'الأسرة والطفولة': 'users', 'الإسكان والتنمية': 'building', 'الدعوة والإرشاد': 'book', 'أخرى': 'grid'};
/* ==========================================================================
   سجل التسليم ومحادثته، والمحادثة بين الجمعية وفريق البرنامج
   ========================================================================== */
const roleLbl = u => !u ? '' : u.role === 'assoc' ? (u.org || 'الجمعية') : u.role === 'consultant' ? 'مستشار' : u.role === 'pmo' ? 'مدير مكتب المشاريع' : u.role === 'pm' ? 'مدير المشروع' : ROLES[u.role] || '';
const whoOf = m => { const u = S.data.users.find(x => x.id === m.uid); return {name: m.byName || (u && u.name) || 'مستخدم', role: m.roleLbl || roleLbl(u) || (m.side === 'org' ? 'الجمعية' : 'فريق البرنامج'), side: m.side || (u && u.role === 'assoc' ? 'org' : 'team')}; };
const tmTxt = iso => { const d = new Date(iso); return isNaN(d) ? '' : d.toLocaleTimeString('ar-SA-u-nu-latn', {hour: 'numeric', minute: '2-digit'}); };
const dayTxt = iso => { const d = localDate(iso), t = todayStr(); return d === t ? 'اليوم' : d === addDays(t, -1) ? 'أمس' : fmtD(d); };
const nl2br = t => esc(t).replace(/\n/g, '<br>');
/* من يكتب في محادثة الجمعية: مدير المشروع (ومن معه) والمستشار؛ مدير مكتب المشاريع يطّلع */
const canChat = p => !!p && (canCons(p) || p.managerId === S.me.id || coMgr(p).includes(S.me.id));
const canSeeChat = p => !!p && (canChat(p) || isPMO() || seesAll());

/* ---------- سجل التسليم ---------- */
const reqMsgs = rid => (S.data.reqmsgs || []).filter(m => m.requestId === rid);
function reqTimeline(q) {
  const items = [];
  if (q.createdAt) items.push({at: q.createdAt, kind: 'req', html: `<b>طُلب التسليم</b>${q.createdBy ? ` <small class="muted">· ${esc(userName(q.createdBy))}</small>` : ''}${q.details ? `<p>${nl2br(q.details)}</p>` : ''}${fileChips(q.files, 'sm')}`});
  subsOf('requests', q.id).forEach(x => {
    items.push({at: x.submittedAt, kind: 'sub', side: 'org', html: `<b>أرسلت الجمعية الملف</b> <small class="muted">· ${esc(x.submittedByName || x.org)}</small>${fileChips([{url: x.link, name: x.fileName || x.title, size: x.fileSize}], 'sm')}${x.note ? `<p>${nl2br(x.note)}</p>` : ''}`});
    if (x.reviewedAt && x.status !== 'submitted') items.push({at: x.reviewedAt, kind: x.status === 'accepted' ? 'ok' : 'back', side: 'team', html: `<b>${x.status === 'accepted' ? 'التسليم مطابق، وقُبل' : 'غير مطابق، وأُعيد للجمعية للتعديل'}</b> <small class="muted">· ${esc(userName(x.reviewedBy) || '')}</small>${x.reviewNote ? `<p>${nl2br(x.reviewNote)}</p>` : ''}`});
  });
  reqMsgs(q.id).forEach(m => { const w = whoOf(m); items.push({at: m.at, kind: 'msg', side: w.side, html: `<b>${esc(w.name)}</b> <small class="muted">· ${esc(w.role)}</small><p>${nl2br(m.text)}</p>`}); });
  items.sort((a, b) => String(a.at).localeCompare(String(b.at)));
  const IC = {req: 'inbox', sub: 'upload', ok: 'check', back: 'history', msg: 'msg'};
  return items.length ? items.map(it => `<li class="rt-i k-${it.kind}${it.side ? ' s-' + it.side : ''}"><span class="rt-ic">${icon(IC[it.kind])}</span><div class="rt-b">${it.html}<time>${dayTxt(it.at)} · ${tmTxt(it.at)}</time></div></li>`).join('') : '<li class="muted">لا يوجد شيء بعد</li>';
}
function reqThread(rid) {
  const q = S.data.requests.find(x => x.id === rid); if (!q) return;
  const p = proj(q.projectId), staff = !isPartner(), can = staff ? canOrgs(p) : true;
  const last = subsOf('requests', q.id)[0], st = reqSt(q), canDecide = staff && can && last && last.status === 'submitted';
  S.ui.thread = rid;
  openModal(`<div class="rt"><div class="rt-h"><small class="muted">${esc(staff ? q.org : (p || {}).name || '')}</small><h3>${esc(q.title)}</h3><div class="rt-meta">${subTag(st)}<span class="muted">${q.due ? 'موعد التسليم ' + fmtD(q.due) : 'بلا موعد'}</span></div></div>
  <ol class="rt-log" id="rt-log">${reqTimeline(q)}</ol>
  ${can ? `<div class="rt-c"><label class="muted" for="rt-in">${canDecide ? 'ملاحظات المراجعة (تُحفظ في سجل هذا التسليم وتصل للجمعية)' : staff ? 'ملاحظة أو رد للجمعية' : 'رسالة لفريق البرنامج حول هذا التسليم'}</label><textarea id="rt-in" rows="3" maxlength="4000" placeholder="${canDecide ? 'مثال: الملف مطابق للنموذج، أو: ينقص توقيع الرئيس في الصفحة الأخيرة…' : 'اكتب هنا…'}"></textarea><p class="err" id="rt-err"></p>
  <div class="mact">${canDecide ? `<button class="btn pri" id="rt-ok">${icon('check', 'sm')}مطابق: قبول التسليم</button><button class="btn danger-o" id="rt-back">${icon('history', 'sm')}غير مطابق: إعادة للجمعية</button>` : ''}<button class="btn${canDecide ? '' : ' pri'}" id="rt-send">${icon('msg', 'sm')}إرسال ${canDecide ? 'ملاحظة فقط' : ''}</button>${!staff && ['open', 'returned'].includes(st) ? `<button class="btn pri" data-act="submit" data-col="requests" data-id="${esc(q.id)}">${icon('upload', 'sm')}${last ? 'إعادة إرسال الملف بعد التعديل' : 'رفع الملف'}</button>` : ''}<button class="btn" data-close>إغلاق</button></div></div>` : '<div class="mact"><button class="btn" data-close>إغلاق</button></div>'}</div>`, () => { S.ui.thread = null; }, true);
  const log = $('#rt-log'); if (log) log.scrollTop = log.scrollHeight;
  const inp = $('#rt-in'), err = t => { $('#rt-err').textContent = t; };
  const send = async () => {
    const text = inp.value.trim(); if (!text) return err('اكتب الرسالة أولاً');
    await run(() => B().add('reqmsgs', {requestId: q.id, projectId: q.projectId, org: q.org, uid: S.me.id, byName: S.me.name || '', side: staff ? 'team' : 'org', roleLbl: roleLbl(S.me), text, at: nowISO(), access: projAccess(p)}));
    inp.value = ''; err('');
  };
  const b1 = $('#rt-send'); if (b1) b1.onclick = send;
  if (inp) inp.onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); send(); } };
  const decide = async ok => {
    const note = inp.value.trim(); if (!ok && !note) { err('اكتب ملاحظة توضح ما يحتاج تعديلاً قبل الإعادة'); inp.focus(); return; }
    if (!await confirmBox(ok ? `قبول تسليم «${q.org}» على أنه مطابق؟` : `إعادة التسليم إلى «${q.org}» للتعديل مع ملاحظتك؟`, ok ? 'قبول' : 'إعادة للجمعية')) return reqThread(rid);
    await run(async () => {
      await B().update('submissions', last.id, {status: ok ? 'accepted' : 'returned', reviewNote: note, reviewedBy: S.me.id, reviewedAt: nowISO()});
      await B().update('requests', q.id, {status: ok ? 'accepted' : 'returned', updatedAt: nowISO(), updatedBy: S.me.id});
    }, ok ? 'قُبل التسليم وسُجّل في سجله' : 'أُعيد التسليم للجمعية مع ملاحظتك');
    setTimeout(() => reqThread(rid), 300);
  };
  const bo = $('#rt-ok'); if (bo) bo.onclick = () => decide(true);
  const bb = $('#rt-back'); if (bb) bb.onclick = () => decide(false);
}
const threadBtn = (q, cls = 'btn sm') => { const n = reqMsgs(q.id).length + subsOf('requests', q.id).length; return `<button class="${cls}" data-act="rt-open" data-id="${esc(q.id)}" title="سجل التسليم والملاحظات">${icon('msg', 'sm')}السجل${n ? ` <span class="rt-n">${n}</span>` : ''}</button>`; };

/* ---------- المحادثة بين الجمعية وفريق البرنامج ---------- */
const chatKey = (pid, org) => pid + '|' + String(org || '').trim();
const chatOf = (pid, org) => (S.data.chats || []).filter(m => m.projectId === pid && m.org === String(org || '').trim()).sort((a, b) => String(a.at).localeCompare(String(b.at)));
const chatSeen = k => { try { return localStorage.getItem('pmo-cs-' + S.me.id + '-' + k) || ''; } catch (e) { return ''; } };
const chatMark = (k, at) => { try { if (at && at > chatSeen(k)) localStorage.setItem('pmo-cs-' + S.me.id + '-' + k, at); } catch (e) {} };
const chatUnread = (pid, org) => { const s = chatSeen(chatKey(pid, org)); return chatOf(pid, org).filter(m => m.uid !== S.me.id && m.at > s).length; };
function chatLog(pid, org) {
  const L = chatOf(pid, org); if (!L.length) return '';
  let day = '';
  return L.map(m => { const w = whoOf(m), mine = m.uid === S.me.id, d = localDate(m.at), sep = d !== day ? `<li class="ch-day"><span>${dayTxt(m.at)}</span></li>` : ''; day = d;
    return `${sep}<li class="ch-m ${mine ? 'me' : 's-' + w.side}"><div class="ch-bub">${mine ? '' : `<b>${esc(w.name)} <small>${esc(w.role)}</small></b>`}<p>${nl2br(m.text)}</p><time>${tmTxt(m.at)}</time></div></li>`; }).join('');
}
function chatBox(p, org, opts = {}) {
  const k = chatKey(p.id, org), L = chatOf(p.id, org), write = opts.write, team = [userName(p.managerId), ...coMgr(p).map(userName), ...consOf(p).map(u => u.name + ' (مستشار)')].filter(Boolean);
  if (L.length) chatMark(k, L[L.length - 1].at);
  const draft = (S.ui.cdraft || {})[k] || '';
  return `<div class="chat" data-ck="${esc(k)}">
  <div class="ch-top">${icon('users', 'sm')}<span>${opts.assoc ? `فريق البرنامج: ${esc(team.join('، ') || 'مدير المشروع')}` : `المشاركون: ${esc(org)} · ${esc(team.join('، '))}`}</span>${!write ? `<span class="pill">${icon('eye', 'sm')}اطلاع فقط</span>` : ''}</div>
  <ol class="ch-log" aria-live="polite">${chatLog(p.id, org) || `<li class="ch-empty">${icon('msg')}<p>${opts.assoc ? 'اكتبوا لفريق البرنامج هنا: استفسار، أو طلب دعم، أو متابعة. تُحفظ المحادثة كاملة.' : 'لا توجد رسائل بعد. ابدأ المحادثة مع الجمعية.'}</p></li>`}</ol>
  ${write ? `<form class="ch-in" data-form="chat" data-pid="${esc(p.id)}" data-org="${esc(String(org).trim())}"><textarea id="ch-in" rows="1" maxlength="4000" placeholder="اكتب رسالة… (Enter للإرسال، Shift+Enter لسطر جديد)" aria-label="نص الرسالة">${esc(draft)}</textarea><button class="btn pri" type="submit" aria-label="إرسال">${icon('upload', 'sm')}إرسال</button></form>` : ''}</div>`;
}
async function chatSend(f) {
  const ta = f.querySelector('textarea'), text = ta.value.trim(); if (!text) return;
  const p = proj(f.dataset.pid), org = f.dataset.org; if (!p) return;
  const k = chatKey(p.id, org); S.ui.cdraft = S.ui.cdraft || {}; S.ui.cdraft[k] = '';
  ta.value = ''; ta.style.height = '';
  const o = orgsOf(p.id).find(x => x.name.trim() === org);
  const ok = await run(() => B().add('chats', {projectId: p.id, org, orgId: o ? o.id : '', uid: S.me.id, byName: S.me.name || '', side: isAssoc() ? 'org' : 'team', roleLbl: roleLbl(S.me), text, at: nowISO(), access: projAccess(p)}));
  if (!ok) { S.ui.cdraft[k] = text; ta.value = text; }
}
/* لوحة المحادثات داخل تبويب الجمعيات المستفيدة */
function chatsPanel(p) {
  if (!canSeeChat(p)) return '';
  const os = orgsOf(p.id).filter(o => !['excluded', 'withdrawn'].includes(o.stage));
  const rows = os.map(o => { const L = chatOf(p.id, o.name), last = L[L.length - 1]; return {o, last, n: chatUnread(p.id, o.name), c: L.length}; }).filter(r => r.c).sort((a, b) => String(b.last.at).localeCompare(String(a.last.at)));
  const unread = rows.reduce((t, r) => t + r.n, 0);
  return `<section class="panel chs" style="margin-top:16px"><h2>${icon('msg', 'sm')}المحادثات مع الجمعيات <small class="muted" style="font-weight:400">${unread ? `<span class="c-amber">${unread} رسالة جديدة</span>` : `${rows.length} محادثة`}${canChat(p) ? '' : ' · اطلاع فقط'}</small></h2>
  ${rows.length ? `<ul class="chs-l">${rows.map(r => { const w = whoOf(r.last); return `<li><a href="#org-${esc(r.o.id)}" data-act="org-chat" data-id="${esc(r.o.id)}"><span class="chs-av">${esc(r.o.name.trim().slice(0, 1))}</span><span class="chs-b"><b>${esc(r.o.name)}</b><small>${r.last.uid === S.me.id ? 'أنت: ' : esc(w.name) + ': '}${esc(String(r.last.text).slice(0, 90))}</small></span><span class="chs-t"><time>${dayTxt(r.last.at)}</time>${r.n ? `<b class="chs-n">${r.n}</b>` : ''}</span></a></li>`; }).join('')}</ul>` : `<p class="muted" style="margin:0;font-size:13px">لا توجد محادثات بعد. افتح صفحة أي جمعية من السجل وابدأ المحادثة معها، أو انتظر رسائل الجمعيات من بواباتها.</p>`}</section>`;
}
function orgChatPanel(o, p) {
  if (!canSeeChat(p)) return '';
  return `<section class="panel" id="org-chat"><h2>${icon('msg', 'sm')}المحادثة مع الجمعية</h2>${chatBox(p, o.name, {write: canChat(p)})}</section>`;
}
function assocChatView() {
  const s = apState(); if (!s.p || !myOrg()) return noOrg();
  return `<div class="head"><div><h1>${icon('msg')} المحادثة</h1><p>تواصلوا مع مدير المشروع والمستشار. المحادثة محفوظة ويطّلع عليها فريق البرنامج.</p></div></div><section class="panel ch-page">${chatBox(s.p, myOrg(), {write: true, assoc: true})}</section>`;
}
const myChatUnread = () => { if (!isAssoc()) return 0; const s = apState(); return s.p ? chatUnread(s.p.id, myOrg()) : 0; };
const teamChatUnread = ps => ps.filter(p => canChat(p)).reduce((t, p) => t + orgsOf(p.id).reduce((u, o) => u + chatUnread(p.id, o.name), 0), 0);

function projOrgs(p, m, can) {
  const work = canWork(p);
  let list = orgsOf(p.id);
  if (S.ui.ost) list = list.filter(o => o.stage === S.ui.ost);
  if (S.ui.ofield) list = list.filter(o => o.field === S.ui.ofield);
  const accN = orgsOf(p.id).filter(o => orgAccount(o)).length, allN = orgsOf(p.id).length;
  if (S.ui.oacc) list = list.filter(o => S.ui.oacc === 'on' ? !!orgAccount(o) : !orgAccount(o));
  const q = norm(S.ui.oq || '');
  if (q) list = list.filter(o => norm(o.name + ' ' + (o.contactName || '') + ' ' + (o.city || '')).includes(q));
  const accSort = S.ui.osort === 'acc' ? 1 : S.ui.osort === 'noacc' ? -1 : 0, hasAcc = o => orgAccount(o) ? 1 : 0;
  list = list.slice().sort((a, b) => accSort * (hasAcc(b) - hasAcc(a)) || rank(b) - rank(a) || byName(a, b));
  const all = orgsOf(p.id), byField = FIELDS.map(f => [f, all.filter(o => o.field === f).length]).filter(([f, n]) => n || PRIORITY_FIELDS.includes(f));
  const flag = (v, l) => v ? `<span class="tag ok">${l}</span>` : '';
  const diff = (a, b) => (+b > 0 && a !== '' && a != null) ? signed(+b - +a) : '—';
  const conv = (a, b) => a ? pct(b / a * 100) : '—';
  const cnt = k => AUTO[k][1](p.id);
  const tot = all.length, conv2 = (a, b) => { const x = cnt(a); return x ? Math.round(cnt(b) / x * 100) + '%' : '—'; };
  return `<div class="og-top"><section class="panel og-fn"><h2>${icon('flag', 'sm')}مسار التصفية <small class="muted" style="font-weight:400">من التسجيل حتى التخرج</small></h2>${funnel(p.id)}
  <div class="og-conv"><span>${icon('check', 'sm')}القبول <b>${conv2('reg', 'acc')}</b></span><span>${icon('layers', 'sm')}التمكين <b>${conv2('acc', 'enb')}</b></span><span>${icon('target', 'sm')}التطبيق <b>${conv2('enb', 'app')}</b></span><span>${icon('medal', 'sm')}التخرج <b>${conv2('app', 'grad')}</b></span></div></section>
  <div class="og-side"><section class="panel og-fd"><h2>${icon('grid', 'sm')}التسجيل حسب المجال <small class="muted" style="font-weight:400">${tot} جمعية · ${icon('star', 'sm')} مجال أولوية</small></h2>
  <div class="fd-grid">${byField.map(([f, n]) => `<button class="fd${PRIORITY_FIELDS.includes(f) ? ' prio' : ''}${n ? '' : ' zero'}${S.ui.ofield === f ? ' on' : ''}" data-act="ofield" data-id="${esc(f)}" aria-pressed="${S.ui.ofield === f}" title="${n ? 'تصفية سجل الجمعيات بهذا المجال' : 'لا توجد جمعيات في هذا المجال بعد'}"><span class="fd-ic">${icon(FIELD_IC[f] || 'grid')}</span><span class="fd-t">${esc(f)}${PRIORITY_FIELDS.includes(f) ? `<i class="fd-p" aria-label="مجال أولوية">${icon('star', 'sm')}</i>` : ''}</span><b>${n}</b><span class="fd-bar"><i style="transform:scaleX(${tot ? (n / tot).toFixed(3) : 0})"></i></span></button>`).join('')}</div></section>
  ${scoresPanel(p.id)}</div></div>
  ${regPanel(p)}
  ${annPanel(p)}
  ${popPanel(p)}
  ${certPanel(p)}
  ${assocDeliveriesPanel(p, can)}
  ${chatsPanel(p)}
  ${assessPanel(p)}
  ${refsPanel(p)}
  <section class="panel" style="margin-top:16px"><h2>${icon('building', 'sm')}سجل الجمعيات (${all.length}) <span class="tools">${work ? `<button class="btn sm pri" data-act="add-org" data-id="${esc(p.id)}">جمعية جديدة</button><button class="btn sm" data-act="import-orgs" data-id="${esc(p.id)}">استيراد من جدول</button><button class="btn sm" data-act="scores" data-id="${esc(p.id)}">إدخال درجات القياس</button><button class="btn sm" data-act="promote" data-id="${esc(p.id)}">اعتماد الانتقال</button>` : ''}${can ? `<button class="btn sm" data-act="bulk-req" data-id="${esc(p.id)}">طلب تسليم من الجمعيات</button>` : ''}<button class="btn sm" data-act="export" data-k="orgs" data-id="${esc(p.id)}">تصدير Excel</button></span></h2>
  <div class="tools" style="margin-bottom:12px"><input id="flt-oq" data-filter="oq" type="search" placeholder="بحث بالاسم أو الممثل أو المحافظة" value="${esc(S.ui.oq || '')}">${sel('ost', OST, 'كل المراحل')}${sel('ofield', FIELDS.map(f => [f, f]), 'كل المجالات')}${sel('oacc', [['on', `حساب مفعّل (${accN})`], ['off', `غير مفعّل (${allN - accN})`]], `كل الحسابات (${allN})`)}${sel('osort', [['acc', 'المفعّلة أولاً'], ['noacc', 'غير المفعّلة أولاً']], 'الترتيب: الافتراضي')}</div>
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>الجمعية</th><th>المجال</th><th>الممثل والتواصل</th><th>المرحلة</th><th>الحضور</th><th>التحسن المعرفي</th><th>تحسن الجاهزية</th><th>الإنجازات</th>${work ? '<th></th>' : ''}</tr></thead><tbody>
  ${list.map(o => { const a = orgAtt(o); return `<tr><td><a href="#org-${esc(o.id)}"><b>${esc(o.name)}</b></a>${o.city ? `<br><small class="muted">${esc(o.city)}</small>` : ''}</td><td>${esc(o.field || '—')}${PRIORITY_FIELDS.includes(o.field) ? ' <span class="tag gold">أولوية</span>' : ''}</td><td>${esc(o.contactName || '—')}${o.phone ? `<br><small dir="ltr">${esc(o.phone)}</small>` : ''}</td><td>${statusTag(OST, o.stage)}</td><td class="n">${a ? `<span class="${a.pct < ATT_MIN() ? 'c-red' : 'c-green'}">${pct(a.pct)}</span><br><small class="muted">${a.a} من ${a.n}</small>` : '—'}</td><td class="n">${diff(o.knowPre, o.knowPost)}</td><td class="n">${diff(o.readyPre, o.readyPost)}</td><td>${flag(o.foundationDone || rank(o) >= 3, 'التأسيس')}${flag(o.sessionDone, 'الجلسة')}${flag(o.unitDone, 'الوحدة')}${flag(o.offerSubmitted, 'قدّمت عرضاً')}${flag(o.awarded, 'ترسية')}</td>${work ? `<td class="acts">${can && !orgAccount(o) ? `<button class="btn sm" data-act="invite-org" data-id="${esc(o.id)}" title="${o.invitedAt ? 'أُرسلت دعوة في ' + fmtD(localDate(o.invitedAt)) : ''}">${o.invitedAt ? 'إعادة الدعوة' : 'إنشاء حساب'}</button> ` : orgAccount(o) ? '<span class="tag ok" title="للجمعية حساب دخول">حساب مفعّل</span> ' : ''}<button class="btn sm" data-act="edit-org" data-id="${esc(o.id)}">تحديث</button> <button class="btn sm" data-act="org-creds" data-id="${esc(o.id)}" title="نسخ بيانات الدخول لإرسالها للجمعية">${icon('copy', 'sm')}بيانات التسجيل</button>${can ? ` <button class="btn sm del" data-act="del-org" data-id="${esc(o.id)}">حذف</button>` : ''}</td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>` : empty(all.length ? 'لا توجد جمعيات مطابقة للتصفية' : 'لم تُسجَّل جمعيات بعد. شارك رابط التسجيل، أو أضفها يدوياً، أو الصقها من جدول.')}</section>`;
}
function projEvents(p, m, can) {
  const work = canWork(p), list = eventsOf(p.id).slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
  const ph = id => ((p.phases || []).find(x => x.id === id) || {}).name || '—';
  const ws = list.filter(e => e.type === 'workshop'), hs = list.filter(e => e.type === 'hosting'), att = AUTO.att[1](p.id);
  return `<div class="kpis"><div class="kpi"><small>الورش المنفذة</small><b>${ws.filter(e => e.status === 'done').length}</b><span>من ${ws.length} مجدولة</span></div>
  <div class="kpi"><small>الاستضافات المنفذة</small><b>${hs.filter(e => e.status === 'done').length}</b><span>من ${hs.length}</span></div>
  <div class="kpi${att && att < (CFG.attendanceMin || 80) ? ' warn' : ''}"><small>متوسط الحضور</small><b>${list.some(e => e.status === 'done' && +e.invited) ? pct(att) : '—'}</b><span>المستهدف ${CFG.attendanceMin || 80}% على الأقل</span></div></div>
  <section class="panel"><h2>${icon('present', 'sm')}الورش والاستضافات واللقاءات <span class="tools"><button class="btn sm" data-act="export" data-k="events" data-id="${esc(p.id)}">تصدير Excel</button>${work ? `<button class="btn sm pri" data-act="add-ev" data-id="${esc(p.id)}">فعالية جديدة</button>` : ''}</span></h2>
  <p class="muted" style="margin-top:0;font-size:13px">«سجل الحضور» يحدد الجمعيات الحاضرة، فتُحسب نسبة حضور كل جمعية تلقائياً ويُعتمد عليها في الانتقال بين المراحل.</p>
  ${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>الفعالية</th><th>النوع</th><th>المرحلة</th><th>التاريخ</th><th>المقدم</th><th>الحالة</th><th>الحضور</th>${work ? '<th></th>' : ''}</tr></thead><tbody>
  ${list.map(e => { const late = e.status === 'planned' && e.date && e.date < todayStr(); const a = +e.invited ? +e.attended / +e.invited * 100 : null; return `<tr data-rid="${esc(e.id)}"><td><b>${esc(e.title)}</b> ${evRatingHtml(e)}<br><small class="muted">${esc(e.audience || '')}</small></td><td>${statusTag(EVT, e.type)}</td><td>${esc(ph(e.phaseId))}</td><td class="n${late ? ' c-red' : ''}">${fmtD(e.date)}</td><td>${esc(e.presenter || '—')}</td><td>${statusTag(EVST, e.status)}</td><td class="n">${a != null ? `<span class="${a < (CFG.attendanceMin || 80) ? 'c-red' : ''}">${pct(a)}</span><br><small class="muted">${num(e.attended)} من ${num(e.invited)}</small>` : '—'}</td>${work ? `<td class="acts"><button class="btn sm${e.status !== 'done' && e.date <= todayStr() ? ' pri' : ''}" data-act="att" data-id="${esc(e.id)}">سجل الحضور</button> <button class="btn sm" data-act="edit-ev" data-id="${esc(e.id)}">تحديث</button>${can ? ` <button class="btn sm del" data-act="del-ev" data-id="${esc(e.id)}">حذف</button>` : ''}</td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>` : empty('لا توجد فعاليات')}</section>`;
}

function projKpis(p, m, can) {
  const list = indsOf(p.id).slice().sort((a, b) => (+a.code || 0) - (+b.code || 0)), work = canWork(p), view = S.ui.kview || 'cards';
  const snaps = S.data.snapshots.filter(x => x.projectId === p.id).sort((a, b) => b.date.localeCompare(a.date));
  return `<section class="panel"><h2>${icon('gauge', 'sm')}مؤشرات متابعة المشروع <span class="tools"><span class="seg"><button class="${view === 'cards' ? 'on' : ''}" data-act="kview" data-id="cards">بطاقات</button><button class="${view === 'table' ? 'on' : ''}" data-act="kview" data-id="table">جدول</button></span><button class="btn sm" data-act="print-kpis" data-id="${esc(p.id)}">طباعة / PDF</button><button class="btn sm" data-act="export" data-k="indicators" data-id="${esc(p.id)}">تصدير Excel</button>${work ? `<button class="btn sm pri" data-act="add-ind" data-id="${esc(p.id)}">مؤشر جديد</button>` : ''}</span></h2>
  <p class="muted" style="margin-top:0;font-size:13px">اضغط أي مؤشر لعرض السجلات التي يتكوّن منها. تُحفظ لقطة أسبوعية للمؤشرات تلقائياً${snaps.length ? ` (آخر لقطة ${fmtD(snaps[0].date)})` : ''}، ومنها يُرسم خط الاتجاه وسهم التغير.</p>
  ${!list.length ? empty('لا توجد مؤشرات') : view === 'cards' ? `<h3 class="ksec">المؤشرات الرقمية</h3>${kpiGrid(list.filter(i => +i.target > 0))}${list.some(i => !(+i.target > 0)) ? `<h3 class="ksec">مؤشرات تُحدَّد مستهدفاتها لاحقاً</h3>${kpiGrid(list.filter(i => !(+i.target > 0)))}` : ''}` : indTable(list, work)}</section>`;
}
function projLogframe(p, m, can) {
  const list = lfOf(p.id).slice().sort((a, b) => (+a.order || 0) - (+b.order || 0));
  const lv = list.filter(x => x.kind === 'level'), op = list.filter(x => x.kind === 'output');
  const act = x => can ? `<td class="acts"><button class="btn sm" data-act="edit-lf" data-id="${esc(x.id)}">تعديل</button> <button class="btn sm del" data-act="del-lf" data-id="${esc(x.id)}">حذف</button></td>` : '';
  return `<section class="panel"><h2>${icon('tree', 'sm')}الإطار المنطقي ${can ? `<button class="btn sm pri" data-act="add-lf" data-id="${esc(p.id)}">إضافة صف</button>` : ''}</h2>
  ${lv.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المستوى</th><th>وصف التغيير</th><th>مؤشر التحقق</th><th>المستهدف</th><th>وسيلة التحقق</th><th>الافتراضات</th>${can ? '<th></th>' : ''}</tr></thead><tbody>
  ${lv.map(x => `<tr><td><b>${esc(x.level)}</b></td><td>${esc(x.change)}</td><td>${esc(x.indicator)}</td><td>${esc(x.target)}</td><td>${esc(x.verification)}</td><td><small>${esc(x.assumptions)}</small></td>${act(x)}</tr>`).join('')}</tbody></table></div>` : empty('لا توجد مستويات')}</section>
  <section class="panel" style="margin-top:16px"><h2>${icon('box', 'sm')}المخرجات والأنشطة الرئيسية</h2>
  ${op.length ? `<div class="scroll"><table class="stack"><thead><tr><th>الرمز</th><th>المخرج</th><th>الأنشطة الرئيسية</th><th>المستهدف</th><th>وسيلة التحقق</th>${can ? '<th></th>' : ''}</tr></thead><tbody>
  ${op.map(x => `<tr><td class="n">${esc(x.level)}</td><td><b>${esc(x.change)}</b></td><td>${esc(x.indicator)}</td><td>${esc(x.target)}</td><td>${esc(x.verification)}</td>${act(x)}</tr>`).join('')}</tbody></table></div>` : empty('لا توجد مخرجات')}</section>`;
}

/* ---------- نماذج وحدات المسرعة ---------- */
const childAdd = (col, p, v, msg) => run(() => B().add(col, {...v, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}), msg);
const childUpd = (col, id, v, msg) => run(() => B().update(col, id, {...v, updatedAt: nowISO(), updatedBy: S.me.id}), msg);
const findIn = (col, id) => S.data[col].find(x => x.id === id);
async function delChild(col, id, label) { const x = findIn(col, id); if (x) trashFlow(col, id, x[label] || x.title || x.name || ''); }

async function savePhase(p, phId) {
  const ph = (p.phases || []).find(x => x.id === phId);
  const v = await formModal({title: ph ? 'تعديل المرحلة' : 'مرحلة جديدة', values: ph ? {name: ph.name, startDate: ph.start, endDate: ph.end} : {startDate: todayStr()}, fields: [
    {k: 'name', label: 'اسم المرحلة', req: true, wide: true}, {k: 'startDate', label: 'البداية', type: 'date', req: true}, {k: 'endDate', label: 'النهاية', type: 'date', req: true}]});
  if (!v) return;
  const item = {id: ph ? ph.id : 'ph' + uid(), name: v.name, start: v.startDate, end: v.endDate};
  const phases = ph ? p.phases.map(x => x.id === ph.id ? item : x) : [...(p.phases || []), item];
  await run(() => B().update('projects', p.id, {phases, updatedAt: nowISO()}), 'حُفظت المرحلة');
}
async function saveWp(w, pid) {
  const p = proj(w ? w.projectId : pid); if (!p) return;
  const v = await formModal({title: w ? 'تعديل حزمة العمل' : 'حزمة عمل جديدة', values: w || {status: 'todo', code: String(wpsOf(p.id).length + 1)}, fields: [
    {k: 'code', label: 'الرمز'}, {k: 'status', label: 'الحالة', type: 'select', options: opts(WPST)},
    {k: 'name', label: 'حزمة العمل', req: true, wide: true}, {k: 'works', label: 'الأعمال الرئيسة', type: 'textarea', wide: true},
    {k: 'output', label: 'المخرج الرئيس', type: 'textarea', wide: true}, {k: 'ownerId', label: 'المسؤول', type: 'select', empty: 'غير محدد', options: teamOpts(p, w && w.ownerId)},
    {k: 'support', label: 'الأدوار المساندة', type: 'textarea', wide: true}]});
  if (!v) return;
  w ? childUpd('wps', w.id, v, 'حُفظت') : childAdd('wps', p, v, 'أُضيفت الحزمة');
}
const orgFields = () => [
  {k: 'name', label: 'اسم الجمعية', req: true, wide: true},
  {k: 'field', label: 'المجال', type: 'select', empty: 'اختر', options: FIELDS.map(f => [f, f + (PRIORITY_FIELDS.includes(f) ? ' (أولوية)' : '')])},
  {k: 'city', label: 'المحافظة / المدينة'},
  {k: 'contactName', label: 'اسم الممثل'}, {k: 'phone', label: 'الجوال', type: 'tel'}, {k: 'email', label: 'البريد', type: 'email'}, {k: 'regNo', label: 'رقم الترخيص'},
  {k: 'stage', label: 'المرحلة الحالية', type: 'select', options: opts(OST)},
  {k: 'knowPre', label: 'القياس المعرفي القبلي', type: 'number'}, {k: 'knowPost', label: 'القياس المعرفي البعدي', type: 'number'},
  {k: 'readyPre', label: 'مقياس الجاهزية القبلي', type: 'number'}, {k: 'readyPost', label: 'مقياس الجاهزية البعدي', type: 'number'},
  {k: 'foundationDone', label: 'أتمت ورش التأسيس', type: 'check'}, {k: 'sessionDone', label: 'نُفذت الجلسة الاستشارية', type: 'check'},
  {k: 'unitDone', label: 'وحدة الإسناد مستوفية لقائمة التحقق', type: 'check'}, {k: 'offerSubmitted', label: 'قدّمت عرضاً عبر اعتماد', type: 'check'},
  {k: 'awarded', label: 'حصلت على ترسية', type: 'check'},
  {k: 'opportunity', label: 'المنافسة / الفرصة', wide: true}, {k: 'docsLink', label: 'رابط ملف مستندات الجمعية', type: 'url', wide: true}, {k: 'notes', label: 'ملاحظات', type: 'textarea', wide: true}];
async function saveOrg(o, pid) {
  const p = proj(o ? o.projectId : pid); if (!p) return;
  const v = await formModal({title: o ? o.name : 'جمعية جديدة', values: o || {stage: 'registered'}, fields: orgFields()});
  if (!v) return;
  const dup = !o && orgsOf(p.id).some(x => x.name.trim() === v.name.trim());
  if (dup) { toast('هذه الجمعية مسجلة مسبقاً', 'err'); return; }
  o ? childUpd('orgs', o.id, v, 'حُفظت بيانات الجمعية') : childAdd('orgs', p, v, 'أُضيفت الجمعية');
}
async function importOrgs(pid) {
  const p = proj(pid); if (!p) return;
  const v = await formModal({title: 'استيراد الجمعيات من جدول التسجيل', submit: 'استيراد', fields: [{k: 'rows', label: 'انسخ الصفوف من Google Sheets أو Excel والصقها هنا', type: 'textarea', wide: true, req: true, hint: 'ترتيب الأعمدة: اسم الجمعية | المجال | المحافظة | اسم الممثل | الجوال | البريد. يُتجاهل صف العناوين والجمعيات المسجلة مسبقاً.'}]});
  if (!v) return;
  const have = new Set(orgsOf(p.id).map(o => o.name.trim())), rows = [];
  v.rows.split(/\r?\n/).forEach(line => {
    const c = (line.includes('\t') ? line.split('\t') : line.split(',')).map(x => x.trim());
    if (!c[0] || c[0].includes('@') || /^\d+$/.test(c[0]) || /^(اسم|الاسم|name)/i.test(c[0]) || have.has(c[0])) return;
    have.add(c[0]);
    rows.push({name: c[0], field: FIELDS.find(f => (c[1] || '').includes(f)) || (c[1] ? 'أخرى' : ''), city: c[2] || '', contactName: c[3] || '', phone: c[4] || '', email: c[5] || '', stage: 'registered', notes: c[1] && !FIELDS.some(f => c[1].includes(f)) ? 'المجال كما ورد: ' + c[1] : ''});
  });
  if (!rows.length) { toast('لم أجد صفوفاً جديدة للاستيراد', 'err'); return; }
  await run(async () => { for (const r of rows) await B().add('orgs', {...r, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}); }, `استُوردت ${rows.length} جمعية`);
}
async function saveEvent(e, pid) {
  const p = proj(e ? e.projectId : pid); if (!p) return;
  const v = await formModal({title: e ? e.title : 'فعالية جديدة', values: e || {type: 'workshop', status: 'planned', date: todayStr(), minStage: 'accepted'}, fields: [
    {k: 'title', label: 'العنوان', req: true, wide: true}, {k: 'type', label: 'النوع', type: 'select', options: opts(EVT)},
    {k: 'phaseId', label: 'المرحلة', type: 'select', empty: 'بدون', options: (p.phases || []).map(x => [x.id, x.name])},
    {k: 'date', label: 'التاريخ', type: 'date', req: true}, {k: 'time', label: 'الوقت (مثال 10:00)', hint: 'يظهر للجمعيات مع عدّ تنازلي'}, {k: 'presenter', label: 'المقدم'}, {k: 'audience', label: 'الفئة المستهدفة'},
    {k: 'location', label: 'المكان'}, {k: 'link', label: 'رابط الحضور عن بُعد (اختياري)'},
    {k: 'minStage', label: 'الجمعيات المدعوة', type: 'select', options: ORDER.slice(0, 5).map(st => [st, 'من مرحلة «' + OST[st] + '» فأعلى'])},
    {k: 'status', label: 'الحالة', type: 'select', options: opts(EVST)},
    {k: 'invited', label: 'عدد المدعوين / المسجلين', type: 'number'}, {k: 'attended', label: 'عدد الحاضرين', type: 'number'},
    {k: 'notes', label: 'ملاحظات وتوثيق', type: 'textarea', wide: true}]});
  if (!v) return;
  if (+v.attended > +v.invited && +v.invited > 0) { toast('عدد الحاضرين أكبر من المدعوين', 'err'); return; }
  e ? childUpd('events', e.id, v, 'حُفظت الفعالية') : childAdd('events', p, v, 'أُضيفت الفعالية');
}
async function saveInd(i, pid) {
  const p = proj(i ? i.projectId : pid); if (!p) return;
  const v = await formModal({title: i ? i.name : 'مؤشر جديد', values: i || {unit: 'n', auto: '', code: String(indsOf(p.id).length + 1)}, fields: [
    {k: 'code', label: 'الرمز'}, {k: 'name', label: 'المؤشر', req: true}, {k: 'method', label: 'طريقة الرصد', wide: true},
    {k: 'target', label: 'المستهدف الرقمي', type: 'number', hint: 'اتركه 0 إن كان المستهدف وصفياً'}, {k: 'unit', label: 'الوحدة', type: 'select', options: [['n', 'عدد'], ['pct', 'نسبة %']]},
    {k: 'targetText', label: 'وصف المستهدف', wide: true},
    {k: 'auto', label: 'طريقة الحساب', type: 'select', options: [['', 'يدوي'], ...Object.entries(AUTO).map(([k, a]) => [k, 'تلقائي: ' + a[0]])]},
    {k: 'achieved', label: 'المحقق (للمؤشر اليدوي)', type: 'number'},
    {k: 'verification', label: 'وسيلة التحقق'}, {k: 'frequency', label: 'دورية المتابعة'}]});
  if (!v) return;
  i ? childUpd('indicators', i.id, v, 'حُفظ المؤشر') : childAdd('indicators', p, v, 'أُضيف المؤشر');
}
async function saveDel(d, pid) {
  const p = proj(d ? d.projectId : pid); if (!p) return;
  const full = canManage(p);
  const f = [{k: 'status', label: 'الحالة', type: 'select', options: opts(DST)}, {k: 'link', label: 'رابط الملف', type: 'url', wide: true}, {k: 'notes', label: 'ملاحظات', type: 'textarea', wide: true}];
  if (full) f.unshift({k: 'num', label: 'الرقم'}, {k: 'title', label: 'التقرير', req: true, wide: true}, {k: 'due', label: 'موعد التسليم', type: 'date', req: true}, {k: 'period', label: 'الفترة المغطاة'});
  const v = await formModal({title: d ? d.title : 'تقرير في الجدول', values: d || {status: 'todo'}, fields: f});
  if (!v) return;
  d ? childUpd('deliverables', d.id, v, 'حُفظ') : childAdd('deliverables', p, v, 'أُضيف للجدول');
}
async function saveLf(x, pid) {
  const p = proj(x ? x.projectId : pid); if (!p) return;
  const v = await formModal({title: x ? 'تعديل صف الإطار المنطقي' : 'صف جديد', values: x || {kind: 'level', order: lfOf(p.id).length + 1}, fields: [
    {k: 'kind', label: 'النوع', type: 'select', options: [['level', 'مستوى (غاية / نتيجة)'], ['output', 'مخرج']]}, {k: 'order', label: 'الترتيب', type: 'number'},
    {k: 'level', label: 'المستوى أو رمز المخرج', req: true}, {k: 'change', label: 'وصف التغيير / المخرج', type: 'textarea', wide: true, req: true},
    {k: 'indicator', label: 'مؤشر التحقق / الأنشطة الرئيسية', type: 'textarea', wide: true}, {k: 'target', label: 'المستهدف'},
    {k: 'verification', label: 'وسيلة التحقق'}, {k: 'assumptions', label: 'الافتراضات', type: 'textarea', wide: true}]});
  if (!v) return;
  x ? childUpd('logframe', x.id, v, 'حُفظ') : childAdd('logframe', p, v, 'أُضيف');
}
async function importSeed() {
  if (!window.PMO_SEED) return;
  if (!await confirmBox('تحميل بيانات مسرعة الإسناد الحكومي (المراحل والمهام وحزم العمل والمؤشرات والورش وجدول التقارير والإطار المنطقي والإجراءات والمخاطر) إلى قاعدة البيانات؟ ستكون أنت مدير المشروع مبدئياً، وتظهر أسماء المسؤولين نصاً حتى تربطهم بحساباتهم.', 'تحميل', 'تحميل')) return;
  const d = window.PMO_SEED(), nm = id => { const u = d.users.find(x => x.id === id); return u ? 'n:' + u.name : id; };
  let pid;
  const ok = await run(async () => {
    const pr = d.projects[0], {id, ...rest} = pr;
    pid = await B().add('projects', {...rest, managerId: S.me.id, memberIds: [], createdAt: nowISO(), createdBy: S.me.id});
    await publishPublic({...rest, id: pid});
    const idm = {};
    for (const col of CHILD) for (const x of d[col] || []) {
      const {id: oid, ...r} = x;
      ['assigneeId', 'ownerId'].forEach(k => { if (r[k]) r[k] = nm(r[k]); });
      if (r.meetingId) r.meetingId = idm[r.meetingId] || '';
      idm[oid] = await B().add(col, {...r, projectId: pid, access: [S.me.id], createdBy: S.me.id, createdAt: nowISO()});
    }
  }, 'حُمّلت بيانات المسرعة');
  if (ok && pid) go('project-' + pid);
}


/* ---------- اللقطات الأسبوعية واتجاه المؤشرات ---------- */
let snapBusy = false;
/* إصلاح صلاحيات بيانات المشاريع: يضمن أن كل بند يحمل فريق مشروعه الحالي (يعمل لمدير المكتب فقط) */
let accBusy = false; const accDone = new Set();
function syncAccess() {
  if (accBusy || S.mode !== 'firebase' || !isPMO() || !CHILD.every(c => S.loaded.has(c)) || !S.loaded.has('projects') || !fresh(...CHILD, 'projects')) return;
  const ops = [];
  S.data.projects.forEach(p => { const want = projAccess(p).sort().join(); CHILD.forEach(col => S.data[col].filter(x => x.projectId === p.id && (x.access || []).slice().sort().join() !== want && !accDone.has(col + x.id)).forEach(x => ops.push({col, id: x.id, patch: {access: projAccess(p)}}))); });
  if (!ops.length) return;
  accBusy = true; ops.forEach(o => accDone.add(o.col + o.id));
  B().batchEach(ops).then(n => { if (n.fail) console.warn('access sync: تعذّر تحديث', n.fail); }).finally(() => { accBusy = false; });
}
function ensureSnapshots() {
  if (snapBusy || !S.me || !S.loaded.has('snapshots') || !S.loaded.has('indicators') || !S.loaded.has('tasks') || !fresh('snapshots', 'indicators', 'tasks')) return;
  const t0 = todayStr();
  const due = visibleProjects().filter(p => p.status === 'active' && canManage(p) && !S.data.snapshots.some(x => x.projectId === p.id && diffDays(t0, x.date) < 7));
  if (!due.length) return;
  snapBusy = true;
  Promise.all(due.map(p => { const m = M(p), values = {}; indsOf(p.id).forEach(i => { values[i.id] = indVal(i); });
    return B().add('snapshots', {projectId: p.id, date: t0, values, actual: Math.round(m.actual), planned: Math.round(m.planned), access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}); }))
    .catch(e => console.warn('snapshot', e)).finally(() => { snapBusy = false; });
}
function indSeries(i) {
  const pts = S.data.snapshots.filter(x => x.projectId === i.projectId && x.values && x.values[i.id] != null && x.date < todayStr()).sort((a, b) => a.date.localeCompare(b.date)).map(x => ({d: x.date, v: +x.values[i.id]}));
  return [...pts, {d: todayStr(), v: indVal(i)}];
}
function spark(pts, w = 110, h = 30) {
  if (pts.length < 2) return `<span class="spark-empty">يظهر الاتجاه بعد أسبوع من المتابعة</span>`;
  const vs = pts.map(p => p.v), mn = Math.min(...vs), mx = Math.max(...vs), r = mx - mn || 1;
  const xy = pts.map((p, k) => [w - (k / (pts.length - 1)) * w, h - 3 - ((p.v - mn) / r) * (h - 6)]);
  const d = xy.map((q, k) => (k ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' ');
  const last = xy[xy.length - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true"><path d="${d} L ${last[0]} ${h} L ${w} ${h} Z" class="sa"/><path d="${d}" class="sl"/><circle cx="${last[0]}" cy="${last[1]}" r="3"/></svg>`;
}
function ring(p, size = 64) {
  const r = size / 2 - 6, c = 2 * Math.PI * r, v = p == null ? 0 : clamp(p, 0, 100);
  const cls = p == null ? 'none' : v >= 100 ? 'full' : v >= 50 ? 'mid' : 'low';
  return `<svg class="ring ${cls}" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" aria-hidden="true"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="rb"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="rf" style="--d:${(v / 100 * c).toFixed(1)}" stroke-dasharray="${(v / 100 * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/><text x="50%" y="54%" text-anchor="middle" dominant-baseline="middle">${p == null ? '—' : Math.round(v) + '%'}</text></svg>`;
}
function kpiCard(i) {
  const v = indVal(i), p = indPct(i), pts = indSeries(i), prev = pts.length > 1 ? pts[pts.length - 2].v : null, d = prev == null ? null : v - prev;
  const tr = d == null ? '' : d > 0 ? `<span class="trend up">▲ ${indFmt(i, d)}</span>` : d < 0 ? `<span class="trend down">▼ ${indFmt(i, -d)}</span>` : `<span class="trend flat">بلا تغير</span>`;
  return `<button class="kcard" data-act="drill-ind" data-id="${esc(i.id)}" title="اضغط لعرض التفاصيل">${ring(p)}<div class="kc-body"><small>${esc(i.name)}</small><b>${indFmt(i, v)}</b><span>${+i.target > 0 ? 'من ' + indFmt(i, +i.target) : esc(i.targetText || '')}</span></div><div class="kc-foot">${spark(pts)}${tr}</div></button>`;
}
const kpiGrid = list => `<div class="kgrid">${list.map(kpiCard).join('')}</div>`;

/* ---------- التفاصيل عند النقر ---------- */
function showList(title, sub, headers, rows, opts = {}) {
  S.ui.lastList = {name: title, headers, rows: rows.map(r => r.map(c => typeof c === 'object' && c ? c.x : c))};
  const cell = c => typeof c === 'object' && c ? c.h : esc(c);
  openModal(`<h3>${esc(title)}</h3>${sub ? `<p class="muted" style="margin-top:-6px">${esc(sub)}</p>` : ''}
  ${rows.length ? `<div class="scroll" style="max-height:60vh"><table class="stack"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : empty(opts.empty || 'لا توجد سجلات')}
  <div class="mact">${rows.length ? '<button class="btn" data-act="export-last">تصدير Excel</button>' : ''}<button class="btn" data-close>إغلاق</button></div>`, null, true);
}
const lnk = (href, t) => ({h: `<a href="#${esc(href)}" data-close>${esc(t)}</a>`, x: t});
const orgRows = list => list.map(o => { const a = orgAtt(o); return [lnk('org-' + o.id, o.name), o.field || '—', OST[o.stage] || '', a ? pct(a.pct) : '—', o.contactName || '—', o.phone || '—']; });
const ORG_H = ['الجمعية', 'المجال', 'المرحلة', 'الحضور', 'الممثل', 'الجوال'];
function drillInd(i) {
  const pid = i.projectId, k = i.auto, sub = `المحقق ${indFmt(i, indVal(i))}${+i.target > 0 ? ' من ' + indFmt(i, +i.target) : ''} · ${i.method || ''}`;
  const orgF = {reg: () => true, acc: o => rank(o) >= 1, fdone: o => o.foundationDone || rank(o) >= 3, enb: o => rank(o) >= 3, app: o => rank(o) >= 4, grad: o => rank(o) >= 5, units: o => o.unitDone, sessions: o => o.sessionDone, offers: o => o.offerSubmitted, awards: o => o.awarded};
  if (orgF[k]) return showList(i.name, sub, ORG_H, orgRows(orgsOf(pid).filter(orgF[k])), {empty: 'لا توجد جمعيات تحقق هذا المؤشر بعد'});
  if (k === 'ws' || k === 'att') { const ev = eventsOf(pid).filter(e => (k === 'ws' ? e.type === 'workshop' : true) && e.status === 'done'); return showList(i.name, sub, ['الفعالية', 'التاريخ', 'الحاضرون', 'المدعوون', 'الحضور'], ev.map(e => [e.title, fmtD(e.date), num(e.attended), num(e.invited), +e.invited ? pct(+e.attended / +e.invited * 100) : '—']), {empty: 'لم تُسجَّل فعاليات منفذة بعد'}); }
  if (k === 'reps') return showList(i.name, sub, ['التقرير', 'موعد التسليم', 'الحالة'], delsOf(pid).map(d => [d.title, fmtD(d.due), DST[d.status]]));
  if (k === 'know' || k === 'ready') { const a = k === 'know' ? ['knowPre', 'knowPost'] : ['readyPre', 'readyPost']; return showList(i.name, sub, ['الجمعية', 'القبلي', 'البعدي', 'التحسن'], orgsOf(pid).filter(o => +o[a[1]] > 0).map(o => [lnk('org-' + o.id, o.name), num(o[a[0]]), num(o[a[1]]), signed(+o[a[1]] - +o[a[0]])]), {empty: 'لم تُدخل درجات القياس بعد'}); }
  return showList(i.name, sub, ['التاريخ', 'القيمة'], indSeries(i).reverse().map(x => [fmtD(x.d), indFmt(i, x.v)]));
}
function drillDash(k) {
  const t0 = todayStr();
  if (k === 'overdue') return showList('المهام المتأخرة', '', ['المهمة', 'المشروع', 'المسؤول', 'الاستحقاق', 'التأخير'], vis('tasks').filter(t => t.status !== 'done' && t.dueDate && t.dueDate < t0).sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map(t => [t.title, (proj(t.projectId) || {}).name, userName(t.assigneeId), fmtD(t.dueDate), diffDays(t0, t.dueDate) + ' يوم']));
  if (k === 'acts') return showList('الإجراءات المفتوحة', '', ['الإجراء', 'المسؤول', 'الاستحقاق', 'المصدر'], vis('actions').filter(a => a.status !== 'done').sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate))).map(a => [a.title, userName(a.ownerId), {h: `<span class="${a.dueDate && a.dueDate < t0 ? 'c-red' : ''}">${fmtD(a.dueDate)}</span>`, x: fmtD(a.dueDate)}, a.source || '—']));
  if (k === 'risks') return showList('المخاطر والقضايا المفتوحة', '', ['النوع', 'العنوان', 'الدرجة', 'المسؤول', 'خطة المعالجة'], vis('risks').filter(r => r.status !== 'closed').sort((a, b) => score(b) - score(a)).map(r => [RTYPE[r.type], r.title, score(r), userName(r.ownerId), r.mitigation || 'لا توجد']));
  if (k === 'upcoming') return showList('الاستحقاقات خلال 14 يوماً', '', ['التاريخ', 'النوع', 'البند', 'المسؤول'], upcoming(null, 14).map(x => [fmtD(x.d), x.kind, x.t, x.who || '—']));
  if (k === 'progress') { const ps = visibleProjects().filter(p => p.status === 'active'); return showList('الإنجاز حسب المشروع', '', ['المشروع', 'الفعلي', 'المخطط', 'الانحراف'], ps.map(p => { const m = M(p); return [p.name, pct(m.actual), pct(m.planned), signed(m.sv)]; })); }
}

/* ---------- استيراد المشاريع من Excel ---------- */
const IMPH = {
  p: {name: ['اسم المشروع', 'المشروع', 'الاسم', 'name'], code: ['رمز المشروع', 'الرمز', 'code'], manager: ['مدير المشروع', 'المدير', 'manager'], sponsor: ['الجهة الراعية', 'الجهة الممولة', 'الجهة الراعية / الممولة', 'sponsor'], startDate: ['تاريخ البداية', 'البداية', 'start'], endDate: ['تاريخ النهاية', 'النهاية', 'end'], budget: ['الميزانية', 'budget'], spent: ['المصروف', 'spent'], status: ['الحالة', 'status'], priority: ['الأولوية', 'priority'], description: ['الوصف', 'الوصف والأهداف', 'description'], link: ['رابط المستندات', 'رابط مجلد المستندات', 'الرابط', 'link'], tools: ['الأدوات المفعلة', 'أدوات المشروع', 'التبويبات', 'tools']},
  ph: {project: ['رمز المشروع', 'المشروع', 'اسم المشروع'], name: ['اسم المرحلة', 'المرحلة', 'phase'], start: ['تاريخ البداية', 'البداية', 'start'], end: ['تاريخ النهاية', 'النهاية', 'end']},
  t: {project: ['رمز المشروع', 'المشروع', 'اسم المشروع'], phase: ['المرحلة', 'اسم المرحلة', 'phase'], title: ['المهمة', 'اسم المهمة', 'العنوان', 'task'], assignee: ['المسؤول', 'المسؤول (البريد أو الاسم)', 'assignee'], startDate: ['تاريخ البداية', 'البداية', 'start'], dueDate: ['تاريخ الاستحقاق', 'الاستحقاق', 'تاريخ النهاية', 'النهاية', 'due'], status: ['الحالة', 'status'], progress: ['نسبة الإنجاز', 'الإنجاز', 'progress'], weight: ['الوزن', 'weight'], milestone: ['معلم', 'معلم؟', 'milestone'], note: ['ملاحظات', 'ملاحظة', 'note'], org: ['الجهة الشريكة', 'الجهة المنفذة', 'org'], links: ['روابط الملفات', 'الروابط', 'links'], completedAt: ['تاريخ الاكتمال', 'اكتملت في', 'completed']}
};
const IMP_TPL = {
  'المشاريع': [['اسم المشروع', 'رمز المشروع', 'مدير المشروع', 'الجهة الراعية', 'تاريخ البداية', 'تاريخ النهاية', 'الميزانية', 'المصروف', 'الحالة', 'الأولوية', 'الوصف', 'رابط المستندات', 'الأدوات المفعلة'], ['مسرعة جمعيات منطقة جازان', 'ACC-JZN-01', 'name@example.com', 'صندوق دعم الجمعيات', '2027-01-03', '2027-06-30', 250000, 0, 'نشط', 'عالية', 'وصف مختصر للمشروع وأهدافه', '', '']],
  'المراحل': [['رمز المشروع', 'اسم المرحلة', 'تاريخ البداية', 'تاريخ النهاية'], ['ACC-JZN-01', 'التهيئة والإعداد', '2027-01-03', '2027-01-20'], ['ACC-JZN-01', 'التسجيل والقبول', '2027-01-21', '2027-02-15']],
  'المهام': [['رمز المشروع', 'المرحلة', 'المهمة', 'المسؤول', 'تاريخ البداية', 'تاريخ الاستحقاق', 'الحالة', 'نسبة الإنجاز', 'الوزن', 'معلم', 'ملاحظات', 'الجهة الشريكة', 'روابط الملفات'], ['ACC-JZN-01', 'التهيئة والإعداد', 'اعتماد خطة التنفيذ', 'name@example.com', '2027-01-03', '2027-01-08', 'لم تبدأ', 0, 1, 'لا', '', '', ''], ['ACC-JZN-01', 'التسجيل والقبول', 'إغلاق التسجيل واعتماد القائمة', 'اسم الشخص', '2027-02-10', '2027-02-15', 'لم تبدأ', 0, 1, 'نعم', '']],
  'المخاطر': [['رمز المشروع', 'النوع', 'الوصف', 'الاحتمال', 'الأثر', 'الحالة', 'المسؤول', 'خطة المعالجة'], ['ACC-JZN-01', 'خطر', 'تأخر اعتماد الخطة من الجهة المانحة', 3, 4, 'مفتوح', 'name@example.com', 'متابعة أسبوعية مع ممثل الجهة']],
  'الإجراءات': [['رمز المشروع', 'الإجراء', 'المسؤول', 'الجهة الشريكة', 'الاستحقاق', 'المصدر', 'الحالة', 'ملاحظات'], ['ACC-JZN-01', 'إرسال محضر اجتماع الانطلاق', 'name@example.com', '', '2027-01-10', 'اجتماع الانطلاق', 'مفتوح', '']],
  'المؤشرات': [['رمز المشروع', 'الرمز', 'المؤشر', 'طريقة الرصد', 'المستهدف', 'الوحدة', 'وصف المستهدف', 'المحقق', 'وسيلة التحقق', 'دورية المتابعة'], ['ACC-JZN-01', '1', 'عدد الجمعيات المستفيدة', 'سجل الجمعيات', 30, 'عدد', '', 0, 'كشف المستفيدين', 'شهري']],
  'حزم العمل': [['رمز المشروع', 'الرمز', 'حزمة العمل', 'الأعمال الرئيسة', 'المخرج الرئيس', 'المسؤول', 'الأدوار المساندة', 'الحالة'], ['ACC-JZN-01', '1', 'إدارة المشروع', 'التخطيط والمتابعة والتقارير', 'خطة معتمدة وتقارير دورية', 'name@example.com', '', 'جارية']],
  'جدول التقارير': [['رمز المشروع', 'الرقم', 'التقرير', 'موعد التسليم', 'الفترة المغطاة', 'الحالة', 'رابط الملف', 'ملاحظات'], ['ACC-JZN-01', '1', 'التقرير الشهري الأول', '2027-02-01', 'يناير 2027', 'لم يبدأ', '', '']],
  'الإطار المنطقي': [['رمز المشروع', 'النوع', 'الترتيب', 'المستوى', 'الوصف', 'مؤشر التحقق', 'المستهدف', 'وسيلة التحقق', 'الافتراضات'], ['ACC-JZN-01', 'مستوى', 1, 'الغاية', 'تعزيز استدامة الجمعيات', 'نسبة الجمعيات المستدامة', '60%', 'تقرير التقييم', 'استمرار دعم المانح']],
  'الاجتماعات': [['رمز المشروع', 'العنوان', 'التاريخ', 'النوع', 'الحضور', 'جدول الأعمال', 'الخلاصة', 'القرارات'], ['ACC-JZN-01', 'اجتماع الانطلاق', '2027-01-04', 'لجنة التوجيه', 'فريق المشروع وممثل المانح', 'عرض الخطة', 'اعتُمدت الخطة', 'اعتماد الخطة\nتحديد نقاط الاتصال']],
  'تعليمات': [['التعليمات'], ['كل الأوراق بعد «المشاريع» اختيارية. احذف أي ورقة لا تحتاجها أو اتركها فارغة.'], ['عمود «الأدوات المفعلة» في ورقة المشاريع اختياري: اكتب أسماء التبويبات مفصولة بفاصلة (مثل: الخطة والمراحل، المؤشرات، الإجراءات، المخاطر والقضايا)، أو اتركه فارغاً لتفعيلها كلها.'], ['ورقة «المشاريع» إلزامية، و«المراحل» و«المهام» اختياريتان.'], ['اربط المراحل والمهام بمشروعها عن طريق «رمز المشروع» (أو اسمه إن لم يكن له رمز).'], ['اربط المهمة بمرحلتها بكتابة اسم المرحلة كما هو في ورقة «المراحل».'], ['مدير المشروع والمسؤول: اكتب البريد المسجل في النظام ليرتبط بحسابه، أو اكتب الاسم فيظهر نصاً حتى تربطه.'], ['التواريخ بصيغة 2027-01-31 أو 31/01/2027.'], ['الحالة للمشروع: نشط، متوقف، مكتمل، ملغى. وللمهمة: لم تبدأ، قيد التنفيذ، متعثرة، مكتملة.'], ['الأولوية: عالية، متوسطة، منخفضة. «معلم»: نعم أو لا.'], ['يُتجاهل أي مشروع رمزه موجود مسبقاً في النظام.'], ['احذف صفوف الأمثلة قبل الرفع.']]
};
async function impTemplate() {
  try {
    const X = await loadXlsx(), wb = X.utils.book_new(); wb.Workbook = {Views: [{RTL: true}]};
    Object.entries(IMP_TPL).forEach(([n, rows]) => { const ws = X.utils.aoa_to_sheet(rows); ws['!cols'] = rows[0].map((h, k) => ({wch: Math.min(70, Math.max(14, ...rows.map(r => String(r[k] ?? '').length + 2)))})); X.utils.book_append_sheet(wb, ws, n); });
    X.writeFile(wb, 'قالب استيراد المشاريع.xlsx');
  } catch (e) { toast('تعذّر تحميل مكتبة Excel. تحقق من الاتصال وحاول مجدداً', 'err'); }
}
const impNorm = s => String(s ?? '').replace(/[‏‎*:]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
function impDate(v) {
  if (v == null || v === '') return '';
  if (v instanceof Date && !isNaN(v)) return dstr(new Date(v.getFullYear(), v.getMonth(), v.getDate() + (v.getHours() >= 12 ? 1 : 0)));
  if (typeof v === 'number' && v > 20000 && v < 80000) { const d = new Date(Date.UTC(1899, 11, 30) + Math.round(v) * 86400000); return dstr(new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
  const s = String(v).trim().replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c));
  let m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/); if (m) return `${m[1]}-${pad(+m[2])}-${pad(+m[3])}`;
  m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})/); if (m) return `${m[3]}-${pad(+m[2])}-${pad(+m[1])}`;
  return null;
}
const impNum = v => { if (v == null || v === '') return 0; const n = Number(String(v).replace(/[٠-٩]/g, c => '٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[,%\s]|ر\.?س/g, '')); return isNaN(n) ? 0 : n; };
const impMap = (map, v, def) => { const s = impNorm(v); if (!s) return def; const e = Object.entries(map).find(([k, l]) => impNorm(l) === s || k === s); return e ? e[0] : def; };
function impPerson(v) {
  const s = String(v ?? '').trim(); if (!s) return {id: ''};
  const u = S.data.users.find(x => impNorm(x.email) === impNorm(s) || impNorm(x.name) === impNorm(s));
  return u ? {id: u.id, real: true} : {id: 'n:' + s, miss: s};
}
function impSheet(X, wb, names, fields) {
  const n = wb.SheetNames.find(x => names.some(y => impNorm(x).includes(impNorm(y))));
  if (!n) return null;
  const rows = X.utils.sheet_to_json(wb.Sheets[n], {header: 1, raw: true, defval: ''}).filter(r => r.some(c => String(c).trim() !== ''));
  if (!rows.length) return [];
  const hi = rows.findIndex(r => r.some(c => Object.values(fields).flat().some(a => impNorm(a) === impNorm(c))));
  if (hi < 0) return [];
  const H = rows[hi].map(impNorm), col = {};
  Object.entries(fields).forEach(([k, al]) => { const i = H.findIndex(h => al.some(a => impNorm(a) === h)); if (i >= 0) col[k] = i; });
  return rows.slice(hi + 1).map((r, i) => { const o = {_row: hi + i + 2}; Object.entries(col).forEach(([k, j]) => { o[k] = r[j]; }); return o; });
}
function impParse(X, wb) {
  const issues = [], warn = (sheet, row, t) => issues.push({sheet, row, t});
  let pr = impSheet(X, wb, ['المشاريع', 'projects'], IMPH.p);
  if (pr === null) pr = impSheet(X, {SheetNames: [wb.SheetNames[0]], Sheets: wb.Sheets}, [wb.SheetNames[0]], IMPH.p) || [];
  const phs = impSheet(X, wb, ['المراحل', 'phases'], IMPH.ph) || [], tks = impSheet(X, wb, ['المهام', 'tasks'], IMPH.t) || [];
  const codes = new Set(S.data.projects.map(p => impNorm(p.code)).filter(Boolean)), names = new Set(S.data.projects.map(p => impNorm(p.name)));
  const out = [], key = new Map();
  pr.forEach(r => {
    const name = String(r.name ?? '').trim(); if (!name) return;
    const code = String(r.code ?? '').trim();
    if ((code && codes.has(impNorm(code))) || (!code && names.has(impNorm(name)))) { warn('المشاريع', r._row, `«${name}» موجود مسبقاً في النظام، فسيُتجاهل`); return; }
    const s = impDate(r.startDate), e = impDate(r.endDate);
    if (!s || !e) { warn('المشاريع', r._row, `«${name}»: تاريخ البداية أو النهاية ${s === null || e === null ? 'بصيغة غير مفهومة' : 'ناقص'}، فسيُتجاهل`); return; }
    if (e < s) { warn('المشاريع', r._row, `«${name}»: تاريخ النهاية قبل البداية، فسيُتجاهل`); return; }
    const mg = impPerson(r.manager);
    if (r.manager && !mg.real) warn('المشاريع', r._row, `«${name}»: لم أجد «${r.manager}» بين المستخدمين، فستكون أنت مدير المشروع مبدئياً`);
    const tl = String(r.tools ?? '').trim(), map = TOOL_AR(), tools = tl ? tl.split(/[،,;\n]+/).map(x => map[impNorm(x)]).filter(Boolean) : null;
    if (tl && tools && tools.length < tl.split(/[،,;\n]+/).filter(x => x.trim()).length) warn('المشاريع', r._row, `«${name}»: بعض أسماء الأدوات غير معروفة فتجاهلتها`);
    const p = {name, code, managerId: mg.real ? mg.id : S.me.id, tools: tools && tools.length ? tools : null, extra: {}, sponsor: String(r.sponsor ?? '').trim(), startDate: s, endDate: e, budget: impNum(r.budget), spent: impNum(r.spent), status: impMap(PST, r.status, 'active'), priority: impMap(PRI, r.priority, 'medium'), phase: 'init', description: String(r.description ?? '').trim(), link: String(r.link ?? '').trim(), phases: [], tasks: [], memberIds: []};
    out.push(p); key.set(impNorm(code), p); key.set(impNorm(name), p);
  });
  const find = v => key.get(impNorm(v)) || (out.length === 1 && !String(v ?? '').trim() ? out[0] : null);
  phs.forEach(r => {
    const nm = String(r.name ?? '').trim(); if (!nm) return;
    const p = find(r.project); if (!p) { warn('المراحل', r._row, `المرحلة «${nm}»: لم أجد مشروعها «${r.project || '—'}» في ورقة المشاريع`); return; }
    const s = impDate(r.start), e = impDate(r.end);
    if (!s || !e) { warn('المراحل', r._row, `المرحلة «${nm}»: تاريخ ناقص أو غير مفهوم، فستُتجاهل`); return; }
    p.phases.push({id: uid(), name: nm, start: s, end: e < s ? s : e});
  });
  tks.forEach(r => {
    const title = String(r.title ?? '').trim(); if (!title) return;
    const p = find(r.project); if (!p) { warn('المهام', r._row, `المهمة «${title}»: لم أجد مشروعها «${r.project || '—'}»`); return; }
    const ph = String(r.phase ?? '').trim(), phx = ph ? p.phases.find(x => impNorm(x.name) === impNorm(ph)) : null;
    if (ph && !phx) warn('المهام', r._row, `المهمة «${title}»: المرحلة «${ph}» غير موجودة في ورقة المراحل، فستُضاف بدون مرحلة`);
    const s = impDate(r.startDate), d = impDate(r.dueDate);
    if (s === null || d === null) warn('المهام', r._row, `المهمة «${title}»: تاريخ بصيغة غير مفهومة، فسيُترك فارغاً`);
    const as = impPerson(r.assignee);
    if (as.miss) warn('المهام', r._row, `المهمة «${title}»: «${as.miss}» ليس مستخدماً في النظام، ${as.id ? 'فسيظهر اسمه نصاً' : 'فستبقى بلا مسؤول'}`);
    if (as.real && as.id !== p.managerId && !p.memberIds.includes(as.id)) p.memberIds.push(as.id);
    const st = impMap(TST, r.status, 'todo'), pg = st === 'done' ? 100 : clamp(impNum(r.progress) <= 1 && String(r.progress).includes('.') ? impNum(r.progress) * 100 : impNum(r.progress), 0, 100);
    p.tasks.push({title, phaseId: phx ? phx.id : '', org: String(r.org ?? '').trim(), links: parseLinks(String(r.links ?? '').replace(/[،;]\s*/g, '\n')), assigneeId: as.id, startDate: s || '', dueDate: d || s || '', status: st, progress: pg, weight: impNum(r.weight) || 1, milestone: /^(نعم|y|yes|1|true|✓|x)$/i.test(String(r.milestone ?? '').trim()), note: String(r.note ?? '').trim(), completedAt: st === 'done' ? (impDate(r.completedAt) || d || todayStr()) : null});
  });
  /* بقية عناصر المشروع: كل ورقة تُربط بمشروعها برمز المشروع */
  const person = (v, sheet, row, what) => { const x = impPerson(v); if (x.miss && x.id) warn(sheet, row, `${what}: «${x.miss}» ليس مستخدماً في النظام، فسيظهر اسمه نصاً`); return x.id; };
  IMPX.forEach(D => {
    const rows = impSheet(X, wb, D.sheets, D.f) || [];
    rows.forEach(r => {
      const main = String(r[D.key] ?? '').trim(); if (!main) return;
      const p = find(r.project); if (!p) { warn(D.label, r._row, `«${main}»: لم أجد مشروعه «${r.project || '—'}»`); return; }
      const d = D.build(r, {date: v => { const x = impDate(v); if (x === null) warn(D.label, r._row, `«${main}»: تاريخ غير مفهوم`); return x || ''; }, person: (v, what) => person(v, D.label, r._row, what || main), num: impNum, map: impMap, p});
      if (d) (p.extra[D.col] = p.extra[D.col] || []).push(d);
    });
  });
  return {projects: out, issues};
}
const itx = v => String(v ?? '').trim();
const IMPX = [
  {col: 'risks', label: 'المخاطر', sheets: ['المخاطر', 'risks'], key: 'title', f: {project: ['رمز المشروع', 'المشروع'], type: ['النوع'], title: ['الوصف', 'الخطر', 'الخطر / القضية'], probability: ['الاحتمال'], impact: ['الأثر'], status: ['الحالة'], owner: ['المسؤول'], mitigation: ['خطة المعالجة', 'المعالجة']},
    build: (r, h) => ({type: h.map(RTYPE, r.type, 'risk'), title: itx(r.title), probability: clamp(Math.round(h.num(r.probability)) || 3, 1, 5), impact: clamp(Math.round(h.num(r.impact)) || 3, 1, 5), status: h.map(RST, r.status, 'open'), ownerId: h.person(r.owner), mitigation: itx(r.mitigation)})},
  {col: 'actions', label: 'الإجراءات', sheets: ['الإجراءات', 'actions'], key: 'title', f: {project: ['رمز المشروع', 'المشروع'], title: ['الإجراء', 'الإجراء المطلوب'], owner: ['المسؤول'], org: ['الجهة الشريكة'], dueDate: ['الاستحقاق', 'تاريخ الاستحقاق'], source: ['المصدر'], status: ['الحالة'], note: ['ملاحظات']},
    build: (r, h) => { const st = h.map(AST, r.status, 'open'), due = h.date(r.dueDate); return {title: itx(r.title), ownerId: h.person(r.owner), org: itx(r.org), dueDate: due || addDays(todayStr(), 7), source: itx(r.source), status: st, note: itx(r.note), completedAt: st === 'done' ? (due || todayStr()) : null}; }},
  {col: 'indicators', label: 'المؤشرات', sheets: ['المؤشرات', 'indicators'], key: 'name', f: {project: ['رمز المشروع', 'المشروع'], code: ['الرمز'], name: ['المؤشر'], method: ['طريقة الرصد'], target: ['المستهدف', 'المستهدف الرقمي'], unit: ['الوحدة'], targetText: ['وصف المستهدف'], achieved: ['المحقق'], verification: ['وسيلة التحقق'], frequency: ['دورية المتابعة', 'الدورية']},
    build: (r, h) => ({code: itx(r.code), name: itx(r.name), method: itx(r.method), target: h.num(r.target), unit: /نسب|%|pct/i.test(itx(r.unit)) ? 'pct' : 'n', targetText: itx(r.targetText), auto: '', achieved: h.num(r.achieved), verification: itx(r.verification), frequency: itx(r.frequency)})},
  {col: 'wps', label: 'حزم العمل', sheets: ['حزم العمل', 'wps'], key: 'name', f: {project: ['رمز المشروع', 'المشروع'], code: ['الرمز'], name: ['حزمة العمل'], works: ['الأعمال الرئيسة', 'الأعمال الرئيسية'], output: ['المخرج الرئيس', 'المخرج'], owner: ['المسؤول'], support: ['الأدوار المساندة'], status: ['الحالة']},
    build: (r, h) => ({code: itx(r.code), name: itx(r.name), works: itx(r.works), output: itx(r.output), ownerId: h.person(r.owner), support: itx(r.support), status: h.map(WPST, r.status, 'todo')})},
  {col: 'deliverables', label: 'جدول التقارير', sheets: ['جدول التقارير', 'التقارير المطلوبة', 'deliverables'], key: 'title', f: {project: ['رمز المشروع', 'المشروع'], num: ['الرقم'], title: ['التقرير'], due: ['موعد التسليم'], period: ['الفترة المغطاة'], status: ['الحالة'], link: ['رابط الملف'], notes: ['ملاحظات']},
    build: (r, h) => { const due = h.date(r.due); return due ? {num: itx(r.num), title: itx(r.title), due, period: itx(r.period), status: h.map(DST, r.status, 'todo'), link: itx(r.link), notes: itx(r.notes)} : null; }},
  {col: 'logframe', label: 'الإطار المنطقي', sheets: ['الإطار المنطقي', 'logframe'], key: 'change', f: {project: ['رمز المشروع', 'المشروع'], kind: ['النوع'], order: ['الترتيب'], level: ['المستوى', 'المستوى أو رمز المخرج'], change: ['الوصف', 'وصف التغيير / المخرج'], indicator: ['مؤشر التحقق', 'مؤشر التحقق / الأنشطة الرئيسية'], target: ['المستهدف'], verification: ['وسيلة التحقق'], assumptions: ['الافتراضات']},
    build: (r, h) => ({kind: /مخرج|output/i.test(itx(r.kind)) ? 'output' : 'level', order: h.num(r.order), level: itx(r.level) || '—', change: itx(r.change), indicator: itx(r.indicator), target: itx(r.target), verification: itx(r.verification), assumptions: itx(r.assumptions)})},
  {col: 'meetings', label: 'الاجتماعات', sheets: ['الاجتماعات', 'meetings'], key: 'title', f: {project: ['رمز المشروع', 'المشروع'], title: ['العنوان', 'عنوان الاجتماع'], date: ['التاريخ'], type: ['النوع'], attendees: ['الحضور'], agenda: ['جدول الأعمال'], summary: ['الخلاصة'], decisions: ['القرارات']},
    build: (r, h) => ({title: itx(r.title), date: h.date(r.date) || todayStr(), type: h.map(MTYPE, r.type, 'team'), attendees: itx(r.attendees), agenda: itx(r.agenda), summary: itx(r.summary), decisions: itx(r.decisions)})}
];
const projCount = n => n === 1 ? 'المشروع' : n === 2 ? 'المشروعين' : n <= 10 ? n + ' مشاريع' : n + ' مشروعاً';
async function importProjects() {
  openModal(`<h3>استيراد مشاريع من Excel</h3>
  <ol class="imp-steps"><li>نزّل القالب وعبّئ ورقة «المشاريع»، ويمكنك إضافة «المراحل» و«المهام» لكل مشروع.</li><li>ارفع الملف، وراجع المعاينة قبل الإضافة.</li></ol>
  <div class="tools" style="margin:6px 0 14px"><button class="btn" id="imp-tpl" type="button">${icon('download')}تنزيل القالب</button></div>
  <label class="imp-drop" id="imp-drop">${icon('upload', 'big')}<b>اختر ملف Excel أو اسحبه هنا</b><small class="muted">‎.xlsx أو ‎.xls أو ‎.csv</small><input type="file" id="imp-f" accept=".xlsx,.xls,.csv"></label>
  <div id="imp-prev" aria-live="polite"></div>
  <div class="mact"><button class="btn pri" id="imp-go" disabled>إضافة المشاريع</button><button class="btn" data-close>إلغاء</button></div>`, null, true);
  let parsed = null;
  $('#imp-tpl').onclick = impTemplate;
  const drop = $('#imp-drop');
  ['dragover', 'dragenter'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, () => drop.classList.remove('over')));
  drop.addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files[0]) read(e.dataTransfer.files[0]); });
  $('#imp-f').onchange = e => { if (e.target.files[0]) read(e.target.files[0]); };
  async function read(f) {
    const pv = $('#imp-prev'); pv.innerHTML = '<p class="muted">جارٍ قراءة الملف…</p>'; $('#imp-go').disabled = true; parsed = null;
    try {
      const X = await loadXlsx(), wb = X.read(await f.arrayBuffer(), {type: 'array', cellDates: true});
      parsed = impParse(X, wb);
    } catch (e) { console.error(e); pv.innerHTML = `<p class="c-red">تعذّرت قراءة الملف. تأكد أنه ملف Excel سليم.</p>`; return; }
    const ps = parsed.projects, nT = ps.reduce((a, p) => a + p.tasks.length, 0), nP = ps.reduce((a, p) => a + p.phases.length, 0);
    const ex = IMPX.map(D => [D.label, ps.reduce((a, p) => a + ((p.extra || {})[D.col] || []).length, 0)]).filter(x => x[1]);
    pv.innerHTML = `<div class="imp-sum"><span><b>${ps.length}</b> مشروع</span><span><b>${nP}</b> مرحلة</span><span><b>${nT}</b> مهمة</span>${ex.map(([l, n]) => `<span><b>${n}</b> ${esc(l)}</span>`).join('')}</div>
    ${ps.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المشروع</th><th>المدير</th><th>الفترة</th><th>المراحل</th><th>المهام</th><th>الحالة</th></tr></thead><tbody>${ps.map(p => `<tr><td><b>${esc(p.name)}</b>${p.code ? `<br><small class="muted">${esc(p.code)}</small>` : ''}</td><td>${esc(userName(p.managerId))}</td><td class="n">${fmtD(p.startDate)} –<br>${fmtD(p.endDate)}</td><td class="n">${p.phases.length}</td><td class="n">${p.tasks.length}</td><td>${esc(PST[p.status])}</td></tr>`).join('')}</tbody></table></div>` : '<p class="c-red">لم أجد مشاريع جديدة صالحة للإضافة في الملف.</p>'}
    ${parsed.issues.length ? `<details class="imp-iss"${ps.length ? '' : ' open'}><summary>${icon('info', 'sm')}ملاحظات على الملف (${parsed.issues.length})</summary><ul>${parsed.issues.map(x => `<li><small class="muted">ورقة ${esc(x.sheet)} · صف ${x.row}</small> ${esc(x.t)}</li>`).join('')}</ul></details>` : ''}`;
    const go = $('#imp-go'); go.disabled = !ps.length; go.textContent = ps.length ? `إضافة ${projCount(ps.length)}` : 'إضافة المشاريع';
  }
  $('#imp-go').onclick = async () => {
    if (!parsed || !parsed.projects.length) return;
    const ps = parsed.projects; let first = null, done = 0;
    closeModal();
    const ok = await run(async () => {
      for (const p of ps) {
        const {tasks, extra, ...rec} = p;
        const id = await B().add('projects', {...rec, regOpen: false, createdAt: nowISO(), createdBy: S.me.id});
        first = first || id;
        const acc = projAccess(rec), stamp = {projectId: id, access: acc, createdAt: nowISO(), createdBy: S.me.id};
        for (const t of tasks) await B().add('tasks', {...t, ...stamp});
        for (const [col, list] of Object.entries(extra || {})) for (const x of list) await B().add(col, {...x, ...stamp});
        try { await publishPublic({...rec, id}); } catch (e) { console.warn('public', e); }
        done++;
      }
    }, `أُضيف ${projCount(ps.length)} ${ps.length === 1 ? 'بكل عناصره' : 'بكل عناصرها'}`);
    if (!ok && done) toast(`أُضيف ${done} من ${ps.length} قبل حدوث الخطأ`, 'err');
    if (ok && first) go(ps.length === 1 ? 'project-' + first : 'projects');
  };
}

/* ---------- التصدير والطباعة ---------- */
let xlsxP = null;
function loadXlsx() {
  if (window.XLSX) return Promise.resolve(window.XLSX);
  if (!xlsxP) xlsxP = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; sc.onload = () => res(window.XLSX); sc.onerror = () => { xlsxP = null; rej(new Error('xlsx')); }; document.head.appendChild(sc); });
  return xlsxP;
}
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
async function exportXlsx(name, headers, rows) {
  const fname = `${name} ${todayStr()}`.replace(/[\\/:*?"<>|]/g, '-');
  try {
    const X = await loadXlsx();
    const ws = X.utils.aoa_to_sheet([headers, ...rows]);
    ws['!cols'] = headers.map((h, k) => ({wch: Math.min(60, Math.max(10, ...[h, ...rows.map(r => r[k])].map(v => String(v ?? '').length + 2)))}));
    const wb = X.utils.book_new(); wb.Workbook = {Views: [{RTL: true}]};
    X.utils.book_append_sheet(wb, ws, name.slice(0, 31).replace(/[\\/?*[\]:]/g, ' '));
    X.writeFile(wb, fname + '.xlsx');
    toast('صُدّر ملف Excel');
  } catch (e) {
    try {
      const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
      download(new Blob(['﻿' + [headers, ...rows].map(r => r.map(q).join(',')).join('\r\n')], {type: 'text/csv;charset=utf-8'}), fname + '.csv');
      toast('صُدّر الملف بصيغة CSV ويفتح في Excel');
    } catch (e2) { toast('التصدير غير متاح في هذه المعاينة، ويعمل بعد نشر النظام', 'err'); }
  }
}
const yes = v => v ? 'نعم' : '';
const EXP = {
  tasks: pid => ['المهام', ['المشروع', 'المرحلة', 'المهمة', 'المسؤول', 'البداية', 'الاستحقاق', 'الحالة', 'الإنجاز %', 'معلم', 'ملاحظات'],
    vis('tasks').filter(t => !pid || t.projectId === pid).map(t => { const p = proj(t.projectId) || {}; return [p.name, ((p.phases || []).find(x => x.id === t.phaseId) || {}).name || '', t.title, userName(t.assigneeId), t.startDate || '', t.dueDate || '', TST[t.status], t.status === 'done' ? 100 : +t.progress || 0, yes(t.milestone), t.note || '']; })],
  orgs: pid => ['الجمعيات المستفيدة', ['الجمعية', 'المجال', 'أولوية', 'المحافظة', 'الممثل', 'الجوال', 'البريد', 'المرحلة', 'الحضور %', 'معرفي قبلي', 'معرفي بعدي', 'جاهزية قبلي', 'جاهزية بعدي', 'أتمت التأسيس', 'الجلسة', 'الوحدة', 'قدمت عرضاً', 'ترسية', 'المنافسة', 'ملاحظات'],
    orgsOf(pid).map(o => { const a = orgAtt(o); return [o.name, o.field || '', yes(PRIORITY_FIELDS.includes(o.field)), o.city || '', o.contactName || '', o.phone || '', o.email || '', OST[o.stage], a ? Math.round(a.pct) : '', o.knowPre || '', o.knowPost || '', o.readyPre || '', o.readyPost || '', yes(o.foundationDone || rank(o) >= 3), yes(o.sessionDone), yes(o.unitDone), yes(o.offerSubmitted), yes(o.awarded), o.opportunity || '', o.notes || '']; })],
  actions: pid => ['الإجراءات', ['الإجراء', 'المشروع', 'المسؤول', 'الاستحقاق', 'الحالة', 'المصدر', 'ملاحظات'], vis('actions').filter(a => !pid || a.projectId === pid).map(a => [a.title, (proj(a.projectId) || {}).name, userName(a.ownerId), a.dueDate || '', AST[a.status], a.source || '', a.note || ''])],
  risks: pid => ['المخاطر والقضايا', ['النوع', 'العنوان', 'المشروع', 'الاحتمال', 'الأثر', 'الدرجة', 'المسؤول', 'خطة المعالجة', 'الحالة'], vis('risks').filter(r => !pid || r.projectId === pid).map(r => [RTYPE[r.type], r.title, (proj(r.projectId) || {}).name, r.probability, r.impact, score(r), userName(r.ownerId), r.mitigation || '', RST[r.status]])],
  indicators: pid => ['المؤشرات', ['الرمز', 'المؤشر', 'طريقة الرصد', 'المستهدف', 'وصف المستهدف', 'المحقق', 'نسبة الإنجاز %', 'وسيلة التحقق', 'الدورية'], indsOf(pid).sort((a, b) => (+a.code || 0) - (+b.code || 0)).map(i => [i.code, i.name, i.method || '', +i.target || '', i.targetText || '', indVal(i), indPct(i) == null ? '' : Math.round(indPct(i)), i.verification || '', i.frequency || ''])],
  events: pid => ['الورش والاستضافات', ['الفعالية', 'النوع', 'التاريخ', 'المقدم', 'الحالة', 'المدعوون', 'الحاضرون', 'الحضور %'], eventsOf(pid).sort((a, b) => String(a.date).localeCompare(String(b.date))).map(e => [e.title, EVT[e.type], e.date, e.presenter || '', EVST[e.status], +e.invited || 0, +e.attended || 0, +e.invited ? Math.round(+e.attended / +e.invited * 100) : ''])],
  logs: pid => ['سجل التغييرات', ['الوقت', 'المستخدم', 'العملية', 'النوع', 'العنصر', 'التغييرات'], S.data.logs.filter(l => !pid || l.projectId === pid).map(l => [l.at ? new Date(l.at).toLocaleString('en-GB') : '', l.byName || userName(l.by), LOGK[l.kind], COLL[l.col] || l.col, l.title || '', (l.changes || []).map(c => `${KEYL[c.k] || c.k}: ${c.from} ← ${c.to}`).join(' | ')])]
};
const LOGK = {create: 'إضافة', update: 'تعديل', delete: 'حذف'};
function runExport(k, pid) { const [name, h, rows] = EXP[k](pid); const p = proj(pid); exportXlsx(p ? `${name} - ${p.code || p.name}` : name, h, rows); }


/* ---------- الحضور والانتقال بين المراحل ---------- */
function orgAtt(o) {
  const ev = S.data.events.filter(e => e.projectId === o.projectId && e.status === 'done' && (e.roster || []).includes(o.id));
  if (!ev.length) return null;
  const a = ev.filter(e => (e.attendees || []).includes(o.id)).length;
  return {n: ev.length, a, pct: a / ev.length * 100};
}
const ATT_MIN = () => CFG.attendanceMin || 80;
/* سجل حضور الجمعية: يُحفظ في ملف الجمعية لأن الجمعية لا تقرأ الفعاليات مباشرة */
const attLogOf = (o, evs) => evs.filter(e => e.projectId === o.projectId && e.status === 'done' && (e.roster || []).includes(o.id))
  .sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')))
  .map(e => ({id: e.id, t: e.title || '', d: e.date || '', ty: e.type || '', p: (e.attendees || []).includes(o.id) ? 1 : 0}));
const attSync = {};
function syncAttLog() {
  if (S.mode !== 'firebase' || !isStaff() || !S.loaded.has('events') || !S.loaded.has('orgs') || !fresh('events', 'orgs')) return;
  S.data.orgs.forEach(o => {
    const p = proj(o.projectId); if (!p || !canManage(p)) return;
    const log = attLogOf(o, S.data.events), h = JSON.stringify(log), a = log.filter(x => x.p).length;
    if (attSync[o.id] === h) return; attSync[o.id] = h;
    if (JSON.stringify(o.attLog || []) === h && +o.attN === log.length && +o.attA === a) return;
    B().update('orgs', o.id, {attN: log.length, attA: a, attLog: log}).catch(e => console.warn('attlog', e));
  });
}
function apAttModal() {
  const o = vis('orgs')[0]; if (!o) return;
  const log = S.mode === 'demo' ? attLogOf(o, S.data.events) : (o.attLog || []), n = log.length, a = log.filter(x => x.p).length, m = ATT_MIN();
  const pctv = n ? a / n * 100 : 0, ok = !n || pctv >= m, need = n && !ok ? Math.ceil((m * n - 100 * a) / (100 - m) - 1e-9) : 0;
  const t0 = todayStr(), r = rank(o), up = scheduleOf(o.projectId).filter(e => e.status === 'planned' && e.date >= t0 && rank({stage: e.minStage || 'accepted'}) <= Math.max(r, 1)).slice(0, 4);
  const row = x => `<li class="att-r ${x.p ? 'ok' : 'no'}"><span class="att-st">${icon(x.p ? 'check' : 'x', 'sm')}</span><div><b>${esc(x.t)}</b><small>${[EVT[x.ty] || '', x.d ? fmtD(x.d) : ''].filter(Boolean).join(' · ')}</small></div><em>${x.p ? 'حضرتم' : 'تغيبتم'}</em></li>`;
  openModal(`<h3>${icon('users', 'sm')}سجل حضور ${esc(o.name)}</h3>
  ${n ? `<div class="att-sum ${ok ? 'ok' : 'low'}"><div class="att-big"><b>${Math.round(pctv)}%</b><small>نسبة الحضور</small></div><div class="att-bar"><div class="bar"><i style="width:${pctv}%"></i><s style="inset-inline-start:${m}%" title="الحد المطلوب ${m}%"></s></div><p>حضرتم <b>${a}</b> من <b>${n}</b> ${n === 1 ? 'فعالية' : n === 2 ? 'فعاليتين' : n <= 10 ? 'فعاليات' : 'فعالية'}${n - a ? ` · تغيبتم عن <b>${n - a}</b>` : ''} · المطلوب ${m}% على الأقل</p><span class="att-msg">${ok ? icon('check', 'sm') + 'نسبة حضوركم تحقق المطلوب' : icon('info', 'sm') + `دون الحد المطلوب: تحتاجون حضور ${need === 1 ? 'الفعالية القادمة' : need === 2 ? 'الفعاليتين القادمتين' : need + ' فعاليات قادمة'} دون غياب لبلوغه`}</span></div></div>
  <h4 class="att-h">الفعاليات السابقة</h4><ul class="att-list">${log.slice().reverse().map(row).join('')}</ul>` : `<div class="empty">لم يُسجَّل حضور أي فعالية لجمعيتكم بعد. يظهر السجل هنا بعد أن يرصد فريق البرنامج حضور أول ورشة.</div>`}
  ${up.length ? `<h4 class="att-h">القادمة</h4><ul class="att-list">${up.map(e => `<li class="att-r up"><span class="att-st">${icon('cal', 'sm')}</span><div><b>${esc(e.title)}</b><small>${[EVT[e.type] || '', fmtD(e.date), e.time || ''].filter(Boolean).join(' · ')}</small></div><button class="btn sm" type="button" data-act="ap-ics" data-id="${esc(e.id)}">${icon('cal', 'sm')}أضف للتقويم</button></li>`).join('')}</ul>` : ''}
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`);
}
function attendance(e) {
  const p = proj(e.projectId); if (!p) return;
  const min = ORDER.indexOf(e.minStage || 'accepted');
  const roster = new Set(e.roster || []);
  const list = orgsOf(p.id).filter(o => roster.has(o.id) || (rank(o) >= min && o.stage !== 'excluded')).sort(byName);
  if (!list.length) { toast(`لا توجد جمعيات في مرحلة «${OST[e.minStage || 'accepted']}» أو بعدها لتسجيل حضورها`, 'err'); return; }
  const att = new Set(e.attendees || []);
  openModal(`<form id="attf"><h3>سجل الحضور: ${esc(e.title)}</h3><p class="muted" style="margin-top:-6px">${fmtD(e.date)} · الجمعيات المدعوة: من مرحلة «${esc(OST[e.minStage || 'accepted'])}» فأعلى. حدّد الجمعيات التي حضرت.</p>
  <div class="tools" style="margin-bottom:10px"><button type="button" class="btn sm" data-act="att-all">تحديد الكل</button><button type="button" class="btn sm" data-act="att-none">إلغاء التحديد</button><span class="muted" id="att-c"></span></div>
  <div class="attlist">${list.map(o => `<label><input type="checkbox" value="${esc(o.id)}"${att.has(o.id) ? ' checked' : ''}> <span><b>${esc(o.name)}</b><small>${esc(o.field || '')} · ${esc(OST[o.stage])}</small></span></label>`).join('')}</div>
  <div class="mact"><button class="btn pri" type="submit">حفظ الحضور واعتماد التنفيذ</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, null, true);
  const cnt = () => { const n = $$('#attf .attlist input:checked').length; $('#att-c').textContent = `حضر ${n} من ${list.length} (${pct(n / list.length * 100)})`; };
  cnt(); $('#attf').addEventListener('change', cnt);
  $('#attf').onsubmit = ev => {
    ev.preventDefault();
    const attendees = $$('#attf .attlist input:checked').map(i => i.value);
    closeModal();
    run(async () => {
      await B().update('events', e.id, {roster: list.map(o => o.id), attendees, invited: list.length, attended: attendees.length, status: 'done', updatedAt: nowISO(), updatedBy: S.me.id});
      const evs = S.data.events.filter(x => x.projectId === p.id && x.status === 'done' && x.id !== e.id).concat([{...e, status: 'done', roster: list.map(o => o.id), attendees}]);
      for (const o of list) { const log = attLogOf(o, evs), a = log.filter(x => x.p).length; attSync[o.id] = JSON.stringify(log); if (o.attN !== log.length || o.attA !== a || JSON.stringify(o.attLog || []) !== attSync[o.id]) await B().update('orgs', o.id, {attN: log.length, attA: a, attLog: log}); }
    }, 'حُفظ سجل الحضور');
  };
}
function promote(pid) {
  const p = proj(pid); if (!p) return;
  const stages = ORDER.slice(0, -1).filter(st => orgsOf(pid).some(o => o.stage === st));
  if (!stages.length) { toast('لا توجد جمعيات يمكن نقلها', 'err'); return; }
  const from = S.ui.promFrom && stages.includes(S.ui.promFrom) ? S.ui.promFrom : stages[stages.length - 1];
  const to = ORDER[ORDER.indexOf(from) + 1], list = orgsOf(pid).filter(o => o.stage === from).sort(byName);
  openModal(`<form id="prf"><h3>اعتماد انتقال الجمعيات</h3>
  <div class="fgrid"><label>من مرحلة<select id="pr-from">${stages.map(st => `<option value="${st}"${st === from ? ' selected' : ''}>${OST[st]} (${orgsOf(pid).filter(o => o.stage === st).length})</option>`).join('')}</select></label><label>إلى مرحلة<input value="${esc(OST[to])}" disabled></label></div>
  <p class="muted">حُددت مسبقاً الجمعيات التي بلغ حضورها ${ATT_MIN()}% فأكثر، وفق قاعدة «الانتقال بالحضور وحده». راجع التحديد قبل الاعتماد.</p>
  <div class="attlist">${list.map(o => { const a = orgAtt(o), ok = a && a.pct >= ATT_MIN(); return `<label><input type="checkbox" value="${esc(o.id)}"${ok ? ' checked' : ''}> <span><b>${esc(o.name)}</b><small>${a ? `الحضور ${pct(a.pct)} (${a.a} من ${a.n})` : 'لا يوجد سجل حضور'}</small></span>${a ? `<em class="${ok ? 'c-green' : 'c-red'}">${ok ? 'مؤهلة' : 'دون الحد'}</em>` : ''}</label>`; }).join('')}</div>
  <div class="mact"><button class="btn pri" type="submit">نقل المحددة إلى «${esc(OST[to])}»</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, null, true);
  $('#pr-from').onchange = ev => { S.ui.promFrom = ev.target.value; closeModal(); promote(pid); };
  $('#prf').onsubmit = async ev => {
    ev.preventDefault();
    const ids = $$('#prf .attlist input:checked').map(i => i.value);
    if (!ids.length) { toast('لم تحدد أي جمعية', 'err'); return; }
    closeModal();
    await run(async () => { for (const id of ids) await B().update('orgs', id, {stage: to, ...(from === 'foundation' ? {foundationDone: true} : {}), updatedAt: nowISO(), updatedBy: S.me.id}); }, `نُقلت ${ids.length} جمعية إلى «${OST[to]}»`);
  };
}

/* ---------- إدخال درجات القياس ---------- */
function scoresGrid(pid) {
  const list = orgsOf(pid).filter(o => rank(o) >= 1).sort(byName);
  if (!list.length) { toast('أدخل الدرجات بعد قبول الجمعيات', 'err'); return; }
  const K = [['knowPre', 'معرفي قبلي'], ['knowPost', 'معرفي بعدي'], ['readyPre', 'جاهزية قبلي'], ['readyPost', 'جاهزية بعدي']];
  openModal(`<form id="scf"><h3>إدخال درجات القياس</h3><p class="muted" style="margin-top:-6px">اكتب الدرجات مباشرة، وانتقل بين الخانات بزر Tab. تُحفظ الخانات التي تغيرت فقط.</p>
  <div class="scroll" style="max-height:60vh"><table class="scores"><thead><tr><th>الجمعية</th>${K.map(k => `<th>${k[1]}</th>`).join('')}</tr></thead><tbody>
  ${list.map(o => `<tr><td><b>${esc(o.name)}</b><br><small class="muted">${esc(OST[o.stage])}</small></td>${K.map(([k]) => `<td><input type="number" inputmode="decimal" step="any" min="0" data-o="${esc(o.id)}" data-k="${k}" value="${o[k] === '' || o[k] == null || (+o[k] === 0 && !String(o[k]).length) ? '' : esc(o[k])}" aria-label="${esc(o.name)}"></td>`).join('')}</tr>`).join('')}
  </tbody></table></div><div class="mact"><button class="btn pri" type="submit">حفظ الدرجات</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, null, true);
  $('#scf').onsubmit = async ev => {
    ev.preventDefault();
    const ch = {};
    $$('#scf input[data-o]').forEach(inp => { const o = list.find(x => x.id === inp.dataset.o), v = inp.value === '' ? '' : Number(inp.value); if (String(o[inp.dataset.k] ?? '') !== String(v)) (ch[o.id] = ch[o.id] || {})[inp.dataset.k] = v; });
    const ids = Object.keys(ch);
    closeModal();
    if (!ids.length) { toast('لا توجد تغييرات'); return; }
    await run(async () => { for (const id of ids) await B().update('orgs', id, {...ch[id], updatedAt: nowISO(), updatedBy: S.me.id}); }, `حُفظت درجات ${ids.length} جمعية`);
  };
}
function scoresPanel(pid) {
  const os = orgsOf(pid), g = (a, b) => { const m = os.filter(o => +o[b] > 0 && o[a] !== '' && o[a] != null); return {n: m.length, pre: avg(m.map(o => +o[a])), post: avg(m.map(o => +o[b]))}; };
  const kn = g('knowPre', 'knowPost'), rd = g('readyPre', 'readyPost');
  const card = (t, ic, x) => { const mx = Math.max(100, x.pre || 0, x.post || 0), d = x.post - x.pre;
    return x.n ? `<div class="sc-card"><div class="sc-h"><span class="sc-ic">${icon(ic)}</span><div><b>${t}</b><small class="muted">متوسط ${x.n} ${x.n === 1 ? 'جمعية' : x.n === 2 ? 'جمعيتين' : 'جمعيات'}</small></div><span class="sc-d ${d >= 0 ? 'up' : 'down'}">${icon('arrowup', 'sm')}${signed(d)}<small>نقطة</small></span></div>
    <div class="sc-row"><span>القبلي</span><div class="sc-bar"><i class="pre" style="transform:scaleX(${(x.pre / mx).toFixed(3)})"></i></div><b>${num(x.pre)}</b></div>
    <div class="sc-row"><span>البعدي</span><div class="sc-bar"><i class="post" style="transform:scaleX(${(x.post / mx).toFixed(3)})"></i></div><b>${num(x.post)}</b></div></div>`
    : `<div class="sc-card off"><div class="sc-h"><span class="sc-ic">${icon(ic)}</span><div><b>${t}</b><small class="muted">لم تُرصد درجات بعد</small></div></div></div>`; };
  if (!kn.n && !rd.n) return `<section class="panel og-sc"><h2>${icon('chart', 'sm')}نتائج القياس القبلي والبعدي</h2><p class="muted" style="margin:0;font-size:13px">تظهر هنا بعد إدخال درجات القياس للجمعيات.</p></section>`;
  return `<section class="panel og-sc"><h2>${icon('chart', 'sm')}نتائج القياس القبلي والبعدي</h2><div class="sc-grid">${card('القياس المعرفي', 'book', kn)}${card('مقياس الجاهزية', 'gauge', rd)}</div></section>`;
}

/* ---------- الملف الشامل للجمعية ---------- */
function orgView(id) {
  const o = S.data.orgs.find(x => x.id === id), p = o && visibleProjects().find(x => x.id === o.projectId);
  if (!o || !p) return `<div class="panel">${empty('الجمعية غير موجودة أو ليست لديك صلاحية عليها')}</div>`;
  const a = orgAtt(o), r = rank(o), work = canWork(p);
  const evs = S.data.events.filter(e => e.projectId === p.id && e.status === 'done' && (e.roster || []).includes(o.id)).sort((x, y) => String(x.date).localeCompare(String(y.date)));
  const pair = (t, pre, post) => { const has = +post > 0 || +pre > 0; const mx = Math.max(100, +pre || 0, +post || 0); return `<div class="pp"><b>${t}</b>${has ? `<div class="pp-row"><span>القبلي</span><div class="bar"><i style="width:${(+pre || 0) / mx * 100}%;background:var(--gray)"></i></div><span>${pre === '' || pre == null ? '—' : num(pre)}</span></div><div class="pp-row"><span>البعدي</span><div class="bar"><i style="width:${(+post || 0) / mx * 100}%"></i></div><span>${+post > 0 ? num(post) : '—'}</span></div>${+post > 0 && pre !== '' && pre != null ? `<small class="muted">التحسن ${signed(+post - +pre)} نقطة</small>` : ''}` : '<small class="muted">لم تُدخل درجات بعد</small>'}</div>`; };
  const flags = [['foundationDone', 'أتمت ورش التأسيس', o.foundationDone || r >= 3], ['sessionDone', 'نُفذت الجلسة الاستشارية'], ['unitDone', 'وحدة الإسناد مستوفية'], ['offerSubmitted', 'قدّمت عرضاً عبر اعتماد'], ['awarded', 'حصلت على ترسية']];
  return `<div class="head"><div><p>${isCons() ? `<a href="#cons">الجمعيات المستفيدة</a> · ${esc(p.name)}` : `<a href="#project-${esc(p.id)}" data-act="ptab-orgs">${esc(p.name)}</a> / الجمعيات المستفيدة`}</p><h1>${esc(o.name)}</h1><p style="display:flex;gap:8px;flex-wrap:wrap">${statusTag(OST, o.stage)} ${o.field ? `<span class="tag${PRIORITY_FIELDS.includes(o.field) ? ' gold' : ''}">${esc(o.field)}</span>` : ''} ${o.city ? `<span class="tag">${esc(o.city)}</span>` : ''}</p></div>
  <div class="tools">${o.docsLink ? `<a class="btn" href="${esc(o.docsLink)}" target="_blank" rel="noopener">ملف المستندات</a>` : ''}${canManage(p) ? (orgAccount(o) ? '<span class="tag ok">حساب مفعّل</span>' : `<button class="btn" data-act="invite-org" data-id="${esc(o.id)}">${o.invitedAt ? 'إعادة إرسال الدعوة' : 'إنشاء حساب للجمعية'}</button>`) + `<button class="btn" data-act="add-req" data-id="${esc(p.id)}" data-org="${esc(o.name)}">طلب تسليم</button>` : ''}<button class="btn" data-act="print-org" data-id="${esc(o.id)}">طباعة / PDF</button>${work ? `<button class="btn pri" data-act="edit-org" data-id="${esc(o.id)}">تحديث البيانات</button>` : ''}</div></div>
  <section class="panel"><div class="stepper">${ORDER.map((st, k) => `<div class="${o.stage === 'excluded' ? '' : k < r ? 'done' : k === r ? 'cur' : ''}"><i>${k + 1}</i><span>${OST[st]}</span></div>`).join('')}</div>${o.stage === 'excluded' ? '<p class="c-red" style="margin:10px 0 0">الجمعية مستبعدة أو منسحبة</p>' : ''}</section>
  <div class="grid g2" style="margin-top:16px">
  <section class="panel"><h2>${icon('users', 'sm')}الحضور</h2>${a ? `<div style="display:flex;gap:16px;align-items:center">${ring(a.pct, 84)}<div><b style="font-size:22px">${a.a} من ${a.n}</b><br><span class="muted">فعالية منفذة دُعيت إليها</span><br>${a.pct >= ATT_MIN() ? '<span class="tag ok">تستوفي شرط الانتقال</span>' : `<span class="tag" style="color:var(--red)">أقل من ${ATT_MIN()}%</span>`}</div></div>` : empty('لا يوجد سجل حضور بعد')}
  ${evs.length ? `<ul class="list" style="margin-top:12px">${evs.map(e => { const on = (e.attendees || []).includes(o.id); return `<li><span class="dot b-${on ? 'green' : 'red'}"></span><div><b>${esc(e.title)}</b><small>${fmtD(e.date)} · ${on ? 'حضرت' : 'غابت'}</small></div></li>`; }).join('')}</ul>` : ''}</section>
  <section class="panel"><h2>${icon('chart', 'sm')}نتائج القياس</h2>${pair('القياس المعرفي', o.knowPre, o.knowPost)}${pair('مقياس الجاهزية', o.readyPre, o.readyPost)}</section>
  <section class="panel"><h2>${icon('medal', 'sm')}الإنجازات</h2><ul class="checks2">${flags.map(([k, l, v]) => `<li class="${(v ?? o[k]) ? 'on' : ''}">${(v ?? o[k]) ? '✓' : '○'} ${l}</li>`).join('')}</ul>${o.opportunity ? `<p><b>المنافسة:</b> ${esc(o.opportunity)}</p>` : ''}</section>
  ${orgDeliveries(o, p)}
  ${orgChatPanel(o, p)}
  <section class="panel"><h2>${icon('user', 'sm')}بيانات التواصل</h2><dl class="info"><div><dt>الممثل</dt><dd>${esc(o.contactName || '—')}</dd></div><div><dt>الجوال</dt><dd dir="ltr" style="text-align:start">${esc(o.phone || '—')}</dd></div><div><dt>البريد</dt><dd dir="ltr" style="text-align:start">${esc(o.email || '—')}</dd></div><div><dt>رقم الترخيص</dt><dd>${esc(o.regNo || '—')}</dd></div></dl>${o.notes ? `<p style="white-space:pre-wrap">${esc(o.notes)}</p>` : ''}</section></div>`;
}

/* ---------- نموذج التسجيل العام ---------- */
const regLink = pid => location.href.split('#')[0] + '#register-' + pid;
function registerView(pid) {
  const info = pubInfo(pid);
  const pt = info && info.theme;
  const rlogo = hasLogo(pt) ? darkSrc(pt) : '';
  const art = `<div class="art">${hasLogo(pt) ? (logoMode(pt) === 'card' ? `<div class="logocard th big"><img src="${esc(pt.logo)}" alt="${esc(pt.name)}"></div>` : rlogo ? `<img class="logo-plain big" src="${esc(rlogo)}" alt="${esc(pt.name)}">` : '') : LOGO_L ? `<img class="logo-plain big" src="${esc(LOGO_L)}" alt="${esc(CFG.orgName || '')}">` : ''}<h1>${esc(info && info.title || 'التسجيل')}</h1><p>نموذج تسجيل الجمعيات. تُراجع الطلبات وفق شروط الأهلية ومعايير القبول، ويُبلَّغ الممثل بالنتيجة.</p></div>`;
  let body;
  if (!info) body = info === false ? '<h2>التسجيل غير متاح</h2><p class="muted">الرابط غير صحيح أو أُغلق التسجيل.</p>' : '<p class="muted">جارٍ التحميل…</p>';
  else if (!info.open) body = '<h2>أُغلق التسجيل</h2><p class="muted">شكراً لاهتمامكم، انتهت فترة التسجيل.</p>';
  else if (S.ui.regDone) body = `<h2>تم استلام طلبكم</h2><p class="muted">شكراً لتسجيل «${esc(S.ui.regDone)}». سيتواصل معكم فريق المشروع بعد مراجعة الطلب.</p><button class="linkbtn" data-act="reg-again">تسجيل جمعية أخرى</button>`;
  else body = `<form class="lbox" data-form="register" data-pid="${esc(pid)}" novalidate><h2>${icon('building', 'sm')}بيانات الجمعية</h2>
    <label class="muted">اسم الجمعية *<input id="r-name" required maxlength="190"></label>
    <label class="muted">مجال عمل الجمعية *<select id="r-field" required><option value="">اختر</option>${FIELDS.map(f => `<option>${esc(f)}</option>`).join('')}</select></label>
    <label class="muted">المحافظة / المدينة *<input id="r-city" required maxlength="80"></label>
    <label class="muted">رقم الترخيص<input id="r-regNo" maxlength="40" inputmode="numeric"></label>
    <label class="muted">اسم ممثل الجمعية *<input id="r-contactName" required maxlength="120" autocomplete="name"></label>
    <label class="muted">الجوال *<input id="r-phone" required dir="ltr" inputmode="tel" placeholder="05xxxxxxxx" maxlength="15" autocomplete="tel"></label>
    <label class="muted">البريد الإلكتروني *<input id="r-email" type="email" required dir="ltr" maxlength="120" autocomplete="email"></label>
    <label class="muted">ملاحظات<textarea id="r-notes" maxlength="1000"></textarea></label>
    <label class="ck"><input type="checkbox" id="r-ok"> أقر بصحة البيانات وموافقة الجمعية على المشاركة</label>
    <p class="err" id="r-err"></p><button class="btn pri" type="submit">إرسال الطلب</button><p class="muted reg-saved" id="r-saved" aria-live="polite"></p></form>`;
  return `<div class="login">${art}<div class="form"><div class="lbox">${body}</div></div></div>`;
}
/* مسودة نموذج التسجيل: تُحفظ على جهاز المستخدم أثناء الكتابة وتُستعاد عند العودة للصفحة */
const REG_F = ['name', 'field', 'city', 'regNo', 'contactName', 'phone', 'email', 'notes', 'ok'];
const regKey = pid => 'pmo-reg-draft-' + pid;
function regSave(f) {
  const d = {}; let any = false;
  REG_F.forEach(k => { const el = $('#r-' + k); if (!el) return; d[k] = el.type === 'checkbox' ? el.checked : el.value; if (d[k] && k !== 'ok') any = true; });
  try { if (any) localStorage.setItem(regKey(f.dataset.pid), JSON.stringify({...d, at: Date.now()})); else localStorage.removeItem(regKey(f.dataset.pid)); } catch (e) {}
  const n = $('#r-saved'); if (n) n.textContent = any ? 'حُفظت المسودة تلقائياً على هذا الجهاز' : '';
}
function regRestore(pid) {
  const f = $('form[data-form="register"]'); if (!f) return;
  let d = null; try { d = JSON.parse(localStorage.getItem(regKey(pid)) || 'null'); } catch (e) {}
  if (!d) return;
  if (Date.now() - (d.at || 0) > 30 * 864e5) { try { localStorage.removeItem(regKey(pid)); } catch (e) {} return; }
  REG_F.forEach(k => { const el = $('#r-' + k); if (el && d[k] !== undefined) { if (el.type === 'checkbox') el.checked = !!d[k]; else el.value = d[k]; } });
  const n = $('#r-saved'); if (n) n.innerHTML = 'استُعيدت بياناتك المحفوظة · <button type="button" class="linkbtn" data-act="reg-clear">مسح النموذج</button>';
}
async function submitRegistration(f) {
  const v = k => ($('#r-' + k).value || '').trim(), err = $('#r-err');
  const d = {name: v('name'), field: v('field'), city: v('city'), regNo: v('regNo'), contactName: v('contactName'), phone: v('phone').replace(/\s/g, ''), email: v('email'), notes: v('notes')};
  if (!d.name || !d.field || !d.city || !d.contactName || !d.phone || !d.email) { err.textContent = 'أكمل الحقول المطلوبة (*)'; return; }
  if (!/^(\+?966|0)?5\d{8}$/.test(d.phone)) { err.textContent = 'رقم الجوال غير صحيح، مثال: 05xxxxxxxx'; return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) { err.textContent = 'البريد الإلكتروني غير صحيح'; return; }
  if (!$('#r-ok').checked) { err.textContent = 'يلزم الإقرار بصحة البيانات'; return; }
  const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'جارٍ الإرسال…';
  try { await B().register({...d, projectId: f.dataset.pid, status: 'new', createdAt: nowISO()}); S.ui.regDone = d.name; try { localStorage.removeItem(regKey(f.dataset.pid)); } catch (e) {} render(); }
  catch (e) { err.textContent = errMsg(e); btn.disabled = false; btn.textContent = 'إرسال الطلب'; }
}
function regPanel(p) {
  if (!isStaff() && !canManage(p)) return '';
  const regs = S.data.registrations.filter(x => x.projectId === p.id).sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return `<section class="panel" style="margin-top:16px"><h2>${icon('inbox', 'sm')}طلبات التسجيل الواردة (${regs.length}) <span class="tools"><button class="btn sm" data-act="reg-link" data-id="${esc(p.id)}">رابط التسجيل</button>${canManage(p) ? `<button class="btn sm" data-act="reg-toggle" data-id="${esc(p.id)}">${p.regOpen ? 'إغلاق التسجيل' : 'فتح التسجيل'}</button>` : ''}</span></h2>
  <p class="muted" style="margin-top:0;font-size:13px">التسجيل العام ${p.regOpen ? '<b class="c-green">مفتوح</b>' : '<b class="c-red">مغلق</b>'}. ترسل رابط النموذج لجمعية أفق لتنشره، وتصل الطلبات هنا لتقبلها في سجل الجمعيات أو ترفضها.</p>
  ${regs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>الجمعية</th><th>المجال</th><th>المحافظة</th><th>الممثل والتواصل</th><th>وصل في</th><th></th></tr></thead><tbody>
  ${regs.map(x => `<tr><td><b>${esc(x.name)}</b>${x.regNo ? `<br><small class="muted">ترخيص ${esc(x.regNo)}</small>` : ''}${orgsOf(p.id).some(o => o.name.trim() === String(x.name).trim()) ? '<br><span class="tag" style="color:var(--red)">مسجلة مسبقاً</span>' : ''}</td><td>${esc(x.field)}</td><td>${esc(x.city)}</td><td>${esc(x.contactName)}<br><small dir="ltr">${esc(x.phone)}</small><br><small dir="ltr">${esc(x.email)}</small></td><td class="n">${fmtD(localDate(x.createdAt))}</td><td class="acts">${canWork(p) ? `<button class="btn sm pri" data-act="reg-accept" data-id="${esc(x.id)}">قبول في السجل</button> <button class="btn sm del" data-act="reg-reject" data-id="${esc(x.id)}">رفض</button>` : ''}</td></tr>`).join('')}
  </tbody></table></div>` : empty('لا توجد طلبات جديدة')}</section>`;
}

async function regAccept(id) {
  const x = S.data.registrations.find(r => r.id === id), p = x && proj(x.projectId); if (!p) return;
  const {id: _, status, createdAt, projectId, ...d} = x;
  let orgId = (orgsOf(p.id).find(o => o.name.trim() === String(x.name).trim()) || {}).id;
  const ok = await run(async () => {
    if (!orgId) orgId = await B().add('orgs', {...d, stage: 'registered', source: 'نموذج التسجيل', registeredAt: createdAt, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id});
    await B().remove('registrations', id);
  }, `أُضيفت «${x.name}» إلى سجل الجمعيات`);
  if (ok && orgId && x.email) await inviteOrg(orgId, true);
  return ok;
}
async function inviteOrg(orgId, auto) {
  let o = findIn('orgs', orgId);
  if (!o) { await new Promise(r => setTimeout(r, 800)); o = findIn('orgs', orgId); }
  const p = o && proj(o.projectId); if (!p) return;
  const email = String(o.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('أضف بريداً صحيحاً للجمعية أولاً من «تحديث»', 'err'); return; }
  if (!auto && !await confirmBox(`إنشاء حساب دخول لـ«${o.name}» وإرسال رابط تعيين كلمة المرور إلى ${email}؟`, 'إنشاء الحساب')) return;
  let created;
  const ok = await run(async () => {
    created = await B().createAccount(email, {role: 'assoc', org: o.name.trim(), orgRef: o.id, projectId: p.id, name: o.contactName || o.name, phone: o.phone || ''});
    await B().update('orgs', o.id, {accountEmail: email, invitedAt: nowISO(), updatedAt: nowISO(), updatedBy: S.me.id});
  });
  if (!ok) return;
  openModal(`<h3>${created ? 'أُنشئ حساب الجمعية' : 'البريد له حساب مسبق'}</h3>
  <p>${created ? `أُنشئ حساب دخول لـ<b>«${esc(o.name)}»</b>، وأُرسل إلى <b dir="ltr">${esc(email)}</b> رابط لتعيين كلمة المرور.` : `البريد <b dir="ltr">${esc(email)}</b> مسجّل مسبقاً في النظام (غالباً حساب Google). جُهّزت الدعوة، وسيُربط الحساب بـ«${esc(o.name)}» تلقائياً عند دخوله التالي، وأُرسل له رابط لتعيين كلمة مرور إن أراد.`}</p>
  <p class="muted">بعد الدخول يرى ممثل الجمعية بوابتها فقط: لوحة تقدمها، ومؤشراتها، ومكتبة التعلّم، والشارات، والورش القادمة، والتسليمات المطلوبة منها. لا يرى بيانات أي جمعية أخرى.</p>
  <p class="muted" style="font-size:13px">رابط دخول الجمعيات: <span dir="ltr">${esc(apLink(p.id))}</span></p>
  <div class="mact"><button class="btn pri" data-close>تم</button></div>`);
}
const orgAccount = o => S.data.users.find(u => u.orgRef === o.id) || null;
/* ---------- بيانات تسجيل الجمعيات: كلمة مرور مؤقتة مختلفة لكل جمعية ---------- */
const genTmpPw = () => { const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', r = crypto.getRandomValues(new Uint8Array(8)); const s = Array.from(r, b => A[b % A.length]).join(''); return s.slice(0, 4) + '-' + s.slice(4); };
function credText(o, p, c) {
  return [`بيانات الدخول إلى منصة إدارة المشاريع`, `المشروع: ${p.name}`, '', `الجمعية: ${o.name}`, `ممثل التواصل: ${o.contactName || '—'}`, `رابط الدخول: ${apLink(p.id)}`, `البريد الإلكتروني: ${c.email}`, `كلمة المرور المؤقتة: ${c.pw}`, '', `⚠️ مهم: بعد أول دخول غيّروا كلمة المرور من «ملفي» ← «تغيير كلمة المرور»، ولا تشاركوها مع أحد.`].join('\n');
}
async function setTmpPw(o, p) {
  const email = String(o.email || '').trim().toLowerCase();
  await B().putQuiet('invites', email, {role: 'assoc', org: o.name.trim(), orgRef: o.id, projectId: p.id, name: o.contactName || o.name, phone: o.phone || '', email, createdAt: nowISO(), createdBy: S.me.id});
  let pw, created;
  if (S.mode === 'demo') { pw = genTmpPw(); created = await B().createAccount(email, {role: 'assoc', org: o.name.trim(), orgRef: o.id, projectId: p.id, name: o.contactName || o.name, phone: o.phone || ''}); }
  else {
    if (!CFG.driveHook) throw new Error('خدمة الحسابات غير مفعّلة');
    const idToken = await B().idToken(), r = await fetch(CFG.driveHook, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({action: 'setpw', idToken, orgId: o.id})});
    const j = await r.json().catch(() => ({ok: false, error: 'تعذّر الاتصال بخدمة الحسابات'}));
    if (!j.ok) throw new Error(j.error || 'تعذّر ضبط كلمة المرور');
    pw = j.pw; created = j.created;
  }
  const c = {projectId: p.id, orgId: o.id, email, pw, setAt: nowISO(), setBy: S.me.id, byName: S.me.name || ''};
  await B().putQuiet('creds', o.id, c);
  await B().update('orgs', o.id, {accountEmail: email, invitedAt: o.invitedAt || nowISO(), credsAt: c.setAt, updatedAt: nowISO(), updatedBy: S.me.id});
  return {...c, id: o.id, created};
}
async function orgCreds(oid) {
  const o = findIn('orgs', oid), p = o && proj(o.projectId); if (!p || !canManage(p)) return;
  const email = String(o.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('أضف بريداً صحيحاً للجمعية أولاً من «تحديث»', 'err'); return; }
  const acc = orgAccount(o); let c = null; try { c = await B().getOne('creds', o.id); } catch (e) { console.warn('creds', e); }
  const stale = c && (c.email !== email || (acc && acc.pwChangedAt && acc.pwChangedAt > c.setAt));
  if (!c || stale) {
    const msg = acc ? (acc.pwChangedAt ? `ممثل «${o.name}» غيّر كلمة المرور بنفسه${c ? ' بعد آخر كلمة مؤقتة' : ''}. إنشاء كلمة مرور مؤقتة جديدة سيوقف كلمته الحالية فوراً. هل تريد المتابعة؟ (مثلاً إن نسيها)` : `للجمعية «${o.name}» حساب مفعّل. إنشاء كلمة مرور مؤقتة جديدة سيوقف كلمة المرور الحالية. هل تريد المتابعة؟`)
      : `إنشاء بيانات دخول لـ«${o.name}» بالبريد ${email} وكلمة مرور مؤقتة خاصة بها؟${o.invitedAt ? ' (أي رابط دعوة سابق يبقى صالحاً حتى تنتهي صلاحيته)' : ''}`;
    if (!await confirmBox(msg, 'إنشاء كلمة مرور مؤقتة')) return;
    let res; const ok = await run(async () => { res = await setTmpPw(o, p); }); if (!ok || !res) return;
    c = res;
  }
  const txt = credText(o, p, c);
  let copied = false; try { await navigator.clipboard.writeText(txt); copied = true; } catch (e) {}
  openModal(`<h3>${icon('user', 'sm')}بيانات التسجيل: ${esc(o.name)}</h3>
  <p class="muted">${copied ? `${icon('check', 'sm')}نُسخت البيانات. ألصقها في رسالة واتساب أو بريد لممثل الجمعية.` : 'انسخ البيانات التالية وأرسلها لممثل الجمعية.'}</p>
  <textarea id="cr-txt" class="cr-txt" rows="10" readonly dir="rtl">${esc(txt)}</textarea>
  <p class="muted cr-meta">كلمة المرور خاصة بهذه الجمعية، أُنشئت ${fmtD(localDate(c.setAt))}${c.byName ? ' بواسطة ' + esc(c.byName) : ''}. ${acc && acc.pwChangedAt && acc.pwChangedAt > c.setAt ? '' : 'تبقى صالحة حتى يغيّرها ممثل الجمعية.'}</p>
  <div class="mact"><button class="btn pri" type="button" id="cr-copy">${icon('copy', 'sm')}نسخ البيانات</button>${o.phone ? `<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${esc(String(o.phone).replace(/\D/g, '').replace(/^0/, '966'))}?text=${encodeURIComponent(txt)}">واتساب</a>` : ''}<button class="btn ghost" type="button" id="cr-new">كلمة مؤقتة جديدة</button><button class="btn" data-close>إغلاق</button></div>`);
  $('#cr-copy').onclick = async () => { try { await navigator.clipboard.writeText(txt); } catch (e) { $('#cr-txt').select(); document.execCommand('copy'); } toast('نُسخت بيانات التسجيل'); };
  $('#cr-new').onclick = async () => { if (!await confirmBox(`إنشاء كلمة مرور مؤقتة جديدة لـ«${o.name}»؟ تتوقف الكلمة السابقة فوراً.`, 'إنشاء')) return; let res; const ok = await run(async () => { res = await setTmpPw(o, p); }); if (ok && res) { closeModal(); setTimeout(() => orgCreds(o.id), 60); } };
}
/* تغيير كلمة المرور من «ملفي» */
async function myPwModal() {
  const hasPw = S.mode === 'demo' || B().hasPassword?.();
  if (!hasPw) { openModal(`<h3>${icon('lock', 'sm')}كلمة المرور</h3><p>تدخل إلى المنصة بحساب Google، فلا توجد كلمة مرور خاصة بالمنصة. تُدار كلمة المرور من حساب Google نفسه.</p><div class="mact"><button class="btn" data-close>إغلاق</button></div>`); return; }
  openModal(`<form id="pwf" novalidate><h3>${icon('lock', 'sm')}تغيير كلمة المرور</h3>
  <div class="fgrid"><label class="wide">كلمة المرور الحالية<input type="password" id="pw0" autocomplete="current-password" required></label>
  <label class="wide">كلمة المرور الجديدة<input type="password" id="pw1" autocomplete="new-password" minlength="8" required><small class="muted">8 أحرف على الأقل، ويفضّل أن تجمع حروفاً وأرقاماً.</small></label>
  <label class="wide">تأكيد كلمة المرور الجديدة<input type="password" id="pw2" autocomplete="new-password" required></label>
  <label class="pw-show"><input type="checkbox" id="pwv"> إظهار كلمات المرور</label></div>
  <p class="err" id="pw-err"></p><div class="mact"><button class="btn pri" type="submit">حفظ كلمة المرور</button><button class="btn" type="button" id="pw-forgot">نسيت كلمة المرور الحالية</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`);
  $('#pwv').onchange = e => ['#pw0', '#pw1', '#pw2'].forEach(s => { $(s).type = e.target.checked ? 'text' : 'password'; });
  $('#pw-forgot').onclick = () => run(() => B().reset(S.me.email), 'أُرسل رابط تعيين كلمة المرور إلى بريدك');
  $('#pwf').onsubmit = async e => {
    e.preventDefault(); const a = $('#pw0').value, b = $('#pw1').value, c = $('#pw2').value, er = $('#pw-err');
    er.textContent = !a ? 'أدخل كلمة المرور الحالية' : b.length < 8 ? 'كلمة المرور الجديدة قصيرة: 8 أحرف على الأقل' : b !== c ? 'كلمتا المرور الجديدتان غير متطابقتين' : b === a ? 'اختر كلمة مرور مختلفة عن الحالية' : /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(b) ? 'اختر كلمة مرور خاصة بك، لا الكلمة المؤقتة' : '';
    if (er.textContent) return;
    const btn = e.submitter; if (btn) btn.disabled = true;
    try { await B().changePassword(a, b); await B().update('users', S.me.id, {pwChangedAt: nowISO(), updatedAt: nowISO()}); closeModal(); toast('غُيّرت كلمة المرور بنجاح'); }
    catch (x) { er.textContent = /wrong-password|invalid-credential|invalid-login/.test(x.code || '') ? 'كلمة المرور الحالية غير صحيحة' : /too-many-requests/.test(x.code || '') ? 'محاولات كثيرة. انتظر قليلاً ثم أعد المحاولة' : /weak-password/.test(x.code || '') ? 'كلمة المرور ضعيفة، اختر أقوى' : (x.message || 'تعذّر تغيير كلمة المرور'); if (btn) btn.disabled = false; }
  };
}
const pwTempBanner = () => isAssoc() && !S.me.pwChangedAt && (S.mode === 'demo' || B().hasPassword?.()) && !sessionStorage.getItem('pmo-pwb') ? `<div class="pw-banner" role="status">${icon('lock', 'sm')}<span>لحماية حساب جمعيتكم، غيّروا كلمة المرور المؤقتة إلى كلمة خاصة بكم.</span><button class="btn sm pri" data-act="my-pw">تغيير كلمة المرور</button><button class="btn sm ghost" data-act="pwb-x" aria-label="إخفاء">لاحقاً</button></div>` : '';

function publicData(p) {
  return {title: p.name, open: !!p.regOpen, theme: p.theme || null, phases: (p.phases || []).map(ph => ({name: ph.name, start: ph.start, end: ph.end})),
    schedule: eventsOf(p.id).map(e => ({id: e.id, title: e.title, type: e.type, date: e.date, status: e.status, minStage: e.minStage || 'accepted', presenter: e.presenter || '', phaseId: e.phaseId || '', time: e.time || '', location: e.location || '', link: e.link || ''})).sort((a, b) => String(a.date).localeCompare(String(b.date)))};
}
async function publishPublic(p) { try { await B().set('public', p.id, {...publicData(proj(p.id) ? {...proj(p.id), ...p} : p), updatedAt: nowISO()}); } catch (e) { console.warn('public', e); } }
const pubSync = {};
function syncPublic() {
  if (S.mode !== 'firebase' || !S.me || !S.loaded.has('events') || !S.loaded.has('users') || !fresh('events', 'users')) return;
  visibleProjects().filter(canManage).forEach(p => { const h = JSON.stringify(publicData(p)); if (pubSync[p.id] !== h) { pubSync[p.id] = h; publishPublic(p); } });
}
const scheduleOf = pid => S.mode === 'demo' || isStaff() ? publicData(proj(pid) || {id: pid}).schedule : ((S.pub[pid] || {}).schedule || []);
/* ---------- الاجتماعات والمحاضر ---------- */
const meetActs = m => S.data.actions.filter(a => a.projectId === m.projectId && (a.meetingId === m.id));
function matchOwner(name, p) {
  const n = String(name || '').replace(/^(م\.|د\.|أ\.)\s*/, '').trim();
  if (!n) return '';
  const u = S.data.users.find(x => { const xn = x.name.replace(/^(م\.|د\.|أ\.)\s*/, ''); return xn === n || xn.includes(n) || n.includes(xn); });
  return u ? u.id : 'n:' + n;
}
function parseDateLoose(t) {
  t = String(t || '').trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  let m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/); if (m) return `${m[1]}-${pad(+m[2])}-${pad(+m[3])}`;
  m = t.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/); if (m) return `${m[3]}-${pad(+m[2])}-${pad(+m[1])}`;
  return '';
}
async function createItems(m, p, text) {
  const lines = String(text || '').split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  for (const l of lines) {
    const [title, who, when] = l.split('|').map(x => (x || '').trim());
    if (!title) continue;
    await B().add('actions', {title, ownerId: matchOwner(who, p), dueDate: parseDateLoose(when) || addDays(m.date || todayStr(), 7), status: 'open', source: m.title, meetingId: m.id, note: '', projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id});
  }
  return lines.length;
}
async function saveMeeting(m, pid) {
  const p = proj(m ? m.projectId : pid); if (!p) return;
  const v = await formModal({title: m ? 'تعديل الاجتماع' : 'اجتماع جديد', values: m || {date: todayStr(), type: 'team', title: 'اجتماع الفريق — ' + fmtD(todayStr())}, fields: [
    {k: 'title', label: 'عنوان الاجتماع', req: true, wide: true}, {k: 'date', label: 'التاريخ', type: 'date', req: true}, {k: 'type', label: 'النوع', type: 'select', options: opts(MTYPE)},
    {k: 'attendees', label: 'الحضور', type: 'textarea', wide: true}, {k: 'agenda', label: 'جدول الأعمال', type: 'textarea', wide: true},
    {k: 'summary', label: 'الخلاصة', type: 'textarea', wide: true}, {k: 'decisions', label: 'القرارات (سطر لكل قرار)', type: 'textarea', wide: true},
    {k: 'items', label: 'بنود متابعة جديدة تتحول إلى إجراءات', type: 'textarea', wide: true, hint: 'سطر لكل بند بالصيغة: البند | المسؤول | التاريخ. مثال: إرسال قائمة المقبولين | شيخة | 2026-12-24'}]});
  if (!v) return;
  const {items, ...d} = v;
  let id = m && m.id;
  const ok = await run(async () => {
    if (m) await B().update('meetings', m.id, {...d, updatedAt: nowISO(), updatedBy: S.me.id});
    else id = await B().add('meetings', {...d, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id});
    const n = await createItems({...d, id}, p, items);
    if (n) toast(`أُنشئ ${n} إجراء متابعة`);
  }, 'حُفظ الاجتماع');
  if (ok && id) viewMeeting(id);
}
function meetingHtml(m) {
  const acts = meetActs(m), t0 = todayStr(), dec = String(m.decisions || '').split(/\r?\n/).filter(Boolean);
  return `<div class="rhead"><div><b style="font-size:18px">${esc(m.title)}</b><br><span class="muted">${fmtD(m.date)} · ${esc(MTYPE[m.type] || '')} · ${esc((proj(m.projectId) || {}).name || '')}</span></div><span class="pill c-${acts.every(a => a.status === 'done') ? 'green' : 'amber'}">${acts.filter(a => a.status === 'done').length} من ${acts.length} بنود منجزة</span></div>
  ${m.attendees ? `<h4>الحضور</h4><p>${esc(m.attendees)}</p>` : ''}${m.agenda ? `<h4>جدول الأعمال</h4><p>${esc(m.agenda)}</p>` : ''}${m.summary ? `<h4>الخلاصة</h4><p>${esc(m.summary)}</p>` : ''}
  ${dec.length ? `<h4>القرارات</h4><ol>${dec.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}
  <h4>بنود المتابعة</h4>${acts.length ? `<table class="stack"><thead><tr><th>البند</th><th>المسؤول</th><th>الاستحقاق</th><th>الحالة</th></tr></thead><tbody>${acts.sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate))).map(a => `<tr><td>${esc(a.title)}</td><td>${esc(userName(a.ownerId))}</td><td class="n${a.status !== 'done' && a.dueDate < t0 ? ' c-red' : ''}">${fmtD(a.dueDate)}</td><td>${a.status === 'done' ? '<span class="c-green">✓ تم</span>' : '<span class="c-amber">لم يتم</span>'}</td></tr>`).join('')}</tbody></table>` : '<p class="muted">لا توجد بنود</p>'}`;
}
function viewMeeting(id) {
  const m = findIn('meetings', id); if (!m) return;
  const can = canManage(proj(m.projectId));
  openModal(`<div class="rep">${meetingHtml(m)}</div><div class="mact"><button class="btn pri" data-act="print-meet" data-id="${esc(id)}">طباعة المحضر / PDF</button>${can ? `<button class="btn" data-act="meet-items" data-id="${esc(id)}">إضافة بنود متابعة</button><button class="btn" data-act="edit-meet" data-id="${esc(id)}">تعديل</button>` : ''}<button class="btn" data-close>إغلاق</button></div>`, null, true);
}
async function addMeetItems(id) {
  const m = findIn('meetings', id), p = m && proj(m.projectId); if (!p) return;
  const v = await formModal({title: 'بنود متابعة: ' + m.title, submit: 'إنشاء الإجراءات', fields: [{k: 'items', label: 'سطر لكل بند: البند | المسؤول | التاريخ', type: 'textarea', wide: true, req: true}]});
  if (!v) return;
  await run(async () => { const n = await createItems(m, p, v.items); toast(`أُنشئ ${n} إجراء`); });
  viewMeeting(id);
}
function projMeetings(p, m, can) {
  const list = S.data.meetings.filter(x => x.projectId === p.id).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return `<section class="panel"><h2>${icon('chats', 'sm')}الاجتماعات والمحاضر ${can ? `<button class="btn sm pri" data-act="add-meet" data-id="${esc(p.id)}">اجتماع جديد</button>` : ''}</h2>
  <p class="muted" style="margin-top:0;font-size:13px">بنود المتابعة في كل اجتماع تتحول تلقائياً إلى إجراءات بمسؤول وموعد، وتظهر نسبة إنجازها هنا وفي المحضر المطبوع.</p>
  ${list.length ? `<div class="mcards">${list.map(x => { const a = meetActs(x), d = a.filter(y => y.status === 'done').length, late = a.filter(y => y.status !== 'done' && y.dueDate < todayStr()).length; return `<button class="mcard" data-act="view-meet" data-id="${esc(x.id)}"><span class="md"><b>${new Date(parseD(x.date)).getDate()}</b><small>${['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'][parseD(x.date).getMonth()]}</small></span><span class="mb"><b>${esc(x.title)}</b><small>${esc(MTYPE[x.type] || '')} · ${String(x.decisions || '').split(/\r?\n/).filter(Boolean).length} قرارات</small><span class="bar" style="margin-top:6px"><i style="width:${a.length ? d / a.length * 100 : 0}%"></i></span><small>${d} من ${a.length} بنود منجزة${late ? ` · <span class="c-red">${late} متأخرة</span>` : ''}</small></span></button>`; }).join('')}</div>` : empty('لا توجد اجتماعات مسجلة')}</section>`;
}

/* ---------- التذكير بواتساب والبريد ---------- */
function remind(col, id) {
  const x = findIn(col, id); if (!x) return;
  const who = x.assigneeId || x.ownerId, u = user(who), p = proj(x.projectId) || {}, t0 = todayStr();
  const due = x.dueDate, late = due && due < t0 ? ` (متأخر ${diffDays(t0, due)} يوم)` : '';
  const kind = col === 'tasks' ? 'المهمة' : 'الإجراء';
  const msg = `السلام عليكم ${userName(who)}،\nتذكير بـ${kind}: «${x.title}»\nالمشروع: ${p.name || ''}\nموعد الاستحقاق: ${fmtD(due)}${late}\nالحالة: ${(col === 'tasks' ? TST : AST)[x.status] || ''}\n\nنأمل التحديث في النظام: ${location.href.split('#')[0]}\nمع الشكر،\n${S.me.name}`;
  const ph = String((u && u.phone) || '').replace(/\D/g, '').replace(/^0(5\d{8})$/, '966$1').replace(/^(5\d{8})$/, '966$1');
  S.ui.rem = {ph, email: u && u.email, subj: `تذكير: ${x.title}`};
  openModal(`<h3>تذكير ${esc(userName(who))}</h3><label class="muted" style="display:grid;gap:4px">نص الرسالة (يمكنك تعديله)<textarea id="rem-t" style="min-height:220px">${esc(msg)}</textarea></label>
  <p class="muted" style="font-size:13px">${ph ? 'الجوال: <span dir="ltr">+' + esc(ph) + '</span>' : 'لا يوجد رقم جوال للمسؤول في ملفه؛ سيفتح واتساب لتختار جهة الاتصال.'}${u && u.email ? ' · البريد: <span dir="ltr">' + esc(u.email) + '</span>' : ''}</p>
  <div class="mact"><button class="btn pri wa" data-act="send-wa">إرسال بواتساب</button><button class="btn" data-act="send-mail">إرسال بالبريد</button><button class="btn" data-act="copy-rem">نسخ النص</button><button class="btn" data-close>إغلاق</button></div>`);
}
function openExt(url) { const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove(); }
const remBtn = (col, x) => x.status !== 'done' && (x.assigneeId || x.ownerId) && role() !== 'exec' ? `<button class="btn sm" data-act="remind" data-col="${col}" data-id="${esc(x.id)}" title="تذكير المسؤول">تذكير</button> ` : '';

/* ---------- سجل التغييرات ---------- */
function projLog(p) {
  need('logs'); if (!S.loaded.has('logs')) return `<section class="panel"><h2>${icon('history', 'sm')}سجل التغييرات</h2><div class="empty">جارٍ تحميل السجل…</div></section>`;
  let list = S.data.logs.filter(l => l.projectId === p.id);
  if (S.ui.lcol) list = list.filter(l => l.col === S.ui.lcol);
  if (S.ui.lby) list = list.filter(l => l.by === S.ui.lby);
  list = list.slice().sort((a, b) => String(b.at).localeCompare(String(a.at))).slice(0, 300);
  const people = [...new Map(S.data.logs.filter(l => l.projectId === p.id).map(l => [l.by, l.byName || userName(l.by)])).entries()];
  const verb = {create: 'أضاف', update: 'عدّل', delete: 'حذف'};
  const when = iso => { const d = new Date(iso); return isNaN(d) ? '' : `${fmtD(dstr(d))} ${pad(d.getHours())}:${pad(d.getMinutes())}`; };
  return `<section class="panel"><h2>${icon('history', 'sm')}سجل التغييرات <button class="btn sm" data-act="export" data-k="logs" data-id="${esc(p.id)}">تصدير Excel</button></h2>
  <div class="tools" style="margin-bottom:12px">${sel('lcol', Object.entries(COLL), 'كل الأنواع')}${sel('lby', people, 'كل المستخدمين')}</div>
  ${list.length ? `<ul class="loglist">${list.map(l => `<li class="lk-${l.kind}"><span class="lt">${when(l.at)}</span><div><b>${esc(l.byName || userName(l.by))}</b> ${verb[l.kind] || ''} ${esc(COLL[l.col] || l.col)} <b>«${esc(l.title || '')}»</b>${(l.changes || []).length ? `<ul>${l.changes.map(c => `<li>${esc(KEYL[c.k] || c.k)}: <del>${esc(c.from || '—')}</del> ← <ins>${esc(c.to || '—')}</ins></li>`).join('')}</ul>` : ''}</div></li>`).join('')}</ul>` : empty('لا توجد تغييرات مسجلة بعد. كل إضافة أو تعديل أو حذف يظهر هنا.')}</section>`;
}


/* ---------- مخطط Gantt التفاعلي ---------- */
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
function gantt(p, can) {
  const phs = (p.phases || []).slice().sort((a, b) => a.start.localeCompare(b.start)), ts = tasksOf(p.id);
  const zoom = S.ui.gz || 'week', PX = {day: 34, week: 15, month: 6}[zoom];
  const s0 = parseD(p.startDate || (phs[0] || {}).start || todayStr()); s0.setDate(s0.getDate() - s0.getDay());
  const e0 = parseD(p.endDate || addDays(todayStr(), 30)); e0.setDate(e0.getDate() + (6 - e0.getDay()) + 1);
  const days = Math.round((e0 - s0) / 864e5), W = days * PX, sd = dstr(s0);
  const X = d => diffDays(d, sd) * PX, t0 = todayStr();
  const tip = (t, lines) => esc([t, ...lines].join('\n'));
  // رأس: الأشهر ثم الأسابيع أو الأيام
  let months = '', sub = '', shade = '';
  for (let d = new Date(s0); d < e0;) { const m0 = new Date(d), next = new Date(d.getFullYear(), d.getMonth() + 1, 1); const end = next < e0 ? next : e0; const w = Math.round((end - m0) / 864e5) * PX; months += `<span style="width:${w}px">${MONTHS[m0.getMonth()]} ${m0.getFullYear()}</span>`; d = end; }
  for (let k = 0; k < days; k++) {
    const d = new Date(s0); d.setDate(d.getDate() + k);
    if (zoom === 'day') sub += `<span style="width:${PX}px" class="${d.getDay() >= 5 ? 'we' : ''}">${d.getDate()}</span>`;
    else if (d.getDay() === 0) sub += `<span style="width:${7 * PX}px">${zoom === 'week' ? pad(d.getDate()) + '/' + pad(d.getMonth() + 1) : ''}</span>`;
    if (zoom !== 'month' && d.getDay() === 5) shade += `<i style="inset-inline-start:${k * PX}px;width:${2 * PX}px"></i>`;
  }
  const open = S.ui.gx || {};
  const curPh = (phs.find(ph => phaseInfo(p, ph).current) || {}).id;
  const isOpen = id => open[id] === undefined ? id === curPh : open[id];
  const bar = t => {
    const st = t.startDate || t.dueDate, en = t.dueDate || t.startDate; if (!st) return '';
    const late = t.status !== 'done' && en < t0, cls = t.status === 'done' ? 'done' : late ? 'late' : t.status;
    const lines = [`${fmtD(st)} – ${fmtD(en)}`, `المسؤول: ${userName(t.assigneeId)}`, `الحالة: ${TST[t.status]} · ${pct(t.status === 'done' ? 100 : +t.progress || 0)}`, late ? `متأخرة ${diffDays(t0, en)} يوم` : ''].filter(Boolean);
    const edit = can || canUpdateOwn(t, 'assigneeId');
    if (t.milestone && st === en) return `<i class="gms ${cls}" style="inset-inline-start:${X(st) + PX / 2 - 8}px" data-tip="${tip('◆ ' + t.title, lines)}"${edit ? ` data-act="edit-task" data-id="${esc(t.id)}"` : ''}></i>`;
    return `<i class="gb ${cls}${t.milestone ? ' ms' : ''}" style="inset-inline-start:${X(st)}px;width:${Math.max(PX, (diffDays(en, st) + 1) * PX)}px" data-tip="${tip(t.title, lines)}"${edit ? ` data-act="edit-task" data-id="${esc(t.id)}"` : ''}><span style="width:${t.status === 'done' ? 100 : +t.progress || 0}%"></span>${zoom !== 'month' && (diffDays(en, st) + 1) * PX > 120 ? `<em>${esc(t.title)}</em>` : ''}</i>`;
  };
  const rows = phs.map(ph => {
    const i = phaseInfo(p, ph), o = isOpen(ph.id), st = i.late ? 'late' : i.st;
    const lines = [`${fmtD(ph.start)} – ${fmtD(ph.end)}`, `${i.ts.length} مهمة · الإنجاز ${pct(i.prog)}`, PHST[i.st] + (i.late ? ' · متأخرة' : '')];
    const sorted = i.ts.slice().sort((a, b) => String(a.startDate || a.dueDate).localeCompare(String(b.startDate || b.dueDate)));
    return `<div class="g-row ph"><div class="g-lab"><button class="g-tog" data-act="g-tog" data-id="${esc(ph.id)}" aria-expanded="${o}">${o ? '▾' : '◂'}</button><span><b>${esc(ph.name)}</b><small>${pct(i.prog)} · ${i.ts.length} مهمة</small></span></div><div class="g-track"><i class="gp ${st}" style="inset-inline-start:${X(ph.start)}px;width:${(diffDays(ph.end, ph.start) + 1) * PX}px" data-tip="${tip(ph.name, lines)}" data-act="g-tog" data-id="${esc(ph.id)}"><span style="width:${i.prog}%"></span></i></div></div>
    ${o ? sorted.map(t => `<div class="g-row"><div class="g-lab t${t.status !== 'done' && t.dueDate < t0 ? ' late' : ''}" title="${esc(t.title)}">${t.milestone ? '◆ ' : ''}${esc(t.title)}</div><div class="g-track">${bar(t)}</div></div>`).join('') : ''}`;
  }).join('');
  const none = ts.filter(t => !phs.some(ph => ph.id === t.phaseId));
  const todayX = t0 >= sd && diffDays(t0, sd) < days ? X(t0) + PX / 2 : null;
  return `<div class="gantt"><div class="g-tools"><div class="seg" role="group" aria-label="التكبير">${[['day', 'يوم'], ['week', 'أسبوع'], ['month', 'شهر']].map(([k, l]) => `<button class="${zoom === k ? 'on' : ''}" data-act="g-zoom" data-id="${k}">${l}</button>`).join('')}</div>
  <button class="btn sm" data-act="g-all" data-id="1">فتح كل المراحل</button><button class="btn sm" data-act="g-all" data-id="0">طي الكل</button><button class="btn sm" data-act="g-today">اليوم</button>
  <span class="legend" style="margin:0"><span><i class="lg doing"></i>قيد التنفيذ</span><span><i class="lg done"></i>مكتملة</span><span><i class="lg late"></i>متأخرة</span><span><i class="lg todo"></i>لم تبدأ</span><span>◆ معلم</span></span></div>
  <div class="g-wrap"><div class="g-grid" style="--gw:${W}px">
  <div class="g-head"><div class="g-lab">المرحلة / المهمة</div><div class="g-scale"><div class="g-months">${months}</div><div class="g-sub">${sub}</div></div></div>
  <div class="g-body"><div class="g-bg">${shade}${todayX != null ? `<b class="g-today" style="inset-inline-start:${todayX}px" title="اليوم ${fmtD(t0)}"></b>` : ''}</div>${rows}
  ${none.map(t => `<div class="g-row"><div class="g-lab t">${esc(t.title)}</div><div class="g-track">${bar(t)}</div></div>`).join('')}</div></div></div></div>`;
}

/* ---------- لوحة كانبان ---------- */
function canEditTask(t) { return canManage(proj(t.projectId)) || canUpdateOwn(t, 'assigneeId'); }
function board(list, showProj) {
  const t0 = todayStr();
  const card = t => { const late = t.status !== 'done' && t.dueDate && t.dueDate < t0, ed = canEditTask(t), p = proj(t.projectId) || {};
    return `<article class="tcard${late ? ' late' : ''}${ed ? '' : ' ro'}" ${ed ? 'draggable="true"' : ''} data-task="${esc(t.id)}">
    <div class="tc-top">${t.milestone ? '<span class="tag gold">معلم</span>' : ''}${showProj ? `<small class="muted">${esc(p.code || p.name || '')}</small>` : `<small class="muted">${esc(((p.phases || []).find(x => x.id === t.phaseId) || {}).name || '')}</small>`}</div>
    <b>${esc(t.title)}</b>${linksHtml(t)}
    <div class="tc-meta"><span>${esc(userName(t.assigneeId))}</span><span class="${late ? 'c-red' : ''}">${fmtD(t.dueDate)}${late ? ' · متأخرة ' + diffDays(t0, t.dueDate) + ' يوم' : ''}</span></div>
    ${t.status !== 'done' ? progBar(+t.progress || 0) : ''}
    <div class="tc-act">${ed ? `<select data-act="tc-status" data-id="${esc(t.id)}" aria-label="الحالة">${opts(TST).map(([k, l]) => `<option value="${k}"${t.status === k ? ' selected' : ''}>${l}</option>`).join('')}</select><button class="btn sm" data-act="open-task" data-id="${esc(t.id)}">التفاصيل</button>` : `<button class="btn sm" data-act="open-task" data-id="${esc(t.id)}">التفاصيل</button>`}${remBtn('tasks', t)}</div></article>`; };
  return `<div class="board">${opts(TST).map(([st, l]) => { let col = list.filter(t => t.status === st); const more = st === 'done' && col.length > 15 ? col.length - 15 : 0; if (more) col = col.slice(-15);
    return `<section class="bcol b-${st}" data-drop="${st}"><h3>${l} <span>${list.filter(t => t.status === st).length}</span></h3><div class="bcards">${col.map(card).join('') || '<div class="bempty">اسحب المهام إلى هنا</div>'}${more ? `<div class="bempty">و${more} مهمة مكتملة أخرى</div>` : ''}</div></section>`; }).join('')}</div>`;
}
async function setTaskStatus(id, st) {
  const t = findIn('tasks', id); if (!t || t.status === st || !canEditTask(t)) return;
  const patch = {status: st, progress: st === 'done' ? 100 : (+t.progress >= 100 ? 90 : +t.progress || 0), completedAt: st === 'done' ? todayStr() : null, updatedAt: nowISO(), updatedBy: S.me.id};
  await run(() => B().update('tasks', id, patch), `«${t.title}» ← ${TST[st]}`);
}

/* ---------- التقويم ---------- */
const CALK = {tender: ['مواعيد المنافسات', 'tn'], task: ['المهام', 'tk'], event: ['الورش والفعاليات', 'ev'], report: ['التقارير', 'rp'], milestone: ['المعالم', 'ms'], action: ['الإجراءات', 'ac'], meeting: ['الاجتماعات', 'mt'], phase: ['بداية المراحل', 'ph']};
function calItems(pid) {
  const ids = pid ? new Set([pid]) : visibleIds(), out = [];
  if (isPartner()) {
    vis('requests').filter(q => q.due && q.status !== 'accepted' && (!pid || q.projectId === pid)).forEach(q => out.push({d: q.due, k: 'report', t: 'تسليم: ' + q.title, sub: REQST[q.status || 'open'], href: 'deliveries', tab: '', id: q.id, pid: q.projectId}));
    vis('tasks').filter(t => t.dueDate && t.status !== 'done').forEach(t => out.push({d: t.dueDate, k: t.milestone ? 'milestone' : 'task', t: t.title, sub: TST[t.status], href: 'ptasks', tab: '', id: t.id, task: 1, pid: t.projectId}));
    vis('actions').filter(a => a.dueDate && a.status !== 'done').forEach(a => out.push({d: a.dueDate, k: 'action', t: a.title, sub: AST[a.status], href: 'ptasks', tab: '', id: a.id, pid: a.projectId}));
    if (isAssoc()) { // الورش واللقاءات والاستضافات والقياسات المتاحة لمرحلة الجمعية، من الجدول العام للمشروع
      const o = vis('orgs')[0], r = o ? rank(o) : 0, p = proj(S.me.projectId) || visibleProjects()[0];
      if (p) {
        scheduleOf(p.id).filter(e => e.date && e.status !== 'cancelled' && rank({stage: e.minStage || 'accepted'}) <= Math.max(r, 1)).forEach(e => out.push({d: e.date, k: 'event', t: e.title, sub: [EVT[e.type], e.time, e.presenter, e.location].filter(Boolean).join(' · '), href: 'portal', tab: '', done: e.status === 'done', id: e.id, pid: p.id, link: e.link || ''}));
        ((p.phases && p.phases.length ? p.phases : (S.pub[p.id] || {}).phases) || []).filter(ph => ph.start).forEach((ph, i) => out.push({d: ph.start, k: 'phase', t: 'بداية: ' + ph.name, sub: p.name, href: 'portal', tab: '', id: 'ph:' + (ph.id || i), pid: p.id}));
      }
    }
    tenderCal(out, pid);
    return pid ? out.filter(x => x.pid === pid) : out;
  }
  S.data.tasks.filter(t => ids.has(t.projectId) && !t.milestone && t.dueDate).forEach(t => out.push({d: t.dueDate, k: 'task', t: t.title, sub: userName(t.assigneeId) + ' · ' + TST[t.status], href: 'project-' + t.projectId, tab: 'plan', done: t.status === 'done', id: t.id, task: 1, pid: t.projectId, ph: t.phaseId}));
  S.data.events.filter(e => ids.has(e.projectId) && e.date).forEach(e => out.push({d: e.date, k: 'event', t: e.title, sub: EVT[e.type] + ' · ' + EVST[e.status], href: 'project-' + e.projectId, tab: 'events', done: e.status === 'done', id: e.id, pid: e.projectId}));
  S.data.deliverables.filter(d => ids.has(d.projectId) && d.due).forEach(d => out.push({d: d.due, k: 'report', t: d.title, sub: DST[d.status], href: 'project-' + d.projectId, tab: 'reports', done: d.status === 'done', id: d.id, pid: d.projectId}));
  S.data.tasks.filter(t => ids.has(t.projectId) && t.milestone && t.dueDate).forEach(t => out.push({d: t.dueDate, k: 'milestone', t: t.title, sub: userName(t.assigneeId), href: 'project-' + t.projectId, tab: 'plan', done: t.status === 'done', id: t.id, task: 1, pid: t.projectId, ph: t.phaseId}));
  vis('requests').filter(q => !pid || q.projectId === pid).filter(q => q.due && q.status !== 'accepted').forEach(q => out.push({d: q.due, k: 'report', t: 'تسليم: ' + q.title, sub: q.org + ' · ' + REQST[q.status || 'open'], href: isPartner() ? 'deliveries' : 'project-' + q.projectId, tab: 'partners', id: q.id, pid: q.projectId}));
  S.data.actions.filter(a => ids.has(a.projectId) && a.dueDate && a.status !== 'done').forEach(a => out.push({d: a.dueDate, k: 'action', t: a.title, sub: userName(a.ownerId), href: 'project-' + a.projectId, tab: 'actions', id: a.id, pid: a.projectId}));
  S.data.meetings.filter(m => ids.has(m.projectId) && m.date).forEach(m => out.push({d: m.date, k: 'meeting', t: m.title, sub: MTYPE[m.type] || '', href: 'project-' + m.projectId, tab: 'meetings', id: m.id, pid: m.projectId}));
  tenderCal(out, pid);
  visibleProjects().filter(p => ids.has(p.id)).forEach(p => (p.phases || []).forEach(ph => out.push({d: ph.start, k: 'phase', t: 'بداية: ' + ph.name, sub: p.name, href: 'project-' + p.id, tab: 'plan', id: 'ph:' + ph.id, pid: p.id, ph: ph.id})));
  return out;
}
const calKey = x => [x.k, x.id || '', x.d].join('|');
function calBody(pid) {
  const ym = S.ui.cm || todayStr().slice(0, 7), [y, mo] = ym.split('-').map(Number);
  const first = new Date(y, mo - 1, 1), start = new Date(first); start.setDate(1 - first.getDay());
  const off = S.ui.calOff || {}, items = calItems(pid).filter(x => !off[x.k]), t0 = todayStr();
  const byDay = {}; items.forEach(x => (byDay[x.d] = byDay[x.d] || []).push(x));
  const prev = dstr(new Date(y, mo - 2, 1)).slice(0, 7), next = dstr(new Date(y, mo, 1)).slice(0, 7);
  const P = pid ? ` data-pid="${esc(pid)}"` : '';
  let cells = '';
  for (let k = 0; k < 42; k++) {
    const d = new Date(start); d.setDate(start.getDate() + k); const ds = dstr(d), its = byDay[ds] || [], inM = d.getMonth() === mo - 1;
    if (k === 35 && !inM) break;
    cells += `<div class="cday${inM ? '' : ' out'}${ds === t0 ? ' today' : ''}${d.getDay() >= 5 ? ' we' : ''}${its.length ? ' has' : ''}"${its.length ? ` data-act="cal-day" data-id="${ds}"${P} role="button" tabindex="0" aria-label="بنود ${fmtD(ds)}: ${its.length}"` : ''}><span class="cn">${d.getDate()}</span>${its.slice(0, 4).map(x => `<button class="chip k-${CALK[x.k][1]}${x.done ? ' dn' : ''}${x.k === 'action' && x.d < t0 ? ' lt' : ''}" data-act="cal-day" data-id="${ds}"${P} data-hi="${esc(calKey(x))}" data-tip="${esc(x.t + '\n' + CALK[x.k][0] + (x.sub ? ' · ' + x.sub : ''))}">${esc(x.t)}</button>`).join('')}${its.length > 4 ? `<button class="chip more" data-act="cal-day" data-id="${ds}"${P}>+${its.length - 4} أخرى</button>` : ''}</div>`;
  }
  const monthItems = items.filter(x => x.d.startsWith(ym)).sort((a, b) => a.d.localeCompare(b.d));
  const nav = `<div class="tools"><button class="btn" data-act="cal-m" data-id="${prev}" aria-label="الشهر السابق">→</button><b style="min-width:9em;text-align:center;font-size:18px">${MONTHS[mo - 1]} ${y}</b><button class="btn" data-act="cal-m" data-id="${next}" aria-label="الشهر التالي">←</button><button class="btn" data-act="cal-m" data-id="${t0.slice(0, 7)}">اليوم</button></div>`;
  const body = `<div class="calk">${Object.entries(CALK).filter(([k]) => k !== 'tender' || canTenders()).map(([k, [l, c]]) => `<button class="ck-${c}${off[k] ? ' off' : ''}" data-act="cal-k" data-id="${k}" aria-pressed="${!off[k]}"><i></i>${l}</button>`).join('')}</div>
  <section class="panel cal"><div class="cgrid">${['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'].map(d => `<div class="chd">${d}</div>`).join('')}${cells}</div></section>
  <section class="panel" style="margin-top:16px"><h2>${icon('tasks', 'sm')}بنود ${MONTHS[mo - 1]} (${monthItems.length})</h2>${monthItems.length ? `<ul class="list">${monthItems.map(x => `<li><span class="dot k-${CALK[x.k][1]}"></span><div><a href="#${esc(x.href)}" data-act="cal-item" data-key="${esc(calKey(x))}"${P}>${esc(x.t)}</a><small>${fmtD(x.d)} · ${CALK[x.k][0]}${x.sub ? ' · ' + esc(x.sub) : ''}${!pid && x.pid && !isPartner() ? ' · ' + esc((proj(x.pid) || {}).code || (proj(x.pid) || {}).name || '') : ''}</small></div></li>`).join('')}</ul>` : empty('لا توجد بنود في هذا الشهر')}</section>`;
  return {nav, body};
}
function calendarView() {
  const {nav, body} = calBody();
  return `<div class="head"><div><h1>التقويم</h1><p>المهام والفعاليات والتقارير والمعالم والإجراءات والاجتماعات في مكان واحد · اضغط على أي يوم لعرض بنوده</p></div>${nav}</div>${body}`;
}
function projCalendar(p) {
  const {nav, body} = calBody(p.id);
  return `<section class="panel pcal-head"><h2>${icon('cal', 'sm')}تقويم المشروع ${nav}</h2><p class="muted" style="margin:0">مهام هذا المشروع ومعالمه وفعالياته وتقاريره وإجراءاته واجتماعاته · اضغط على أي يوم لعرض بنوده</p></section>${body}`;
}
const WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
function calDay(ds, pid, hi) {
  const off = S.ui.calOff || {}, its = calItems(pid || undefined).filter(x => x.d === ds && !off[x.k]);
  const order = Object.keys(CALK); its.sort((a, b) => order.indexOf(a.k) - order.indexOf(b.k) || a.t.localeCompare(b.t, 'ar'));
  const t0 = todayStr(), n = diffDays(ds, t0), dd = new Date(ds + 'T00:00:00');
  let hij = ''; try { hij = CKF.h ? CKF.h.format(dd) : ''; } catch (e) {}
  const rows = its.map(x => { const t = x.task ? findIn('tasks', x.id) : null, late = t && t.status !== 'done' && x.d < t0;
    return `<li><button class="cd-item k-${CALK[x.k][1]}${calKey(x) === hi ? ' hi' : ''}${x.done ? ' dn' : ''}" data-act="cal-item" data-key="${esc(calKey(x))}"${pid ? ` data-pid="${esc(pid)}"` : ''}>
    <span class="cd-bar"></span><span class="cd-main"><b>${esc(x.t)}</b><small>${CALK[x.k][0]}${x.sub ? ' · ' + esc(x.sub) : ''}${!pid && x.pid && !isPartner() ? ' · ' + esc((proj(x.pid) || {}).name || '') : ''}</small>
    ${t ? `<span class="cd-prog">${progBar(t.status === 'done' ? 100 : +t.progress || 0)}</span>` : ''}</span>
    <span class="cd-side">${t ? statusTag(TST, t.status) : ''}${late ? '<span class="pill c-red">متأخرة</span>' : ''}<span class="cd-go">${x.task ? 'التفاصيل' : 'فتح'} ‹</span></span></button></li>`; }).join('');
  openModal(`<div class="cd-head"><div><small class="muted">${WD[dd.getDay()]}${hij ? ' · ' + esc(hij) : ''}</small><h3>${fmtD(ds)}</h3></div><span class="pill ${n === 0 ? 'c-amber' : n < 0 ? 'c-hold' : 'c-done'}">${n === 0 ? 'اليوم' : n < 0 ? 'قبل ' + -n + ' يوم' : 'بعد ' + n + ' يوم'}</span></div>
  <p class="muted" style="margin:4px 0 12px">${its.length} بند · اضغط على أي بند للانتقال إليه</p>
  ${its.length ? `<ul class="cd-list">${rows}</ul>` : empty('لا توجد بنود في هذا اليوم')}
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`, null, true);
  const h = $('#modal-root .cd-item.hi'); if (h) { h.focus(); h.scrollIntoView({block: 'nearest'}); }
}
function calGo(key, pid) {
  const x = calItems(pid || undefined).find(i => calKey(i) === key); if (!x) return;
  closeModal();
  if (x.k === 'tender') { S.ui.tnTab = 'board'; if (location.hash.startsWith('#tenders')) render(); else location.hash = 'tenders'; return; }
  if (x.task) S.ui.openTask = x.id;
  const rq = x.k === 'report' && x.id ? findIn('requests', x.id) : null;
  if (rq && !isPartner()) {
    const isA = assocNames(rq.projectId).has(rq.org);
    S.ui.ptab = isA ? 'orgs' : 'partners'; S.ui.hl = '';
    if (isA) S.ui.openDg = {pid: rq.projectId, key: rq.title + '|' + (rq.due || '')};
    const h = 'project-' + rq.projectId; if (location.hash === '#' + h) render(); else location.hash = h; return;
  }
  if (x.href.startsWith('project-')) {
    const same = location.hash === '#' + x.href && pid && S.ui.ptab === 'calendar';
    if (same && x.task) { render(); return; }
    S.ui.ptab = x.tab; if (x.ph) S.ui.openPh = x.ph; S.ui.hl = x.id || 'tabs';
    if (location.hash === '#' + x.href) render(); else location.hash = x.href;
  } else { if (location.hash === '#' + x.href) render(); else location.hash = x.href; }
}


/* ---------- بطاقة الترحيب عند الدخول: لوحة مصغرة ---------- */
const WL_SKIP = 'pmo-wl-skip';
function welcomeHtml() {
  const me = S.me, t0 = todayStr(), hr = new Date().getHours(), part = isPartner();
  const greet = hr < 12 ? 'صباح الخير' : 'مساء الخير';
  let dline = fmtD(t0); try { dline = (CKF.day ? CKF.day.format(new Date()) : '') + (CKF.h ? ' · ' + CKF.h.format(new Date()) : ''); } catch (e) {}
  const mine = vis('tasks').filter(t => (part || t.assigneeId === me.id) && t.status !== 'done');
  const lateMine = mine.filter(t => t.dueDate && t.dueDate < t0);
  const all = isStaff() && !part;
  const ps = part ? [] : visibleProjects().filter(p => p.status === 'active' && (seesAll() || projAccess(p).includes(me.id)));
  const lateAll = all ? vis('tasks').filter(t => t.status !== 'done' && t.dueDate && t.dueDate < t0) : lateMine;
  const al = part ? [] : alerts();
  const wk = mine.filter(t => t.dueDate && t.dueDate >= t0 && t.dueDate <= addDays(t0, 7));
  const K = (n, l, act, id, warn) => `<button class="wl-k${warn && n ? ' warn' : ''}" data-act="${act}" data-id="${id || ''}"><b>${n}</b><small>${l}</small></button>`;
  const kpis = part
    ? [K(mine.length, 'مهام مفتوحة', 'wl-go', 'ptasks'), K(lateMine.length, 'متأخرة', 'wl-go', 'ptasks', 1), K(wk.length, 'تستحق هذا الأسبوع', 'wl-go', 'calendar'), K(vis('requests').filter(q => q.status !== 'accepted').length, 'تسليمات مطلوبة', 'wl-go', 'deliveries')]
    : [K(ps.length, seesAll() ? 'مشاريع نشطة' : 'مشاريعي النشطة', 'wl-go', 'projects'), K(mine.length, 'مهامي المفتوحة', 'wl-go', 'tasks:mine'), K(lateAll.length, all ? 'مهام متأخرة' : 'مهامي المتأخرة', 'wl-go', 'tasks:late', 1), K(al.length, 'تنبيهات', 'wl-go', 'alerts', 1)];
  const projRows = ps.slice().sort((a, b) => ({red: 0, amber: 1, green: 2}[M(a).rag] ?? 3) - ({red: 0, amber: 1, green: 2}[M(b).rag] ?? 3)).slice(0, 4).map(p => { const m = M(p);
    return `<button class="wl-proj" data-act="wl-go" data-id="project-${esc(p.id)}"><b>${ragDot(m.rag)} ${esc(p.name)}</b>${progBar(m.actual, m.planned)}${ragPill(m.rag)}</button>`; }).join('');
  const nextT = mine.slice().sort((a, b) => String(a.dueDate || '9').localeCompare(String(b.dueDate || '9'))).slice(0, 5).map(t => { const n = t.dueDate ? diffDays(t.dueDate, t0) : null;
    return `<li><button data-act="wl-task" data-id="${esc(t.id)}"><span>${t.milestone ? '<span class="tag gold">معلم</span> ' : ''}${esc(t.title)}</span><small class="${n !== null && n < 0 ? 'c-red' : ''}">${n === null ? 'بلا موعد' : n < 0 ? 'متأخرة ' + -n + ' يوم' : n === 0 ? 'اليوم' : n === 1 ? 'غداً' : 'بعد ' + n + ' يوم'}</small></button></li>`; }).join('');
  const up = part ? [] : upcoming(null, 7).filter(x => x.kind !== 'معلم').slice(0, 4);
  const upRows = up.map(x => { const n = diffDays(x.d, t0); return `<li><button data-act="wl-go" data-id="project-${esc(x.pid)}"><span>${esc(x.kind)}: ${esc(x.t)}</span><small>${n < 0 ? 'متأخر ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}</small></button></li>`; }).join('');
  const topAlert = al[0];
  return `<div class="wl"><div class="wl-hero"><small>${esc(dline)}</small><h3>${greet}، ${esc(me.name || '')} 👋</h3><p>${part ? 'هذه خلاصة مهامك وتسليماتك اليوم' : lateAll.length ? `لديك ${lateAll.length} ${all ? 'مهمة متأخرة في المشاريع' : 'مهمة متأخرة'} تحتاج متابعة` : 'كل شيء يسير وفق الخطة، يوماً موفقاً'}</p></div>
  <div class="wl-kpis">${kpis.join('')}</div>
  ${projRows ? `<div class="wl-sec"><h4>${icon('folder', 'sm')}${seesAll() ? 'المشاريع النشطة (الأكثر حاجة للمتابعة أولاً)' : 'مشاريعي'}</h4>${projRows}</div>` : ''}
  ${nextT ? `<div class="wl-sec"><h4>${icon('check', 'sm')}${part ? 'مهام الجهة القادمة' : 'مهامي القادمة'}</h4><ul class="wl-list">${nextT}</ul></div>` : `<div class="wl-sec"><h4>${icon('check', 'sm')}مهامي</h4><p class="muted" style="margin:0">لا توجد مهام مفتوحة مسندة إليك</p></div>`}
  ${upRows ? `<div class="wl-sec"><h4>${icon('cal', 'sm')}خلال الأيام السبعة القادمة</h4><ul class="wl-list">${upRows}</ul></div>` : ''}
  ${topAlert && !part ? `<div class="wl-sec"><h4>${icon('bell', 'sm')}أهم تنبيه</h4><ul class="wl-list"><li><button data-act="wl-go" data-id="alerts"><span>${esc(topAlert.text || topAlert.t || '')}</span><small>عرض التنبيهات ‹</small></button></li></ul></div>` : ''}
  <div class="wl-foot"><label><input type="checkbox" id="wl-skip"> لا تُظهرها مرة أخرى اليوم</label><button class="btn pri" data-act="wl-close">ابدأ العمل</button></div></div>`;
}
function wlClose() { try { if ($('#wl-skip')?.checked) localStorage.setItem(WL_SKIP, S.me.id + '_' + todayStr()); } catch (e) {} closeModal(); }
function maybeWelcome() {
  if (!S.me || !S.ready || !['pmo', 'pm', 'exec', 'member', 'partner', 'assoc', 'consultant'].includes(role())) return;
  const k = 'pmo-wl-' + S.me.id;
  try { if (sessionStorage.getItem(k) || localStorage.getItem(WL_SKIP) === S.me.id + '_' + todayStr()) return; } catch (e) {}
  const t0 = Date.now();
  (function wait() {
    if ($('#modal-root').innerHTML) return;
    if (!S.data.projects.length && Date.now() - t0 < 5000) return setTimeout(wait, 400);
    try { sessionStorage.setItem(k, '1'); } catch (e) {}
    openModal(welcomeHtml(), null);
    const b = $('#modal-root [data-act="wl-close"]'); if (b) b.focus();
  })();
}

/* ---------- المنافسات: وحدة tenders.js تُحمَّل عند الطلب ---------- */
const TN_DATA = CFG.tendersData || 'https://raw.githubusercontent.com/Aboagab2010/contracta-landing2/tenders-data/';
const TN_ACTIVE = ['watch', 'study', 'prep', 'submitted'];
let tnP = null, tnCache = {sig: '', arr: [], psig: '', pref: null};
function loadTN() {
  if (window.TN) return Promise.resolve();
  if (!tnP) tnP = new Promise((res, rej) => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'tenders.css?v=' + APP_VERSION; document.head.appendChild(l);
    const sc = document.createElement('script'); sc.src = 'tenders.js?v=' + APP_VERSION; sc.onload = res; sc.onerror = () => { tnP = null; rej(new Error('tn')); }; document.head.appendChild(sc);
  });
  return tnP;
}
function tendersView() {
  if (!window.TN) loadTN().then(() => { if (route().v === 'tenders') render(); }).catch(() => { const el = $('#tn-host'); if (el) el.innerHTML = empty('تعذّر تحميل وحدة المنافسات. تحقق من الاتصال وحدّث الصفحة.'); });
  return `<div id="tn-host">${window.TN ? '' : '<div class="head"><div><h1>المنافسات الحكومية</h1><p>جارٍ التحميل…</p></div></div>'}</div>`;
}
/* هوية رسائل البريد: ألوان وشعار الثيم الذي يراه المستخدم (أو هوية المنصة) */
async function tnBrand() {
  const t = activeTheme();
  let src = '';
  if (t) src = t.logoDark || (t.logo ? (logoMode(t) === 'white' ? await Promise.resolve(lightLogo(t.logo)).catch(() => '') || t.logo : t.logo) : '');
  else src = LOGO_L || CFG.logo || '';
  let logo = src ? await logoData(src, 360) : '';
  if (logo.length > 180000) logo = await logoData(src, 220);
  const b = {name: t ? (t.name || '') : (CFG.orgName || ''), side: t && t.side || '#17345e', accent: t && t.accent || '#b19452', logo: logo.length <= 180000 ? logo : ''};
  let h = 0; const str = b.side + b.accent + b.logo; for (let i = 0; i < str.length; i += 7) h = (h * 31 + str.charCodeAt(i)) | 0;
  b.h = String(h >>> 0);
  return b;
}
function tnApi() {
  const r = role(), staff = ['pmo', 'pm', 'consultant'].includes(r), tracks = S.data.tendertrack || [];
  // نمرر نسخة جديدة من القائمة فقط عند تغيّر المتابعات، لتعيد الوحدة رسم ما يتأثر بها وحده
  const sig = tracks.map(x => x.id + '|' + (x.updatedAt || '') + '|' + x.status + '|' + (x.notes || []).length).sort().join(',');
  if (sig !== tnCache.sig) { tnCache.sig = sig; tnCache.arr = tracks.slice(); }
  const pr = (S.data.tprefs || [])[0] || null, psig = pr ? JSON.stringify(pr) : '';
  if (psig !== tnCache.psig) { tnCache.psig = psig; tnCache.pref = pr; }
  const ids = visibleIds();
  const orgs = staff ? S.data.orgs.filter(o => o.name && ids.has(o.projectId) && o.stage !== 'excluded').map(o => ({id: o.id, name: o.name, projectId: o.projectId, projectName: (proj(o.projectId) || {}).name || ''})).sort((a, b) => a.name.localeCompare(b.name, 'ar')) : [];
  const users = staff ? S.data.users.filter(u => ['pmo', 'pm', 'consultant', 'member'].includes(u.role)).map(u => ({id: u.id, name: u.name || u.email || ''})).sort((a, b) => a.name.localeCompare(b.name, 'ar')) : [];
  const teamIds = () => S.data.users.filter(u => ['pmo', 'pm', 'consultant'].includes(u.role)).map(u => u.id);
  return {
    me: {id: S.me.id, name: S.me.name || '', email: S.me.email || '', org: myOrg(), orgRef: S.me.orgRef || '', projectId: S.me.projectId || ''},
    role: r, isPMO: isPMO(), isAssoc: isAssoc(), dataBase: TN_DATA, brand: tnBrand, orgs, users, tracks: tnCache.arr, prefs: tnCache.pref,
    accessFor: sc => { const p = sc.projectId && proj(sc.projectId); return [...new Set([...(p ? projAccess(p) : sc.org ? [] : teamIds()), S.me.id])]; },
    saveTrack: (id, data, isNew, change) => run(() => isNew ? B().put('tendertrack', id, data) : B().update('tendertrack', id, data), isNew ? 'بدأت متابعة المنافسة' : change ? 'تغيّرت الحالة: ' + change : 'حُفظت المتابعة'),
    delTrack: id => run(() => B().remove('tendertrack', id), 'أُلغيت المتابعة'),
    savePrefs: async (obj, kind) => { const cur = {...(tnCache.pref || {})}; delete cur.id; const keep = {lastSentAt: cur.lastSentAt || null, log: cur.log || [], lastDigest: cur.lastDigest || null, awSeen: cur.awSeen || null, brandImg: cur.brandImg || null, tgChat: cur.tgChat || null, tgName: cur.tgName || null, tgAt: cur.tgAt || null, tgCode: cur.tgCode || null, tgCodeAt: cur.tgCodeAt || null};
      try { obj = {...obj, brand: await tnBrand()}; } catch (e) { console.warn('brand', e); }
      const fq = {instant: 'عند نشر منافسات مطابقة', daily: 'يومياً', weekly: 'أسبوعياً'}[obj.freq] || 'يومياً';
      return run(() => B().put('tprefs', S.me.id, {...keep, testAt: cur.testAt || null, ...obj}), kind === 'test' ? 'طُلبت رسالة تجريبية، وتصلك خلال 15 دقيقة تقريباً' : kind === 'tg' ? 'افتح البوت في تليجرام واضغط «Start» لإكمال الربط' : kind === 'tgoff' ? 'أُلغي ربط تليجرام' : obj.enabled ? (obj.emailOn === false && !(cur.tgChat && obj.tgOn !== false) ? 'حُفظت التفضيلات (البريد متوقف، والإشعارات داخل المنصة فقط)' : `حُفظت التفضيلات وستصلك التنبيهات ${fq}`) : 'حُفظت التفضيلات (التنبيهات متوقفة)'); },
    onSeen: () => { S.tnNew = 0; render(); },
    newProject: preset => saveProject(null, preset),
    confirm: (t, ok) => confirmBox(t, ok), toast
  };
}
/* عدّاد المنافسات الجديدة المطابقة لتفضيلات المستخدم (داخل المنصة) */
function tnNewTick() {
  if (!canTenders()) return;
  const pr = (S.data.tprefs || [])[0]; if (!pr || !pr.enabled || pr.inApp === false) { if (S.tnNew) S.tnNew = 0; return; }
  const sig = JSON.stringify([pr.filters, pr.kw, pr.minDays, pr.valMin, pr.valMax, pr.inApp]);
  if (tnNewTick.sig === sig && Date.now() - (tnNewTick.t || 0) < 30 * 60e3) return;
  tnNewTick.sig = sig; tnNewTick.t = Date.now();
  setTimeout(() => loadTN().then(() => window.TN.countNew(tnApi())).then(n => { if (n !== (S.tnNew || 0)) { S.tnNew = n; render(); } }).catch(() => {}), route().v === 'tenders' ? 0 : 3500);
}
function tnMount() {
  const host = $('#tn-host'); if (!host || !window.TN) return;
  window.TN.mount(host, tnApi());
  if (S.ui.tnTab) { window.TN.setTab(S.ui.tnTab); S.ui.tnTab = ''; }
}
/* مواعيد المنافسات المتابعة في تقويم المنصة */
function tenderCal(out, pid) {
  if (!canTenders()) return;
  (S.data.tendertrack || []).filter(x => TN_ACTIVE.includes(x.status) && x.d && (!pid || x.projectId === pid)).forEach(x => {
    const d = localDate(x.d.length > 16 ? x.d : x.d + ':00+03:00');
    out.push({d, k: 'tender', t: 'آخر موعد: ' + x.t, sub: (x.org || 'الفريق') + ' · ' + x.a, href: 'tenders', tab: 'board', id: x.id, pid: x.projectId || ''});
  });
}

/* ---------- البوابة المعرفية: أرشيف ملفات Google Drive قابل للبحث ---------- */
const KB_FOLDER = 'https://drive.google.com/drive/folders/1xRnAKXa7TLX12knqsTLew-KbUP3GBAlu';
let kbP = null;
function loadKb() {
  if (window.KB) return Promise.resolve();
  if (!kbP) kbP = new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'kb.js?v=' + APP_VERSION; sc.onload = res; sc.onerror = () => { kbP = null; rej(new Error('kb')); }; document.head.appendChild(sc); });
  return kbP;
}
const KBT = {pdf: ['PDF', 'pdf'], doc: ['Word', 'doc'], docx: ['Word', 'doc'], xls: ['Excel', 'xls'], xlsx: ['Excel', 'xls'], xlsm: ['Excel', 'xls'], xltx: ['Excel', 'xls'], csv: ['Excel', 'xls'], ppt: ['PowerPoint', 'ppt'], pptx: ['PowerPoint', 'ppt'], jpg: ['صورة', 'img'], jpeg: ['صورة', 'img'], png: ['صورة', 'img']};
const kbType = x => (KBT[x.x] || [String(x.x || '').toUpperCase() || 'ملف', 'oth']);
const kbView1 = id => 'https://drive.google.com/file/d/' + id + '/view';
const kbDl = id => 'https://drive.google.com/uc?export=download&id=' + id;
const kbSize = b => !b ? '—' : b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' ك.ب' : (b / 1048576).toFixed(b < 10485760 ? 1 : 0) + ' م.ب';
const kbNorm = v => String(v || '').toLowerCase().replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[_\-–—.()،,]/g, ' ').replace(/\s+/g, ' ').trim();
const kbFavKey = () => 'pmo-kbfav-' + (S.me ? S.me.id : '');
function kbFavs() {
  let l = []; try { l = JSON.parse(localStorage.getItem(kbFavKey()) || '[]'); } catch (e) {}
  return new Set([...(Array.isArray(S.me && S.me.kbFav) ? S.me.kbFav : []), ...l]);
}
function kbToggleFav(id) {
  const f = kbFavs(); f.has(id) ? f.delete(id) : f.add(id); const arr = [...f];
  try { localStorage.setItem(kbFavKey(), JSON.stringify(arr)); } catch (e) {}
  if (S.me) { S.me.kbFav = arr; B().update('users', S.me.id, {kbFav: arr}).catch(() => {}); }
  return f.has(id);
}
function kbView() {
  if (!window.KB) {
    loadKb().then(() => { if (route().v === 'kb') render(); }).catch(() => { const el = $('#kb-res'); if (el) el.innerHTML = empty('تعذّر تحميل البوابة المعرفية. تحقق من الاتصال وحدّث الصفحة.'); });
    return `<div class="head"><div><h1>البوابة المعرفية</h1><p>جارٍ تحميل الأرشيف…</p></div></div><section class="panel" id="kb-res"><p class="muted">جارٍ تحميل فهرس المستندات…</p></section>`;
  }
  const u = S.ui.kb = S.ui.kb || {q: '', c: '', t: '', sort: 'name', fav: false};
  const favs = kbFavs(), types = [...new Set(KB.map(x => kbType(x)[0]))];
  const cnt = KB_CATS.map((c, i) => KB.filter(x => x.c === i).length);
  return `<div class="head"><div><h1>${icon('book')} البوابة المعرفية</h1><p>أرشيف معرفي يضم ${KB.length} مستنداً في إدارة المشاريع ومكاتبها والتخطيط والتقييم والإسناد الحكومي. ابحث، اطّلع، أو نزّل مباشرة.</p></div>
  <div class="tools"><a class="btn" href="${KB_FOLDER}" target="_blank" rel="noopener">${icon('link', 'sm')}المجلد في Google Drive</a></div></div>
  <section class="panel kb-bar">
    <label class="kb-search">${icon('search')}<input id="kb-q" type="search" placeholder="ابحث باسم المستند أو موضوعه… (مثال: مخاطر، جانت، PMO، العرض الفني)" value="${esc(u.q)}" autocomplete="off" aria-label="بحث في البوابة المعرفية"><kbd>/</kbd></label>
    <div class="kb-filters">
      <select id="kb-t" aria-label="النوع"><option value="">كل الأنواع</option>${types.map(t => `<option${u.t === t ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select>
      <select id="kb-sort" aria-label="الترتيب"><option value="name"${u.sort === 'name' ? ' selected' : ''}>ترتيب: الاسم</option><option value="new"${u.sort === 'new' ? ' selected' : ''}>الأحدث</option><option value="big"${u.sort === 'big' ? ' selected' : ''}>الأكبر حجماً</option><option value="small"${u.sort === 'small' ? ' selected' : ''}>الأصغر حجماً</option></select>
      <button class="btn kb-favbtn${u.fav ? ' on' : ''}" id="kb-fav" aria-pressed="${u.fav}">${icon('star', 'sm')}المفضلة <b id="kb-favn">${favs.size}</b></button>
    </div>
    <div class="kb-cats" role="group" aria-label="التخصص"><button class="${u.c === '' ? 'on' : ''}" data-kbc="">الكل <small>${KB.length}</small></button>${KB_CATS.map((c, i) => `<button class="${u.c === String(i) ? 'on' : ''}" data-kbc="${i}"><i class="kbc kbc-${i}"></i>${esc(c)} <small>${cnt[i]}</small></button>`).join('')}</div>
  </section>
  <section class="panel kb-panel"><div id="kb-res" aria-live="polite">${kbResults()}</div></section>`;
}
function kbFilter() {
  const u = S.ui.kb, favs = kbFavs(), q = kbNorm(u.q), words = q ? q.split(' ') : [];
  let l = KB.filter(x => (u.c === '' || String(x.c) === u.c) && (!u.t || kbType(x)[0] === u.t) && (!u.fav || favs.has(x.id)));
  if (words.length) l = l.map(x => { const t = kbNorm(x.t), d = kbNorm(x.d + ' ' + KB_CATS[x.c] + ' ' + x.f); let sc = 0; for (const w of words) { if (t.includes(w)) sc += 3; else if (d.includes(w)) sc += 1; else return null; } return [x, sc]; }).filter(Boolean).sort((a, b) => b[1] - a[1]).map(a => a[0]);
  else l = l.slice().sort(u.sort === 'new' ? (a, b) => String(b.m).localeCompare(String(a.m)) : u.sort === 'big' ? (a, b) => b.s - a.s : u.sort === 'small' ? (a, b) => a.s - b.s : (a, b) => a.t.localeCompare(b.t, 'ar'));
  return l;
}
function kbMark(t) {
  const q = (S.ui.kb.q || '').trim(); if (!q) return esc(t);
  const ws = q.split(/\s+/).filter(w => w.length > 1).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return ws.length ? esc(t).replace(new RegExp('(' + ws.join('|') + ')', 'gi'), '<mark>$1</mark>') : esc(t);
}
function kbResults() {
  const l = kbFilter(), favs = kbFavs(), u = S.ui.kb;
  if (!l.length) return empty(u.fav && !favs.size ? 'لم تضف مستندات إلى المفضلة بعد. اضغط ☆ بجانب أي مستند لإضافته.' : 'لا توجد مستندات مطابقة. جرّب كلمة أخرى أو تخصصاً آخر.');
  return `<p class="muted kb-count">عرض ${l.length} من ${KB.length} مستنداً</p>
  <div class="scroll"><table class="stack kb-tbl"><thead><tr><th class="kb-fc"><span class="sr">المفضلة</span></th><th>اسم المستند</th><th>التخصص</th><th>النوع</th><th>الحجم</th><th class="kb-ac">اطلاع</th><th class="kb-ac">تحميل</th></tr></thead><tbody>
  ${l.map(x => { const [tl, tc] = kbType(x), f = favs.has(x.id); return `<tr>
  <td class="kb-fc"><button class="kb-star${f ? ' on' : ''}" data-kbfav="${esc(x.id)}" aria-pressed="${f}" aria-label="${f ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}" title="${f ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}">${icon('star', 'sm')}</button></td>
  <td data-l="المستند"><button class="kb-name" data-kbopen="${esc(x.id)}">${kbMark(x.t)}</button></td>
  <td data-l="التخصص"><span class="kb-cat"><i class="kbc kbc-${x.c}"></i>${esc(KB_CATS[x.c])}</span></td>
  <td data-l="النوع"><span class="kb-type t-${tc}">${esc(tl)}</span></td>
  <td data-l="الحجم" class="n">${kbSize(x.s)}</td>
  <td class="kb-ac"><a class="btn sm kb-ico" href="${kbView1(x.id)}" target="_blank" rel="noopener" title="اطلاع" aria-label="اطلاع على ${esc(x.t)}">${icon('eye', 'sm')}<span>اطلاع</span></a></td>
  <td class="kb-ac"><a class="btn sm kb-ico" href="${kbDl(x.id)}" data-kbdl="${esc(x.id)}" title="تحميل مباشر" aria-label="تحميل ${esc(x.t)}">${icon('download', 'sm')}<span>تحميل</span></a></td></tr>`; }).join('')}
  </tbody></table></div>`;
}
/* تحميل في الخلفية عبر إطار مخفي: لا يفتح نافذة ولا يغادر المنصة */
function kbDownload(id) {
  const x = KB.find(k => k.id === id);
  let f = $('#kb-dlf'); if (f) f.remove();
  f = document.createElement('iframe'); f.id = 'kb-dlf'; f.hidden = true; f.setAttribute('aria-hidden', 'true'); f.src = kbDl(id);
  document.body.appendChild(f);
  toast('بدأ تحميل «' + (x ? x.t : 'الملف') + '»' + (x && x.s > 15728640 ? '، قد يستغرق لحظات' : ''));
}
function kbRefresh() { const el = $('#kb-res'); if (el) el.innerHTML = kbResults(); const n = $('#kb-favn'); if (n) n.textContent = kbFavs().size; }
function kbCard(id) {
  const x = KB.find(k => k.id === id); if (!x) return;
  const [tl, tc] = kbType(x), f = kbFavs().has(id), canPrev = true;
  openModal(`<div class="kb-card"><div class="kb-chead"><span class="kb-type big t-${tc}">${esc(tl)}</span><div><h3>${esc(x.t)}</h3><span class="kb-cat"><i class="kbc kbc-${x.c}"></i>${esc(KB_CATS[x.c])}</span></div></div>
  <p class="kb-desc">${esc(x.d)}</p>
  <dl class="info kb-info"><div><dt>اسم الملف</dt><dd>${esc(x.f)}</dd></div><div><dt>النوع</dt><dd>${esc(tl)} (.${esc(x.x)})</dd></div><div><dt>الحجم</dt><dd>${kbSize(x.s)}</dd></div>${x.m ? `<div><dt>آخر تحديث</dt><dd>${fmtD(x.m)}</dd></div>` : ''}</dl>
  <div id="kb-prev"></div>
  <div class="mact kb-act"><a class="btn pri" href="${kbView1(x.id)}" target="_blank" rel="noopener">${icon('eye', 'sm')}اطلاع</a><a class="btn" href="${kbDl(x.id)}" data-kbdl="${esc(x.id)}">${icon('download', 'sm')}تحميل مباشر</a>${canPrev ? `<button class="btn" id="kb-pv">معاينة هنا</button>` : ''}<button class="btn kb-favbtn${f ? ' on' : ''}" id="kb-cfav" aria-pressed="${f}">${icon('star', 'sm')}${f ? 'في المفضلة' : 'أضف للمفضلة'}</button><button class="btn" id="kb-copy">نسخ الرابط</button><button class="btn" data-close>إغلاق</button></div></div>`, null, true);
  $('#kb-cfav').onclick = () => { const on = kbToggleFav(id); $('#kb-cfav').classList.toggle('on', on); $('#kb-cfav').setAttribute('aria-pressed', on); $('#kb-cfav').innerHTML = icon('star', 'sm') + (on ? 'في المفضلة' : 'أضف للمفضلة'); kbRefresh(); toast(on ? 'أُضيف إلى المفضلة' : 'أُزيل من المفضلة'); };
  $('#kb-copy').onclick = () => { navigator.clipboard?.writeText(kbView1(id)).then(() => toast('نُسخ رابط المستند'), () => toast('تعذّر النسخ', 'err')); };
  const pv = $('#kb-pv'); if (pv) pv.onclick = () => { $('#kb-prev').innerHTML = `<iframe class="kb-frame" src="https://drive.google.com/file/d/${encodeURIComponent(id)}/preview" title="معاينة ${esc(x.t)}" loading="lazy" allow="autoplay"></iframe>`; pv.remove(); };
}
document.addEventListener('input', e => { const t = e.target; if (t.id !== 'ch-in') return; const f = t.closest('form'); S.ui.cdraft = S.ui.cdraft || {}; S.ui.cdraft[chatKey(f.dataset.pid, f.dataset.org)] = t.value; t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 180) + 'px'; });
document.addEventListener('keydown', e => { if (e.target.id === 'ch-in' && e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.target.form.requestSubmit(); } });
document.addEventListener('input', e => { if (e.target.id === 'kb-q' && S.ui.kb) { S.ui.kb.q = e.target.value; kbRefresh(); } });
document.addEventListener('change', e => { if (!S.ui.kb) return; if (e.target.id === 'kb-t') { S.ui.kb.t = e.target.value; kbRefresh(); } if (e.target.id === 'kb-sort') { S.ui.kb.sort = e.target.value; kbRefresh(); } });
document.addEventListener('click', e => {
  const dl = e.target.closest('[data-kbdl]'); if (dl && window.KB) { e.preventDefault(); return kbDownload(dl.dataset.kbdl); }
  const t = e.target.closest('[data-kbopen],[data-kbfav],[data-kbc],#kb-fav'); if (!t || !window.KB) return;
  if (t.dataset.kbopen) return kbCard(t.dataset.kbopen);
  if (t.dataset.kbfav) { const on = kbToggleFav(t.dataset.kbfav); t.classList.toggle('on', on); t.setAttribute('aria-pressed', on); const n = $('#kb-favn'); if (n) n.textContent = kbFavs().size; if (S.ui.kb.fav && !on) kbRefresh(); return; }
  if (t.id === 'kb-fav') { S.ui.kb.fav = !S.ui.kb.fav; t.classList.toggle('on', S.ui.kb.fav); t.setAttribute('aria-pressed', S.ui.kb.fav); return kbRefresh(); }
  if ('kbc' in t.dataset) { S.ui.kb.c = t.dataset.kbc; $$('.kb-cats button').forEach(b => b.classList.toggle('on', b === t)); kbRefresh(); }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('tr[data-act][tabindex], div[data-act][tabindex], article[data-pcard]:not(.open)')) { e.preventDefault(); e.target.click(); } });
document.addEventListener('click', e => { const a = e.target.closest('[data-apread]'); if (a && isAssoc() && !(apProg().read || []).includes(a.dataset.apread)) { apMarkRead(a.dataset.apread); setTimeout(render, 300); } });
document.addEventListener('keydown', e => { if (e.key === '/' && route().v === 'kb' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#kb-q')?.focus(); } });

/* =====================================================================
   بوابة الجمعيات: تجربة تعليمية ومتابعة (دخول خاص، تقدم، مؤشرات، تعلّم، شارات، شهادة، استبيان، إعلانات)
   ===================================================================== */
const AP_REDUCE = () => reduceMotion();
const apLink = pid => location.href.split('#')[0].split('?')[0] + '#assoc-' + pid;
/* مكتبة التعلّم: مواد كل مرحلة من البوابة المعرفية (بالعنوان) */
const AP_LEARN = {
  accepted: ['نبذة عن ورش تمكين الجمعيات في الإسناد الحكومي', 'تقييم جاهزية المنظمات غير الربحية للإسناد (PDF)', 'تعميم الوزير بشأن الإسناد الحكومي', 'خطوات دخول الجمعيات المنافسات الحكومية - مداد'],
  foundation: ['حقيبة الإسناد الحكومي - م. يوسف الشهراني', 'نظام المنافسات مربوطاً باللائحة التنفيذية', 'ورشة نظام المنافسات وتحليل كراسة الشروط', 'مراحل المنافسة الحكومية - مداد', 'حقيبة المتدرب - أخصائي مشاريع الإسناد الحكومي'],
  enablement: ['المعيار الوظيفي لأخصائي مشاريع الإسناد الحكومي', 'الدليل الإجرائي لتأسيس وحدة تنمية الموارد المالية في الجمعيات الأهلية', 'تجربة المودة في الإسناد الحكومي والاستثمار الاجتماعي', 'المهارات المالية في إعداد الموازنات للمناقصات', 'قرار شراء المناقصة وأسلوب التسعير'],
  application: ['الدليل الإرشادي لبناء العرض الفني والمالي', 'نموذج العرض الفني', 'نموذج تحليل التكاليف', 'معايير تقييم العروض - مداد', 'ورشة إعداد العروض الفنية والمالية - عبدالمحسن المجحم'],
  graduated: ['حقيبة الإسناد الحكومي المطورة - سفراء الإسناد', 'تنمية الموارد المالية للجمعيات من المناقصات']
};
const AP_STAGES = ['accepted', 'foundation', 'enablement', 'application', 'graduated'];
const apDocs = st => window.KB ? (AP_LEARN[st] || []).map(t => KB.find(k => k.t.normalize('NFC') === t.normalize('NFC'))).filter(Boolean) : [];
const apProg = () => (S.data.assocprog || []).find(x => x.id === S.me.id) || {read: [], seen: []};
async function apSaveProg(patch) {
  const p = proj(S.me.projectId), cur = apProg();
  const rec = {projectId: S.me.projectId || '', org: myOrg() || '', access: p ? projAccess(p) : [], read: cur.read || [], seen: cur.seen || [], ...patch, updatedAt: nowISO()};
  const i = (S.data.assocprog = S.data.assocprog || []).findIndex(x => x.id === S.me.id);
  if (i >= 0) S.data.assocprog[i] = {...S.data.assocprog[i], ...rec}; else S.data.assocprog.push({id: S.me.id, ...rec});
  try { await B().set('assocprog', S.me.id, rec); } catch (e) { console.warn('assocprog', e); }
}
function apMarkRead(id, on = true) {
  const r = new Set(apProg().read || []); on ? r.add(id) : r.delete(id);
  apSaveProg({read: [...r]});
}

/* ---------- البيانات المحسوبة ---------- */
function apState() {
  const o = vis('orgs')[0] || null, p = proj(S.me.projectId) || visibleProjects()[0] || null, t0 = todayStr();
  const r = o ? rank(o) : 0, excluded = o && o.stage === 'excluded';
  const att = o ? (o.attN ? {n: +o.attN, a: +o.attA, pct: +o.attA / +o.attN * 100} : (S.mode === 'demo' ? orgAtt(o) : null)) : null;
  const reqs = vis('requests'), subs = vis('submissions');
  const accReq = reqs.filter(q => reqSt(q) === 'accepted').length;
  const prog = apProg(), read = new Set(prog.read || []);
  const upTo = AP_STAGES.filter(st => ORDER.indexOf(st) <= Math.max(r, 1));
  const ldocs = upTo.flatMap(apDocs), lread = ldocs.filter(d => read.has(d.id)).length;
  const sched = p ? scheduleOf(p.id) : [];
  const upcoming = sched.filter(e => e.status === 'planned' && e.date >= t0 && rank({stage: e.minStage || 'accepted'}) <= Math.max(r, 1));
  const fb = (S.data.feedback || []).filter(f => f.uid === S.me.id || (o && f.org === o.name));
  // التقييم للفعاليات التي حضرتها الجمعية فقط (حسب سجل الحضور المحفوظ في ملفها)
  const went = new Set(o ? (S.mode === 'demo' ? attLogOf(o, S.data.events) : (o.attLog || [])).filter(x => x.p).map(x => x.id) : []);
  const surveys = sched.filter(e => e.status === 'done' && went.has(e.id) && e.date && e.date <= t0 && diffDays(t0, e.date) <= 45 && !fb.some(f => f.eventId === e.id));
  const ann = (S.data.announcements || []).filter(a => a.projectId === (p && p.id) && (!a.stage || a.stage === (o && o.stage))).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.createdAt).localeCompare(String(a.createdAt)));
  const stagePart = excluded ? 0 : Math.min(1, Math.max(0, r) / 5);
  const parts = [
    {k: 'stage', l: 'التقدم في المراحل', v: stagePart, w: 50},
    {k: 'del', l: 'التسليمات المقبولة', v: reqs.length ? accReq / reqs.length : 0, w: 20, na: !reqs.length},
    {k: 'learn', l: 'مكتبة التعلّم', v: ldocs.length ? lread / ldocs.length : 0, w: 15, na: !ldocs.length},
    {k: 'att', l: 'الحضور', v: att && att.n ? Math.min(1, att.pct / 100) : 0, w: 15, na: !(att && att.n)}
  ];
  const wsum = parts.filter(x => !x.na).reduce((s, x) => s + x.w, 0) || 1;
  const overall = Math.round(parts.filter(x => !x.na).reduce((s, x) => s + x.v * x.w, 0) / wsum * 100);
  return {o, p, r, excluded, att, reqs, subs, accReq, read, ldocs, lread, sched, upcoming, surveys, ann, fb, overall, parts, t0};
}
/* الشارات تُحسب من البيانات نفسها، فلا تحتاج من يمنحها يدوياً */
function apBadges(s) {
  const o = s.o || {}, stDocs = AP_STAGES.filter(st => ORDER.indexOf(st) <= Math.max(s.r, 1)).some(st => { const d = apDocs(st); return d.length && d.every(x => s.read.has(x.id)); });
  return [
    {id: 'start', t: 'انطلاقة', d: 'قُبلت الجمعية في البرنامج', ic: 'flag', on: s.r >= 1},
    {id: 'first-sub', t: 'أول تسليم', d: 'رفعتم أول ملف في البوابة', ic: 'upload', on: s.subs.length > 0},
    {id: 'accepted-sub', t: 'تسليم معتمد', d: 'قُبل أحد تسليماتكم', ic: 'check', on: s.subs.some(x => x.status === 'accepted')},
    {id: 'reader', t: 'قارئ نهم', d: 'أنهيتم 5 مواد من مكتبة التعلّم', ic: 'book', on: s.read.size >= 5},
    {id: 'stage-learn', t: 'مكتبة مكتملة', d: 'أنهيتم كل مواد إحدى المراحل', ic: 'star', on: stDocs},
    {id: 'att', t: 'حضور مثالي', d: `نسبة حضور ${ATT_MIN()}% فأكثر`, ic: 'users', on: !!(s.att && s.att.n && s.att.pct >= ATT_MIN())},
    {id: 'voice', t: 'صوت مسموع', d: 'قيّمتم 3 ورش', ic: 'megaphone', on: s.fb.length >= 3},
    {id: 'foundation', t: 'المؤسِّس', d: 'اجتزتم التأسيس المعرفي', ic: 'medal', on: s.r >= 3},
    {id: 'enablement', t: 'الممكَّن', d: 'اجتزتم البناء والتمكين', ic: 'medal', on: s.r >= 4},
    {id: 'offer', t: 'صاحب عرض', d: 'قدّمتم عرضاً عبر منصة اعتماد', ic: 'report', on: !!o.offerSubmitted},
    {id: 'award', t: 'ترسية', d: 'حصلتم على ترسية منافسة', ic: 'medal', on: !!o.awarded},
    {id: 'graduated', t: 'خرّيج المسرعة', d: 'أتممتم البرنامج بنجاح', ic: 'medal', on: s.r >= 5}
  ];
}
/* «خطوتك التالية»: أهم شيء واحد مطلوب الآن */
function apNext(s) {
  const t0 = s.t0, ret = s.subs.find(x => x.status === 'returned');
  if (s.excluded) return {lv: 'red', t: 'تواصلوا مع مدير البرنامج', d: 'الجمعية خارج المسار حالياً.', b: ''};
  if (ret) return {lv: 'red', t: 'أعيدوا رفع: ' + ret.title, d: ret.reviewNote ? 'ملاحظة المراجع: ' + ret.reviewNote : 'أُعيد التسليم للتعديل.', b: `<button class="btn pri" data-act="submit"${ret.targetCol === 'requests' ? ` data-col="requests" data-id="${esc(ret.targetId)}"` : ''}>إعادة الرفع</button>`};
  const open = s.reqs.filter(q => !['accepted', 'submitted'].includes(reqSt(q))).sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const late = open.find(q => q.due && q.due < t0);
  if (late) return {lv: 'red', t: 'تسليم متأخر: ' + late.title, d: `كان موعده ${fmtD(late.due)} (متأخر ${diffDays(t0, late.due)} يوم).`, b: `<button class="btn pri" data-act="submit" data-col="requests" data-id="${esc(late.id)}">رفع الآن</button>`};
  const ev = s.upcoming[0];
  if (ev && diffDays(ev.date, t0) <= 2) return {lv: 'amber', t: (diffDays(ev.date, t0) === 0 ? 'اليوم: ' : diffDays(ev.date, t0) === 1 ? 'غداً: ' : 'بعد يومين: ') + ev.title, d: [ev.time ? 'الساعة ' + ev.time : '', ev.location || '', ev.presenter ? 'يقدمها ' + ev.presenter : ''].filter(Boolean).join(' · ') || 'استعدوا للحضور.', b: `<button class="btn pri" data-act="ap-ics" data-id="${esc(ev.id)}">${icon('cal', 'sm')}أضف للتقويم</button>${ev.link ? `<a class="btn" href="${esc(ev.link)}" target="_blank" rel="noopener">رابط الحضور</a>` : ''}`};
  if (open[0]) return {lv: 'amber', t: 'التسليم القادم: ' + open[0].title, d: open[0].due ? `موعده ${fmtD(open[0].due)} (بعد ${diffDays(open[0].due, t0)} يوم).` : 'بلا موعد محدد.', b: `<button class="btn pri" data-act="submit" data-col="requests" data-id="${esc(open[0].id)}">رفع التسليم</button>`};
  if (s.surveys[0]) return {lv: 'blue', t: 'قيّموا ورشة: ' + s.surveys[0].title, d: 'رأيكم يطوّر البرنامج، ويستغرق دقيقة واحدة.', b: `<button class="btn pri" data-act="ap-survey" data-id="${esc(s.surveys[0].id)}">${icon('star', 'sm')}قيّم الآن</button>`};
  const cur = ORDER[Math.max(1, s.r)], unread = apDocs(cur).find(d => !s.read.has(d.id));
  if (unread) return {lv: 'blue', t: 'اقرأ: ' + unread.t, d: 'من مكتبة مرحلة «' + OST[cur] + '».', b: `<button class="btn pri" data-act="ap-doc" data-id="${esc(unread.id)}">${icon('book', 'sm')}ابدأ القراءة</button>`};
  if (ev) return {lv: 'green', t: 'لا شيء مطلوب الآن', d: `أقرب فعالية: ${ev.title} في ${fmtD(ev.date)}.`, b: `<button class="btn" data-act="ap-ics" data-id="${esc(ev.id)}">${icon('cal', 'sm')}أضف للتقويم</button>`};
  return {lv: 'green', t: 'أنتم على المسار', d: 'لا توجد مهام أو تسليمات مطلوبة الآن.', b: ''};
}

/* ---------- عناصر بصرية ---------- */
function apRing(pct, size = 148, stroke = 11) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
  return `<div class="ap-ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 ${size} ${size}" aria-hidden="true"><defs><linearGradient id="apRingG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--gold)"/><stop offset="1" stop-color="var(--gold2, #e8c98a)"/></linearGradient></defs><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="bg" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="fg" stroke-width="${stroke}" stroke-dasharray="${c.toFixed(1)}" style="stroke-dashoffset:${off.toFixed(1)}" data-from="${c.toFixed(1)}"/></svg><b><span data-count="${pct}">${pct}</span>%</b></div>`;
}
const apBar = (v, cls = '') => `<span class="ap-bar ${cls}"><i data-w="${Math.round(v * 100)}" style="transform:scaleX(${v})"></i></span>`;
/* تشغيل الحركات بعد الرسم: الحالة النهائية مكتوبة في HTML، والحركة تبدأ من الصفر */
function apAnimate(root) {
  if (AP_REDUCE()) return;
  $$('.ap-ring .fg', root).forEach(c => { const fin = c.style.strokeDashoffset; c.style.transition = 'none'; c.style.strokeDashoffset = c.dataset.from; c.getBoundingClientRect(); requestAnimationFrame(() => { c.style.transition = ''; c.style.strokeDashoffset = fin; }); });
  $$('.ap-bar i[data-w], .ap-journey .line i, .ap-tk-prog i', root).forEach(i => { const fin = i.style.transform; i.style.transition = 'none'; i.style.transform = 'scaleX(0)'; i.getBoundingClientRect(); requestAnimationFrame(() => requestAnimationFrame(() => { i.style.transition = ''; i.style.transform = fin; })); });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { apCount(e.target); io.unobserve(e.target); } }), {threshold: .4}) : null;
  $$('[data-count]', root).forEach(el => io ? io.observe(el) : apCount(el));
}
function apCount(el) {
  const to = +el.dataset.count || 0, t0 = performance.now(), dur = 900, ease = t => 1 - Math.pow(1 - t, 3);
  (function step(now) { const p = Math.min(1, (now - t0) / dur); el.textContent = Math.round(to * ease(p)).toLocaleString('en'); if (p < 1) requestAnimationFrame(step); })(t0);
}
function apCountdown(e) {
  const d = new Date(e.date + 'T' + (/^\d{1,2}:\d{2}$/.test(e.time || '') ? e.time.padStart(5, '0') : '09:00') + ':00');
  return `<span class="ap-cd" data-cd="${d.getTime()}">${apCdTxt(d.getTime())}</span>`;
}
function apCdTxt(ms) {
  let s = Math.max(0, Math.floor((ms - Date.now()) / 1000));
  if (!s) return '<b>بدأت</b>';
  const d = Math.floor(s / 86400); s -= d * 86400; const h = Math.floor(s / 3600); s -= h * 3600; const m = Math.floor(s / 60);
  const u = (n, l) => `<span><b>${n}</b><small>${l}</small></span>`;
  return (d ? u(d, d === 1 ? 'يوم' : d === 2 ? 'يومان' : d <= 10 ? 'أيام' : 'يوماً') : '') + u(h, 'ساعة') + u(m, 'دقيقة');
}
setInterval(() => $$('[data-cd]').forEach(el => { const old = [...el.querySelectorAll('b')].map(b => b.textContent); el.innerHTML = apCdTxt(+el.dataset.cd); el.querySelectorAll('b').forEach((b, i) => { if (old[i] !== undefined && old[i] !== b.textContent) b.classList.add('flip'); }); }), 30000);
function apIcs(id) {
  const s = apState(), e = s.sched.find(x => x.id === id); if (!e) return;
  const pad = n => String(n).padStart(2, '0'), ds = e.date.replace(/-/g, ''), tm = /^\d{1,2}:\d{2}$/.test(e.time || '') ? e.time.padStart(5, '0') : '';
  let start, end;
  if (tm) { const st = new Date(e.date + 'T' + tm + ':00'), en = new Date(st.getTime() + 2 * 3600e3), f = d => d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(d.getHours()) + pad(d.getMinutes()) + '00'; start = 'DTSTART:' + f(st); end = 'DTEND:' + f(en); }
  else { const n = new Date(e.date + 'T00:00:00'); n.setDate(n.getDate() + 1); start = 'DTSTART;VALUE=DATE:' + ds; end = 'DTEND;VALUE=DATE:' + n.getFullYear() + pad(n.getMonth() + 1) + pad(n.getDate()); }
  const esc2 = v => String(v || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PMO//AR', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', 'UID:' + e.id + '@pmo', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', start, end,
    'SUMMARY:' + esc2(e.title), 'DESCRIPTION:' + esc2([(s.p || {}).name, e.presenter ? 'المقدم: ' + e.presenter : '', e.link || ''].filter(Boolean).join('\n')), e.location ? 'LOCATION:' + esc2(e.location) : '', 'BEGIN:VALARM', 'TRIGGER:-PT2H', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc2(e.title), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], {type: 'text/calendar;charset=utf-8'})); a.download = fileSafe(e.title) + '.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  toast('نُزّل موعد «' + e.title + '»، افتحه لإضافته لتقويمك');
}


/* شريط المرحلة المتحرك أعلى بوابة الجمعية */
function apTicker(s, nx, got, total) {
  const n = ORDER.length, cur = s.excluded ? -1 : Math.max(0, s.r), st = s.excluded ? 'خارج المسار' : OST[ORDER[cur]];
  const nextSt = !s.excluded && cur < n - 1 ? OST[ORDER[cur + 1]] : '';
  const ev = s.upcoming[0];
  const items = [
    `${icon('flag', 'sm')}وصلتم إلى مرحلة <b>${esc(st)}</b>`,
    s.excluded ? '' : `المرحلة <b>${cur + 1}</b> من <b>${n}</b>`,
    nextSt ? `${icon('target', 'sm')}المرحلة القادمة: <b>${esc(nextSt)}</b>` : `${icon('medal', 'sm')}<b>أتممتم البرنامج</b>`,
    `${icon('star', 'sm')}إنجازكم <b>${s.overall}%</b>`,
    `${icon('medal', 'sm')}<b>${got}</b> من ${total} شارة`,
    ev ? `${icon('cal', 'sm')}${esc(ev.title)}: <b>${diffDays(ev.date, s.t0) === 0 ? 'اليوم' : diffDays(ev.date, s.t0) === 1 ? 'غداً' : 'بعد ' + diffDays(ev.date, s.t0) + ' يوم'}</b>` : '',
    nx && nx.lv !== 'green' ? `${icon('clock', 'sm')}${esc(nx.t)}` : ''
  ].filter(Boolean);
  const run = items.map(t => `<span class="tkx">${t}</span><i class="tk-dot" aria-hidden="true"></i>`).join('');
  const dur = Math.max(26, items.length * 6), delay = -((Date.now() / 1000) % dur).toFixed(2);
  const frac = s.excluded ? 0 : cur / (n - 1);
  return `<section class="ap-ticker" aria-label="مرحلة الجمعية: ${esc(st)}"><div class="ap-tk-badge"><span class="ap-tk-live" aria-hidden="true"></span>المرحلة ${s.excluded ? '—' : cur + 1}/${n}<b>${esc(st)}</b></div>
  <div class="ap-tk-view"><div class="ap-tk-track" style="animation-duration:${dur}s;animation-delay:${delay}s" aria-hidden="true">${run}${run}</div><span class="sr">${items.map(t => t.replace(/<[^>]+>/g, '')).join(' · ')}</span></div>
  <div class="ap-tk-prog" aria-hidden="true"><i style="transform:scaleX(${frac.toFixed(3)})"></i></div></section>`;
}
/* ظهور الأقسام عند التمرير */
function apReveal(root) {
  const ap = $('.ap', root); if (!ap || AP_REDUCE() || !('IntersectionObserver' in window)) return;
  const els = $$('.ap-rv', ap).filter(el => el.getBoundingClientRect().top > innerHeight * .92);
  if (!els.length) return;
  ap.classList.add('rv-ready');
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
  els.forEach((el, i) => { el.classList.add('rv'); el.style.setProperty('--ri', i % 3); io.observe(el); });
}
/* ---------- الصفحة الرئيسية للجمعية ---------- */
function apHome() {
  if (!window.KB) loadKb().then(() => { if (route().v === 'portal') render(); }).catch(() => {});
  const s = apState();
  if (!s.o) return `<section class="panel">${empty('جارٍ تحميل بيانات جمعيتكم… إن استمر ظهور هذه الرسالة فتواصلوا مع مدير البرنامج.')}</section>`;
  const nx = apNext(s), bd = apBadges(s), got = bd.filter(b => b.on), hr = new Date().getHours();
  const cur = s.excluded ? 'excluded' : ORDER[Math.max(0, s.r)];
  const items = partnerItems(), t0 = s.t0;
  const pm = s.p ? (user(s.p.managerId) || {name: userName(s.p.managerId)}) : null;
  const stageDocs = apDocs(ORDER[Math.max(1, s.r)] === 'registered' ? 'accepted' : ORDER[Math.max(1, s.r)]);
  const sdRead = stageDocs.filter(d => s.read.has(d.id)).length;
  setTimeout(() => apCelebrate(bd), 900);
  let i = 0; const R = () => ` style="--i:${Math.min(i++, 8)}"`;
  return `<div class="ap">
  ${pwTempBanner()}
  ${apTicker(s, nx, got.length, bd.length)}
  <section class="ap-hero ap-rise"${R()}><div class="fx-aurora" aria-hidden="true"><i></i><i></i><i></i></div><div class="ap-orbs" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="ap-hero-t"><small>${hr < 12 ? 'صباح الخير' : 'مساء الخير'}، ${esc(S.me.name || '')}</small><h1>${esc(s.o.name)}</h1>
    <p>${esc((s.p || {}).name || '')}</p><div class="ap-chips"><span class="ap-chip st">${esc(OST[cur] || '')}</span>${s.o.city ? `<span class="ap-chip">${esc(s.o.city)}</span>` : ''}${s.o.field ? `<span class="ap-chip">${esc(s.o.field)}</span>` : ''}<span class="ap-chip">${icon('medal', 'sm')}${got.length} شارة</span></div></div>
    <div class="ap-hero-r">${apRing(s.overall)}<span class="ap-ring-l">إنجازكم في البرنامج</span></div></section>

  <section class="ap-next lv-${nx.lv} ap-rise"${R()}><span class="fx-beam" aria-hidden="true"></span><span class="ap-next-ic">${icon(nx.lv === 'red' ? 'info' : nx.lv === 'amber' ? 'clock' : nx.lv === 'blue' ? 'star' : 'check')}</span><div><small>خطوتكم التالية</small><b>${esc(nx.t)}</b><p>${esc(nx.d)}</p></div><div class="ap-next-b">${nx.b}</div></section>

  <div class="kpis ap-kpis ap-rise"${R()}>
    <button class="kpi" type="button" data-act="ap-att" aria-haspopup="dialog"><small>${icon('users', 'sm')}الحضور</small><b>${s.att && s.att.n ? Math.round(s.att.pct) + '%' : '—'}</b><span>${s.att && s.att.n ? `${s.att.a} من ${s.att.n} فعالية · المطلوب ${ATT_MIN()}%` : 'يظهر بعد أول ورشة'}</span><span class="kpi-more">عرض السجل <i aria-hidden="true">←</i></span></button>
    <div class="kpi"><small>${icon('upload', 'sm')}التسليمات المعتمدة</small><b>${s.accReq}</b><span>من ${s.reqs.length} مطلوب${s.subs.filter(x => x.status === 'submitted').length ? ` · ${s.subs.filter(x => x.status === 'submitted').length} قيد المراجعة` : ''}</span></div>
    <div class="kpi"><small>${icon('book', 'sm')}التعلّم</small><b>${s.ldocs.length ? Math.round(s.lread / s.ldocs.length * 100) + '%' : '—'}</b><span>${s.lread} من ${s.ldocs.length} مادة</span></div>
    <div class="kpi"><small>${icon('chart', 'sm')}التحسن المعرفي</small><b>${+s.o.knowPost > 0 && s.o.knowPre !== '' && s.o.knowPre != null ? signed(+s.o.knowPost - +s.o.knowPre) : '—'}</b><span>${+s.o.knowPost > 0 ? `من ${s.o.knowPre} إلى ${s.o.knowPost}` : 'بعد القياس البعدي'}</span></div>
    <div class="kpi"><small>${icon('medal', 'sm')}الشارات</small><b>${got.length}</b><span>من ${bd.length} شارة</span></div>
  </div>

  <div class="grid g2">
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('flag', 'sm')}رحلتكم في البرنامج</h2>${apJourney(s)}
    <div class="ap-parts">${s.parts.map(x => `<div class="${x.na ? 'na' : ''}"><span>${x.l}<small>${x.na ? 'لا ينطبق بعد' : Math.round(x.v * 100) + '%'}</small></span>${apBar(x.na ? 0 : x.v)}</div>`).join('')}</div></section>
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('cal', 'sm')}الفعاليات القادمة</h2>${s.upcoming.length ? `<div class="ap-evs">${s.upcoming.slice(0, 4).map((e, k) => `<div class="ap-ev${k === 0 ? ' first' : ''}"><div class="ap-date"><b>${+e.date.slice(8)}</b><small>${MONTHS[+e.date.slice(5, 7) - 1]}</small></div><div class="ap-ev-b"><b>${esc(e.title)}</b><small>${esc(EVT[e.type] || '')}${e.time ? ' · ' + esc(e.time) : ''}${e.location ? ' · ' + esc(e.location) : ''}${e.presenter ? ' · ' + esc(e.presenter) : ''}</small>${k === 0 ? apCountdown(e) : ''}</div><div class="ap-ev-a"><button class="btn sm" data-act="ap-ics" data-id="${esc(e.id)}" title="أضف لتقويمك">${icon('cal', 'sm')}<span>للتقويم</span></button>${e.link ? `<a class="btn sm" href="${esc(e.link)}" target="_blank" rel="noopener">رابط</a>` : ''}</div></div>`).join('')}</div>` : empty('لا توجد فعاليات قادمة لمرحلتكم الآن')}</section>
  </div>

  ${s.ann.length ? `<section class="panel ap-rise ap-rv ap-ann"${R()}><h2>${icon('megaphone', 'sm')}إعلانات البرنامج</h2>${s.ann.slice(0, 4).map(a => `<article class="${a.pinned ? 'pin' : ''}"><div><b>${a.pinned ? '<span class="tag gold">مثبّت</span> ' : ''}${esc(a.title)}</b><small>${fmtD(localDate(a.createdAt))}${a.byName ? ' · ' + esc(a.byName) : ''}</small></div>${a.body ? `<p>${esc(a.body)}</p>` : ''}</article>`).join('')}</section>` : ''}

  ${s.surveys.length ? `<section class="panel ap-rise ap-rv ap-surv"${R()}><h2>${icon('star', 'sm')}قيّموا الورش</h2><p class="muted">رأيكم يساعد فريق البرنامج على تطوير الورش القادمة.</p>${s.surveys.slice(0, 3).map(e => `<div class="ap-sv"><div><b>${esc(e.title)}</b><small>${fmtD(e.date)}${e.presenter ? ' · ' + esc(e.presenter) : ''}</small></div><button class="btn pri sm" data-act="ap-survey" data-id="${esc(e.id)}">قيّم</button></div>`).join('')}</section>` : ''}

  <div class="grid g2">
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('book', 'sm')}مكتبة مرحلتكم <a href="#learn">المكتبة كاملة</a></h2>
    ${stageDocs.length ? `<div class="ap-lp">${apBar(stageDocs.length ? sdRead / stageDocs.length : 0, 'gold')}<small>${sdRead} من ${stageDocs.length} مواد مقروءة</small></div><ul class="ap-docs">${stageDocs.slice(0, 5).map(d => apDocRow(d, s.read.has(d.id), true)).join('')}</ul>` : `<p class="muted">${window.KB ? 'لا توجد مواد لهذه المرحلة بعد.' : 'جارٍ تحميل المكتبة…'}</p>`}</section>
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('medal', 'sm')}شاراتكم <small class="muted" style="font-weight:400">${got.length} من ${bd.length}</small></h2><div class="ap-badges">${bd.map((b, bi) => `<div class="ap-badge${b.on ? ' on' : ''}" style="--bi:${bi}" title="${esc(b.d)}"><span class="md">${icon(b.ic)}</span><b>${esc(b.t)}</b><small>${esc(b.d)}</small></div>`).join('')}</div></section>
  </div>

  ${apAssessSection(s)}
  ${apCertSection(s)}

  <div class="grid g2">
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('tasks', 'sm')}المطلوب منكم حسب الموعد <a href="#ptasks">الكل</a></h2>${items.filter(x => x.open).length ? `<ul class="list">${items.filter(x => x.open).slice(0, 6).map(x => { const n = x.due ? diffDays(x.due, t0) : 99; return `<li class="ap-it-li"><button type="button" class="ap-it" data-act="${x.col === 'requests' ? 'rt-open' : x.col === 'tasks' ? 'edit-task' : 'edit-action'}" data-id="${esc(x.x.id)}">${lvDot(n < 0 ? 'high' : n <= 3 ? 'medium' : 'low')}<div style="flex:1"><b>${esc(x.title)}</b><small>${esc(x.kind)} · ${x.due ? fmtD(x.due) + (n < 0 ? ` · <span class="c-red">متأخر ${-n} يوم</span>` : n === 0 ? ' · اليوم' : ` · بعد ${n} يوم`) : 'بلا موعد'}</small></div><span class="ap-it-go" aria-hidden="true">${icon('chev', 'sm')}</span></button></li>`; }).join('')}</ul>` : empty('لا يوجد مطلوب مفتوح الآن')}</section>
  <section class="panel ap-rise ap-rv"${R()}><h2>${icon('chats', 'sm')}للتواصل</h2>${pm ? `<dl class="info"><div><dt>مدير البرنامج</dt><dd>${esc(pm.name)}${pm.email ? `<br><small dir="ltr">${esc(pm.email)}</small>` : ''}${pm.phone ? `<br><small dir="ltr">${esc(pm.phone)}</small>` : ''}</dd></div></dl>` : empty('—')}<p class="muted" style="font-size:13px">${CFG.driveHook ? 'اضغطوا «رفع تسليم» واختاروا الملف من جهازكم، فيُحفظ مباشرة لدى فريق البرنامج.' : 'ارفعوا الملفات على Google Drive أو OneDrive، واجعلوا الرابط متاحاً لمن لديه الرابط، ثم الصقوه في «رفع تسليم».'}</p><button class="btn pri" data-act="submit">${icon('upload', 'sm')}رفع تسليم</button></section>
  </div></div>`;
}
function apJourney(s) {
  const n = ORDER.length, cur = Math.max(0, s.r), frac = s.excluded ? 0 : cur / (n - 1);
  return `<div class="ap-journey" role="list"><div class="line"><i style="transform:scaleX(${frac.toFixed(3)})"></i></div>${ORDER.map((st, k) => `<div role="listitem" class="st${!s.excluded && k < cur ? ' done' : ''}${!s.excluded && k === cur ? ' cur' : ''}" style="--i:${k}"><i>${!s.excluded && k < cur ? icon('check', 'sm') : k + 1}</i><span>${OST[st]}</span></div>`).join('')}</div>
  ${s.excluded ? '<p class="c-red" style="margin:8px 0 0">الجمعية خارج المسار حالياً، تواصلوا مع مدير البرنامج.</p>' : ''}`;
}
function apDocRow(d, isRead, compact) {
  const [tl, tc] = kbType(d);
  return `<li class="${isRead ? 'read' : ''}"><button class="ap-chk" data-act="ap-read" data-id="${esc(d.id)}" aria-pressed="${isRead}" title="${isRead ? 'إلغاء علامة القراءة' : 'تمت القراءة'}" aria-label="${isRead ? 'إلغاء علامة القراءة' : 'تمت القراءة'}">${icon('check', 'sm')}</button>
  <div class="ap-doc-b"><button class="kb-name" data-act="ap-doc" data-id="${esc(d.id)}">${esc(d.t)}</button>${compact ? '' : `<small>${esc(d.d)}</small>`}</div><span class="kb-type t-${tc}">${esc(tl)}</span>
  <a class="btn sm kb-ico" href="${kbView1(d.id)}" target="_blank" rel="noopener" data-apread="${esc(d.id)}" title="اطلاع">${icon('eye', 'sm')}<span>اطلاع</span></a></li>`;
}
/* ---------- مكتبة التعلّم ---------- */
function apLearnView() {
  if (!window.KB) { loadKb().then(() => { if (route().v === 'learn') render(); }).catch(() => {}); return `<div class="head"><div><h1>مكتبة التعلّم</h1><p>جارٍ التحميل…</p></div></div>`; }
  const s = apState(), curI = Math.max(1, s.r), sel = S.ui.apStage || ORDER[Math.min(curI, 5)];
  const all = AP_STAGES.flatMap(apDocs), allRead = all.filter(d => s.read.has(d.id)).length;
  return `<div class="head"><div><h1>${icon('book')} مكتبة التعلّم</h1><p>مواد مختارة لكل مرحلة من مراحل البرنامج. اقرؤوها قبل الورش لتستفيدوا أكثر، وضعوا علامة ✓ عند الانتهاء.</p></div></div>
  <section class="panel ap-lhead ap-rise"><div class="ap-lp big">${apBar(all.length ? allRead / all.length : 0, 'gold')}<small><b>${allRead}</b> من ${all.length} مادة مقروءة في البرنامج</small></div>
  <div class="seg ap-stages" role="tablist">${AP_STAGES.map(st => { const d = apDocs(st), rd = d.filter(x => s.read.has(x.id)).length, locked = ORDER.indexOf(st) > curI; return `<button role="tab" class="${sel === st ? 'on' : ''}${locked ? ' lk' : ''}" data-act="ap-stage" data-id="${st}" aria-selected="${sel === st}">${locked ? icon('lock', 'sm') : rd === d.length && d.length ? icon('check', 'sm') : ''}${OST[st]} <small>${rd}/${d.length}</small></button>`; }).join('')}</div></section>
  ${(() => { const d = apDocs(sel), locked = ORDER.indexOf(sel) > curI; return `<section class="panel ap-rise">${locked ? `<p class="ap-note">${icon('lock', 'sm')}هذه مواد مرحلة قادمة. يمكنكم الاطلاع عليها مبكراً، وتُحتسب في إنجازكم عند وصولكم إليها.</p>` : ''}${d.length ? `<ul class="ap-docs full">${d.map(x => apDocRow(x, s.read.has(x.id), false)).join('')}</ul>` : empty('لا توجد مواد لهذه المرحلة بعد')}</section>`; })()}
  ${apRefsHtml(sel)}
  <p class="muted" style="font-size:13px">تجدون مزيداً من المراجع في <a href="#kb">البوابة المعرفية</a>.</p>`;
}
/* ---------- الشارات الجديدة: احتفال هادئ مرة واحدة ---------- */
function apCelebrate(bd) {
  if (!isAssoc() || route().v !== 'portal' || $('#modal-root').innerHTML || $('.ap-cele')) return;
  const prog = apProg(), seen = new Set(prog.seen || []), fresh = bd.filter(b => b.on && !seen.has(b.id));
  if (!fresh.length) return;
  if (!(S.data.assocprog || []).some(x => x.id === S.me.id) && !prog.seen?.length && fresh.length > 2) { apSaveProg({seen: bd.filter(b => b.on).map(b => b.id)}); return; } // أول دخول: لا نغمر المستخدم بكل الشارات
  const b = fresh[0];
  apSaveProg({seen: [...seen, ...fresh.map(x => x.id)]});
  const el = document.createElement('div'); el.className = 'ap-cele'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'شارة جديدة');
  el.innerHTML = `<div class="ap-cele-c"><div class="rays" aria-hidden="true"></div>${Array.from({length: 14}, (_, k) => `<i class="cf" style="--a:${k * 360 / 14}deg;--d:${90 + (k % 3) * 30}px;--h:${(k * 47) % 360}"></i>`).join('')}<span class="md big">${icon(b.ic)}</span><small>شارة جديدة${fresh.length > 1 ? ` (+${fresh.length - 1} أخرى)` : ''}</small><h3>${esc(b.t)}</h3><p>${esc(b.d)}</p><button class="btn pri">رائع!</button></div>`;
  document.body.appendChild(el);
  const close = () => { el.classList.add('out'); setTimeout(() => el.remove(), 200); removeEventListener('keydown', close); };
  el.addEventListener('click', close); addEventListener('keydown', close, {once: true}); setTimeout(close, 6000);
  el.querySelector('button').focus();
}
/* ---------- استبيان الرضا ---------- */
function apSurvey(id) {
  const s = apState(), e = s.sched.find(x => x.id === id); if (!e) return;
  let val = 0;
  openModal(`<div class="ap-svm"><h3>قيّموا: ${esc(e.title)}</h3><p class="muted">${fmtD(e.date)}${e.presenter ? ' · ' + esc(e.presenter) : ''}</p>
  <div class="ap-stars" role="radiogroup" aria-label="التقييم">${[1, 2, 3, 4, 5].map(n => `<button type="button" role="radio" aria-checked="false" data-v="${n}" aria-label="${n} من 5">${icon('star')}</button>`).join('')}</div><p class="ap-stars-l muted">اختر من 1 إلى 5 نجوم</p>
  <label class="muted">ما الذي أعجبكم أو ما الذي يمكن تحسينه؟ (اختياري)<textarea id="ap-cm" rows="3" maxlength="600"></textarea></label><p class="err" id="ap-err"></p>
  <div class="mact"><button class="btn pri" id="ap-send">إرسال التقييم</button><button class="btn" data-close>لاحقاً</button></div></div>`);
  const L = ['', 'ضعيفة', 'مقبولة', 'جيدة', 'جيدة جداً', 'ممتازة'];
  $$('#modal-root .ap-stars button').forEach(b => b.onclick = () => { val = +b.dataset.v; $$('#modal-root .ap-stars button').forEach(x => { x.classList.toggle('on', +x.dataset.v <= val); x.setAttribute('aria-checked', +x.dataset.v === val); }); $('#modal-root .ap-stars-l').textContent = L[val]; });
  $('#ap-send').onclick = async () => {
    if (!val) { $('#ap-err').textContent = 'اختر عدد النجوم أولاً'; return; }
    const p = s.p, rec = {uid: S.me.id, org: myOrg() || '', projectId: p ? p.id : S.me.projectId, eventId: e.id, eventTitle: e.title, rating: val, comment: ($('#ap-cm').value || '').trim().slice(0, 600), access: p ? projAccess(p) : [], createdAt: nowISO()};
    closeModal();
    await run(async () => { await B().set('feedback', S.me.id + '_' + e.id, rec); if (!(S.data.feedback || []).some(f => f.id === S.me.id + '_' + e.id)) (S.data.feedback = S.data.feedback || []).push({id: S.me.id + '_' + e.id, ...rec}); }, 'شكراً لكم، وصل تقييمكم');
    render();
  };
}
/* ---------- شهادة الإتمام ---------- */
const myCert = () => (S.data.certs || []).filter(c => c.uid === S.me.id).sort((a, b) => String(b.requestedAt).localeCompare(String(a.requestedAt)))[0] || null;
function apCertSection(s) {
  const c = myCert(), ready = s.r >= 5;
  const st = !ready ? 'locked' : !c ? 'can' : c.status;
  const msg = {locked: `تُتاح عند التخرج. بقي لكم ${Math.max(0, 5 - Math.max(0, s.r))} ${5 - Math.max(0, s.r) === 1 ? 'مرحلة' : 'مراحل'}.`, can: 'مبارك! أتممتم البرنامج. اطلبوا شهادة الإتمام، وتصدر بعد موافقة مدير المشروع.', pending: `أُرسل طلبكم في ${c ? fmtD(localDate(c.requestedAt)) : ''}، وهو بانتظار موافقة مدير المشروع.`, approved: `اعتمد مدير المشروع شهادتكم${c && c.approvedAt ? ' في ' + fmtD(localDate(c.approvedAt)) : ''}. رقم الشهادة: ${c ? c.number : ''}`, rejected: `لم يُعتمد الطلب${c && c.note ? ': ' + c.note : ''}. يمكنكم التواصل مع مدير البرنامج ثم إعادة الطلب.`}[st];
  const btn = {locked: `<span class="ap-lock">${icon('lock', 'sm')}مقفلة</span>`, can: `<button class="btn pri" data-act="ap-cert-req">${icon('medal', 'sm')}طلب شهادة إتمام البرنامج</button>`, pending: `<span class="ap-lock wait">${icon('clock', 'sm')}بانتظار الموافقة</span>`, approved: `<button class="btn pri" data-act="ap-cert">${icon('download', 'sm')}تنزيل الشهادة PDF</button>`, rejected: `<button class="btn pri" data-act="ap-cert-req">إعادة طلب الشهادة</button>`}[st];
  return `<section class="panel ap-rise ap-rv ap-cert${ready ? ' ready' : ''} cs-${st}"><div class="ap-cert-art">${icon('medal')}</div><div><h2 style="margin:0">شهادة إتمام البرنامج</h2><p class="muted" style="margin:4px 0 0">${esc(msg)}</p></div>${btn}</section>`;
}
async function apCertReq() {
  const s = apState(); if (s.r < 5 || !s.o) return;
  const c = myCert(); if (c && ['pending', 'approved'].includes(c.status)) return;
  if (!await confirmBox('إرسال طلب شهادة إتمام البرنامج إلى مدير المشروع للموافقة؟', 'إرسال الطلب')) return;
  const p = s.p;
  await run(() => B().add('certs', {uid: S.me.id, projectId: p.id, org: myOrg() || s.o.name, orgId: s.o.id, orgName: s.o.name, projectName: p.name, status: 'pending', requestedAt: nowISO(), requestedByName: S.me.name || '', access: projAccess(p)}), 'أُرسل طلب الشهادة لمدير المشروع');
}
/* الشعار للطباعة: يُحوَّل إلى صورة PNG مضمّنة حتى يظهر في PDF مهما كان مصدره */
async function logoData(src, maxW = 900) {
  if (!src) return '';
  try {
    if (!src.startsWith('data:')) { const r = await fetch(src, {mode: 'cors'}); if (!r.ok) throw 0; const b = await r.blob(); src = await new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = rej; f.readAsDataURL(b); }); }
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
    const w = img.naturalWidth || 600, h = img.naturalHeight || 240, k = Math.min(1, maxW / w, maxW * .45 / h), c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); return c.toDataURL('image/png');
  } catch (e) { console.warn('logo', e); return ''; }
}
const certTheme = c => { const th = S.data.themes || [], p = proj(c.projectId) || {}; return th.find(t => (t.users || []).includes(c.uid)) || th.find(t => (t.orgs || []).includes(c.org || c.orgName)) || p.theme || null; };
async function certHtml(c, preview) {
  const th = certTheme(c), p = proj(c.projectId) || {}, v = th ? themeVars(th) : {'--side': '#17345e', '--gold': '#b19452'};
  const logo = await logoData(th && th.logo ? th.logo : CFG.logo), plat = th && th.logo && CFG.logo ? await logoData(CFG.logo) : '';
  const lt = (x, t) => rgb2hex(mix(hex2rgb(x), [255, 255, 255], t));
  const num = preview ? 'يصدر عند الاعتماد' : c.number, who = preview ? (S.me.name || '') : (c.approvedByName || ''), dt = preview ? nowISO() : (c.approvedAt || nowISO());
  return `<div class="cert" style="--cs:${v['--side']};--cg:${v['--gold']};--cs2:${lt(v['--side'], .9)};--cg2:${lt(v['--gold'], .88)}">${preview ? '<span class="cert-wm">معاينة</span>' : ''}<div class="cert-in"><div class="cert-logos">${logo ? `<img class="cert-logo" src="${logo}" alt="">` : ''}${plat ? `<img class="cert-logo sm" src="${plat}" alt="">` : ''}</div><small class="cert-k" dir="ltr">CERTIFICATE OF COMPLETION</small><h1>شهادة إتمام البرنامج</h1><p>تشهد إدارة البرنامج بأن</p><h2>${esc(c.orgName || c.org)}</h2><p>قد أتمّت بنجاح جميع مراحل</p><h3>${esc(c.projectName || p.name || '')}</h3>
  <div class="cert-st">${ORDER.slice(1).map(st => `<span>${OST[st]}</span>`).join('<i></i>')}</div>
  <div class="cert-f"><div><b>${fmtD(localDate(dt))}</b><small>تاريخ الإصدار</small></div><div><b>${esc(who)}</b><small>مدير البرنامج (معتمِد الشهادة)</small></div><div><b ${preview ? '' : 'dir="ltr"'}>${esc(num)}</b><small>رقم الشهادة</small></div></div>
  <small class="cert-ver">يمكن التحقق من صحة الشهادة لدى إدارة البرنامج برقمها</small></div></div>`;
}
async function certPreview(id) {
  const c = (S.data.certs || []).find(x => x.id === id); if (!c) return;
  busy(1); let h; try { h = await certHtml(c, c.status !== 'approved'); } finally { busy(-1); }
  const p = proj(c.projectId), can = p && canManage(p) && c.status === 'pending';
  openModal(`<h3>${c.status === 'approved' ? 'شهادة الإتمام' : 'معاينة الشهادة قبل الاعتماد'}</h3><p class="muted" style="margin:0 0 10px">${c.status === 'approved' ? `رقم ${esc(c.number)}` : 'هكذا ستظهر الشهادة للجمعية. يُضاف رقمها الفريد عند الاعتماد.'}</p><div class="cert-pv"><div class="cert-pv-in">${h}</div></div>${can ? `<div class="mact"><button class="btn pri" data-act="cert-ok" data-id="${esc(c.id)}">اعتماد وإصدار</button><button class="btn" data-act="cert-no" data-id="${esc(c.id)}">رفض</button><button class="btn" data-close>إغلاق</button></div>` : '<div class="mact"><button class="btn" data-close>إغلاق</button></div>'}`, null, true);
  const fit = () => { const w = $('.cert-pv'), i = $('.cert-pv-in'); if (!w || !i) return; const k = w.clientWidth / 1123; i.style.transform = `scale(${k})`; w.style.height = Math.ceil(793 * k) + 'px'; };
  requestAnimationFrame(fit); addEventListener('resize', fit, {once: true});
}
async function apCert() {
  const s = apState(), c = myCert(); if (s.r < 5 || !c || c.status !== 'approved') return;
  busy(1);
  const html = await certHtml(c, false);
  const box = document.createElement('div'); box.className = 'pdf-box cert-box'; box.innerHTML = html; document.body.appendChild(box);
  try {
    const h2p = await loadPdf(); rtlCanvas(true); if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await h2p().set({margin: 0, filename: fileSafe('شهادة إتمام - ' + s.o.name) + '.pdf', image: {type: 'jpeg', quality: .96}, html2canvas: {scale: 2, useCORS: true, backgroundColor: '#ffffff', letterRendering: false, scrollX: 0, scrollY: 0}, jsPDF: {unit: 'mm', format: 'a4', orientation: 'landscape'}}).from(box.firstElementChild).save();
    toast('نُزّلت شهادة الإتمام');
  } catch (e) { console.error(e); toast(errMsg(e), 'err'); }
  finally { rtlCanvas(false); box.remove(); busy(-1); }
}
/* ---------- جهة مدير المشروع: طلبات الشهادات والتحقق منها ---------- */
const certNo = p => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let r = ''; const b = crypto.getRandomValues(new Uint8Array(5)); b.forEach(x => r += a[x % a.length]); return `${(p.code || 'PMO').replace(/[^A-Za-z0-9-]/g, '').toUpperCase() || 'PMO'}-${new Date().getFullYear()}-${r}`; };
function certPanel(p) {
  const can = canManage(p), list = (S.data.certs || []).filter(c => c.projectId === p.id);
  const pend = list.filter(c => c.status === 'pending'), ok = list.filter(c => c.status === 'approved').sort((a, b) => String(b.approvedAt).localeCompare(String(a.approvedAt)));
  return `<section class="panel" style="margin-top:16px"><h2>${icon('medal', 'sm')}شهادات الإتمام <small class="muted" style="font-weight:400">${pend.length ? `<span class="c-amber">${pend.length} طلب بانتظار موافقتك</span>` : `${ok.length} شهادة معتمدة`}</small></h2>
  <form class="cv-form" data-form="cert-verify" data-pid="${esc(p.id)}"><label class="muted">التحقق من صحة شهادة<span class="cv-in">${icon('search', 'sm')}<input id="cv-no" dir="ltr" placeholder="${esc((p.code || 'PMO').toUpperCase())}-2026-XXXXX" autocomplete="off" aria-label="رقم الشهادة"></span></label><button class="btn pri" type="submit">تحقق</button></form>
  <div id="cv-res" aria-live="polite"></div>
  ${pend.length ? `<h3 class="ksec">طلبات بانتظار الموافقة</h3><ul class="list">${pend.map(c => { const o = orgsOf(p.id).find(x => x.id === c.orgId || x.name === c.orgName); return `<li><div style="flex:1"><b>${o ? `<a href="#org-${esc(o.id)}">${esc(c.orgName)}</a>` : esc(c.orgName)}</b><small>طلبها ${esc(c.requestedByName || '')} · ${fmtD(localDate(c.requestedAt))} · المرحلة الحالية: ${esc(o ? OST[o.stage] || '' : '—')}</small></div>${can ? `<span class="acts"><button class="btn sm" data-act="cert-pv" data-id="${esc(c.id)}">${icon('eye', 'sm')}معاينة</button><button class="btn sm pri" data-act="cert-ok" data-id="${esc(c.id)}">اعتماد وإصدار</button><button class="btn sm" data-act="cert-no" data-id="${esc(c.id)}">رفض</button></span>` : ''}</li>`; }).join('')}</ul>` : ''}
  ${ok.length ? `<details style="margin-top:10px"${pend.length ? '' : ' open'}><summary class="muted">الشهادات المعتمدة (${ok.length})</summary><div class="scroll"><table class="stack"><thead><tr><th>رقم الشهادة</th><th>الجمعية</th><th>تاريخ الاعتماد</th><th>المعتمِد</th><th></th></tr></thead><tbody>${ok.map(c => `<tr><td dir="ltr" class="n"><b>${esc(c.number)}</b></td><td>${esc(c.orgName)}</td><td class="n">${fmtD(localDate(c.approvedAt))}</td><td>${esc(c.approvedByName || '')}</td><td><button class="btn sm" data-act="cert-pv" data-id="${esc(c.id)}">عرض</button></td></tr>`).join('')}</tbody></table></div></details>` : (pend.length ? '' : '<p class="muted" style="font-size:13px;margin:8px 0 0">تطلب الجمعية الشهادة من بوابتها بعد وصولها لمرحلة «متخرجة»، ويصلك الطلب هنا للاعتماد.</p>')}</section>`;
}
function certVerify(pid, no) {
  const n = String(no || '').trim().toUpperCase(), el = $('#cv-res'); if (!el) return;
  if (!n) { el.innerHTML = ''; return; }
  const c = (S.data.certs || []).find(x => String(x.number || '').toUpperCase() === n);
  el.innerHTML = c && c.status === 'approved'
    ? `<div class="cv-card ok"><span class="cv-ic">${icon('check')}</span><div><b>شهادة صحيحة ومعتمدة</b><small>رقم <bdi dir="ltr">${esc(c.number)}</bdi> · ${esc(c.orgName)} · ${esc(c.projectName || (proj(c.projectId) || {}).name || '')}</small><small>اعتمدها ${esc(c.approvedByName || '')} في ${fmtD(localDate(c.approvedAt))}${c.projectId !== pid ? ' · <b>تنبيه: الشهادة تخص مشروعاً آخر</b>' : ''}</small></div></div>`
    : `<div class="cv-card no"><span class="cv-ic">${icon('x')}</span><div><b>${c ? 'الرقم موجود لكن الشهادة غير معتمدة' : 'لا توجد شهادة بهذا الرقم'}</b><small>تأكد من كتابة الرقم كما في الشهادة، مثل <bdi dir="ltr">ACC-EST-01-2026-7K3QX</bdi></small></div></div>`;
}

/* ---------- صفحة دخول الجمعيات ---------- */
function assocLoginView(pid) {
  const info = pid ? pubInfo(pid) : null, pt = info && info.theme;
  const k = pt ? 'reg:' + pt.id + (pt.updatedAt || '') : 'reg:';
  if (themeKey !== k) { themeKey = k; setVars(pt ? themeVars(pt) : null); }
  const lg = hasLogo(pt) ? (logoMode(pt) === 'card' ? pt.logo : darkSrc(pt)) : LOGO_L;
  let intro = false; try { intro = !sessionStorage.getItem('ap-intro') && !AP_REDUCE() && document.visibilityState === 'visible'; sessionStorage.setItem('ap-intro', '1'); } catch (e) {}
  const su = S.ui.signup, title = info ? info.title : (CFG.appName || 'منصة إدارة المشاريع');
  const form = S.mode === 'demo'
    ? `<div class="lbox"><h2>تجربة بوابة الجمعيات</h2><p class="muted">وضع تجريبي: اختر حساب جمعية.</p><div class="users">${S.data.users.filter(u => u.role === 'assoc').map(u => `<button data-act="demo-login" data-id="${esc(u.id)}"><span><b>${esc(u.name)}</b><br><small class="muted">${esc(u.org || '')}</small></span><span class="tag">جمعية</span></button>`).join('') || '<p class="muted">لا توجد حسابات جمعيات في البيانات التجريبية.</p>'}</div></div>`
    : `<form class="lbox al-box" data-form="${su ? 'signup' : 'login'}" novalidate><small class="al-k">بوابة الجمعيات</small><h2>${su ? 'إنشاء حساب الجمعية' : 'أهلاً بكم من جديد'}</h2><p class="muted" style="margin-top:-4px">${su ? 'أنشئوا حساب ممثل الجمعية بالبريد المسجل في طلب الانضمام.' : 'سجّلوا الدخول لمتابعة رحلة جمعيتكم في البرنامج.'}</p>
    ${su ? '<label class="muted">اسم ممثل الجمعية<input id="l-name" autocomplete="name" required></label>' : ''}
    <label class="muted">البريد الإلكتروني<input id="l-email" type="email" autocomplete="email" dir="ltr" required></label>
    <label class="muted">كلمة المرور<input id="l-pw" type="password" autocomplete="${su ? 'new-password' : 'current-password'}" dir="ltr" required></label>
    <p class="err" id="l-err"></p><button class="btn pri al-go" type="submit">${su ? 'إنشاء الحساب' : 'دخول'}<span aria-hidden="true">←</span></button><div class="or">أو</div><button class="btn" type="button" data-act="google">الدخول بحساب Google</button>
    <div class="al-links"><button class="linkbtn" type="button" data-act="toggle-signup">${su ? 'لديّ حساب: تسجيل الدخول' : 'أول مرة؟ إنشاء حساب'}</button>${su ? '' : '<button class="linkbtn" type="button" data-act="forgot">نسيت كلمة المرور</button>'}</div>
    ${info && info.open && pid ? `<a class="al-reg" href="#register-${esc(pid)}">${icon('flag', 'sm')}جمعيتكم غير مسجلة بعد؟ <b>قدّموا طلب الانضمام</b></a>` : ''}</form>`;
  const steps = ORDER.slice(0, 6);
  return `<div class="al${intro ? ' intro' : ''}"><div class="al-bg" aria-hidden="true"><i class="b1"></i><i class="b2"></i><i class="b3"></i><div class="al-grid"></div></div>
  <section class="al-art"><div class="al-logo">${lg ? `<svg class="al-ringsvg" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" pathLength="1"/></svg><img src="${esc(lg)}" alt="">` : ''}</div>
    <h1 class="al-t">${esc(title)}</h1><p class="al-s">رحلة جمعيتكم من التسجيل حتى التخرج، في مكان واحد: الورش، والتسليمات، ومكتبة التعلّم، والشارات.</p>
    <ol class="al-steps">${steps.map((st, k) => `<li style="--i:${k}"><i>${k + 1}</i><span>${OST[st]}</span></li>`).join('')}</ol>
    <ul class="al-feats"><li style="--i:0">${icon('flag', 'sm')}لوحة تقدم ومؤشرات لحظية</li><li style="--i:1">${icon('book', 'sm')}مكتبة تعلّم لكل مرحلة</li><li style="--i:2">${icon('medal', 'sm')}شارات وشهادة إتمام</li></ul></section>
  <section class="al-form">${form}</section>
  ${intro ? `<div class="al-intro" aria-hidden="true">${lg ? `<div class="al-intro-c"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" pathLength="1"/></svg><img src="${esc(lg)}" alt=""></div>` : ''}</div>` : ''}</div>`;
}
function alFx(root) {
  const al = $('.al', root); if (!al) return;
  const intro = $('.al-intro', al);
  if (intro) { const end = () => { if (!intro.isConnected) return; intro.classList.add('out'); setTimeout(() => intro.remove(), 320); al.classList.remove('intro'); }; intro.addEventListener('click', end); addEventListener('keydown', end, {once: true}); setTimeout(end, 1900); }
  if (AP_REDUCE() || !matchMedia('(hover:hover) and (pointer:fine)').matches || al.dataset.fx) return;
  al.dataset.fx = 1;
  const bg = $('.al-bg', al); let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
  const loop = () => { cx += (tx - cx) * .06; cy += (ty - cy) * .06; bg.style.transform = `translate3d(${cx * -18}px,${cy * -12}px,0)`; raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .001 ? requestAnimationFrame(loop) : 0; };
  al.addEventListener('pointermove', e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; if (!raf) raf = requestAnimationFrame(loop); });
}

/* ---------- جهة مدير البرنامج: الإعلانات ونتائج التقييم ---------- */
function annPanel(p) {
  const can = canManage(p), list = (S.data.announcements || []).filter(a => a.projectId === p.id).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || String(b.createdAt).localeCompare(String(a.createdAt)));
  if (!can && !list.length) return '';
  return `<section class="panel" style="margin-top:16px"><h2>${icon('megaphone', 'sm')}إعلانات للجمعيات (${list.length}) <span class="tools"><button class="btn sm" data-act="assoc-link" data-id="${esc(p.id)}">${icon('link', 'sm')}رابط دخول الجمعيات</button>${can ? `<button class="btn sm pri" data-act="ann-add" data-id="${esc(p.id)}">إعلان جديد</button>` : ''}</span></h2>
  <p class="muted" style="margin-top:0;font-size:13px">تظهر الإعلانات في أعلى بوابة كل جمعية مسجلة في المشروع، أو لجمعيات مرحلة محددة فقط.</p>
  ${list.length ? `<ul class="list">${list.map(a => `<li><div style="flex:1"><b>${a.pinned ? '<span class="tag gold">مثبّت</span> ' : ''}${esc(a.title)}</b><small>${fmtD(localDate(a.createdAt))} · ${a.stage ? 'جمعيات مرحلة «' + esc(OST[a.stage] || a.stage) + '»' : 'كل الجمعيات'}${a.byName ? ' · ' + esc(a.byName) : ''}</small>${a.body ? `<small style="white-space:pre-wrap">${esc(a.body)}</small>` : ''}</div>${can ? `<span class="acts"><button class="btn sm" data-act="ann-edit" data-id="${esc(a.id)}">تعديل</button><button class="btn sm del" data-act="ann-del" data-id="${esc(a.id)}">حذف</button></span>` : ''}</li>`).join('')}</ul>` : empty('لا توجد إعلانات بعد')}</section>`;
}
async function annForm(p, a) {
  const v = await formModal({title: a ? 'تعديل الإعلان' : 'إعلان جديد للجمعيات', submit: a ? 'حفظ' : 'نشر الإعلان', values: a || {stage: ''}, fields: [
    {k: 'title', label: 'العنوان', req: true, wide: true}, {k: 'body', label: 'النص', type: 'textarea', wide: true},
    {k: 'stage', label: 'يظهر لـ', type: 'select', empty: 'كل الجمعيات في المشروع', options: ORDER.map(st => [st, 'جمعيات مرحلة «' + OST[st] + '» فقط'])},
    {k: 'pinned', label: 'تثبيت في الأعلى', type: 'check'}]});
  if (!v) return;
  if (a) run(() => B().update('announcements', a.id, {...v, updatedAt: nowISO()}), 'حُفظ الإعلان');
  else run(() => B().add('announcements', {...v, projectId: p.id, access: projAccess(p), byName: S.me.name || '', createdAt: nowISO(), createdBy: S.me.id}), 'نُشر الإعلان للجمعيات');
}
/* ---------- النافذة المنبثقة لبوابة الجمعيات ---------- */
const PPK = {
  task: ['مهمة مطلوبة', 'check', 'مهمة أو إجراء مطلوب من الجمعية، أو أقرب مهامها المفتوحة تلقائياً'],
  doc: ['مادة معرفية', 'book', 'مادة من مكتبة التعلّم مع زر «اطّلع الآن»'],
  event: ['إعلان فعالية', 'megaphone', 'ورشة أو لقاء أو استضافة من جدول المشروع'],
  countdown: ['عدّ تنازلي', 'alarm', 'عدّ تنازلي لفعالية أو لموعد تحدده'],
  subs: ['تذكير بالتسليمات', 'upload', 'تلقائي: تسليمات الجمعية المستحقة والمتأخرة'],
  msg: ['رسالة مخصّصة', 'msg', 'نص مع صورة أو بانر وزر يفتح رابطاً أو صفحة في البوابة'],
  video: ['فيديو', 'present', 'مقطع يوتيوب يُشغَّل داخل النافذة'],
  cele: ['تهنئة وإنجازات', 'medal', 'تلقائي: تهنئة عند انتقال الجمعية لمرحلة جديدة أو حصولها على شارة']
};
const PP_TO = [['portal', 'بوابتي'], ['learn', 'مكتبة التعلّم'], ['ptasks', 'المهام المطلوبة'], ['deliveries', 'التسليمات'], ['calendar', 'التقويم'], ['chat', 'المحادثة'], ['tenders', 'المنافسات'], ['kb', 'البوابة المعرفية']];
const PP_GAP = 60 * 60 * 1000;
const ytId = u => (String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/) || [])[1] || '';
const popsOf = pid => (S.data.popups || []).filter(x => x.projectId === pid).sort((a, b) => (+a.order || 0) - (+b.order || 0) || String(a.createdAt).localeCompare(String(b.createdAt)));
const popAudTxt = x => x.aud === 'stage' ? 'جمعيات مرحلة: ' + (x.stages || []).map(s => OST[s] || s).join('، ') : x.aud === 'orgs' ? (x.orgIds || []).length + ' جمعية محددة' : 'كل جمعيات المشروع';
function popPanel(p) {
  const can = canManage(p), list = popsOf(p.id);
  if (!can) return '';
  const t0 = todayStr(), live = x => x.on !== false && (!x.from || x.from <= t0) && (!x.to || x.to >= t0);
  return `<section class="panel" style="margin-top:16px"><h2>${icon('layers', 'sm')}النافذة المنبثقة للجمعيات (${list.filter(live).length} نشطة) <span class="tools">${list.length ? `<button class="btn sm" data-act="pp-prev" data-id="${esc(p.id)}">${icon('eye', 'sm')}معاينة</button>` : ''}<button class="btn sm pri" data-act="pp-add" data-id="${esc(p.id)}">${icon('plus', 'sm')}بطاقة جديدة</button></span></h2>
  <p class="muted" style="margin-top:0;font-size:13px">تظهر للجمعيات عند تسجيل الدخول، وعند فتح البوابة بعد ساعة أو أكثر من آخر ظهور. البطاقات النشطة تظهر شرائح بالترتيب التالي.</p>
  ${list.length ? `<ul class="pp-adm">${list.map((x, i) => { const k = PPK[x.kind] || PPK.msg, on = live(x); return `<li class="${on ? '' : 'off'}"><span class="pp-adm-ic">${icon(k[1], 'sm')}</span><div><b>${esc(x.title || k[0])}</b><small>${esc(k[0])} · ${esc(popAudTxt(x))}${x.from || x.to ? ` · ${x.from ? 'من ' + fmtD(x.from) : ''}${x.to ? ' إلى ' + fmtD(x.to) : ''}` : ''}${x.on === false ? ' · <span class="c-red">موقوفة</span>' : !on ? ' · <span class="muted">خارج فترة العرض</span>' : ''}</small></div>
  <span class="acts"><button class="btn sm ghost" data-act="pp-mv" data-id="${esc(x.id)}" data-d="-1"${i ? '' : ' disabled'} aria-label="تقديم">↑</button><button class="btn sm ghost" data-act="pp-mv" data-id="${esc(x.id)}" data-d="1"${i < list.length - 1 ? '' : ' disabled'} aria-label="تأخير">↓</button><label class="pp-sw" title="${x.on === false ? 'تشغيل' : 'إيقاف'}"><input type="checkbox" data-act="pp-on" data-id="${esc(x.id)}"${x.on === false ? '' : ' checked'}><span></span></label><button class="btn sm" data-act="pp-edit" data-id="${esc(x.id)}">تعديل</button><button class="btn sm danger" data-act="pp-del" data-id="${esc(x.id)}">حذف</button></span></li>`; }).join('')}</ul>`
  : `<div class="pp-empty"><p class="muted">لا توجد بطاقات بعد. أضف بطاقة لتظهر للجمعيات عند دخولها، مثل إعلان ورشة قادمة أو عدّ تنازلي أو مادة معرفية.</p></div>`}</section>`;
}
function imgData(file, maxW = 1100) {
  return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const sc = Math.min(1, maxW / im.width), c = document.createElement('canvas'); c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc); const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .82)); }; im.onerror = rej; im.src = r.result; }; r.onerror = rej; r.readAsDataURL(file); });
}
async function popForm(p, x, draft) {
  try { await loadKb(); } catch (e) {}
  const v = Object.assign({kind: 'event', aud: 'all', stages: [], orgIds: [], on: true, btnTo: 'portal'}, x || {}, draft || {});
  const t0 = todayStr(), orgs = S.data.orgs.filter(o => o.projectId === p.id && o.stage !== 'excluded').sort((a, b) => String(a.name).localeCompare(String(b.name), 'ar'));
  const tk = [...S.data.tasks.filter(t => t.projectId === p.id && t.org && t.status !== 'done').map(t => ['tasks:' + t.id, t.title + ' · ' + t.org]), ...S.data.actions.filter(a => a.projectId === p.id && a.org && a.status !== 'done').map(a => ['actions:' + a.id, a.title + ' · ' + a.org])];
  const seen = new Set(), docs = AP_STAGES.flatMap(st => apDocs(st).filter(d => !seen.has(d.id) && seen.add(d.id)).map(d => [d.id, d.t, st]));
  const refs = (S.data.stagerefs || []).filter(r => r.projectId === p.id).sort((a, b) => ORDER.indexOf(a.stage) - ORDER.indexOf(b.stage) || String(a.title).localeCompare(String(b.title), 'ar'));
  const evs = scheduleOf(p.id).filter(e => e.status === 'planned' && e.date >= t0);
  const opt = (val, lab, cur) => `<option value="${esc(val)}"${String(cur) === String(val) ? ' selected' : ''}>${esc(lab)}</option>`;
  const chk = (name, val, on, title, sub) => `<label class="tha-it${on ? ' on' : ''}"><input type="checkbox" name="${name}" value="${esc(val)}"${on ? ' checked' : ''}><span class="tha-box" aria-hidden="true">${icon('check', 'sm')}</span><span class="tha-tx"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</span></label>`;
  const btnTo = String(v.btnTo || 'portal'), isUrl = /^https?:/i.test(btnTo);
  openModal(`<h3>${icon('layers', 'sm')}${x ? 'تعديل بطاقة' : 'بطاقة جديدة'} في النافذة المنبثقة</h3>
  <form id="ppf" class="ppf" novalidate>
  <fieldset class="pp-kinds"><legend>نوع البطاقة</legend>${Object.entries(PPK).map(([k, d]) => `<label class="pp-kind${v.kind === k ? ' on' : ''}"><input type="radio" name="kind" value="${k}"${v.kind === k ? ' checked' : ''}><span class="pp-kind-ic">${icon(d[1], 'sm')}</span><b>${d[0]}</b><small>${d[2]}</small></label>`).join('')}</fieldset>
  <div class="pp-fields">
    <label class="wide">العنوان الظاهر للجمعية<input name="title" value="${esc(v.title || '')}" maxlength="90" placeholder="يُملأ تلقائياً إن تركته فارغاً"></label>
    <label class="wide" data-k="task">المهمة<select name="ref_task">${opt('', 'تلقائي: أقرب مهام الجمعية المفتوحة', v.kind === 'task' ? v.ref : '')}${tk.map(o => opt(o[0], o[1], v.kind === 'task' ? v.ref : '')).join('')}</select><small class="muted">المهمة المحددة تظهر للجمعية المسندة إليها فقط.</small></label>
    <label class="wide" data-k="doc">المادة المعرفية<select name="ref_doc">${refs.length ? `<optgroup label="مراجع المشروع التي أضفتموها">${refs.map(r => opt('ref:' + r.id, r.title + ' · ' + (OST[r.stage] || ''), v.kind === 'doc' ? v.ref : '')).join('')}</optgroup>` : ''}${docs.length ? `<optgroup label="مكتبة التعلّم">${docs.map(d => opt(d[0], d[1] + ' · ' + (OST[d[2]] || ''), v.kind === 'doc' ? v.ref : '')).join('')}</optgroup>` : ''}${refs.length || docs.length ? '' : '<option value="">لا توجد مواد</option>'}</select></label>
    <label class="wide" data-k="event countdown">الفعالية<select name="ref_event">${`<option value="" data-k2="countdown">${'موعد أحدده بنفسي (للعدّ التنازلي)'}</option>`}${evs.map(e => opt(e.id, fmtD(e.date) + ' · ' + e.title, ['event', 'countdown'].includes(v.kind) ? v.ref : '')).join('')}</select>${evs.length ? '' : '<small class="muted">لا توجد فعاليات قادمة في جدول المشروع.</small>'}</label>
    <label data-k="countdown" id="pp-atw">موعد العدّ التنازلي<input type="datetime-local" name="at" value="${esc(v.at || '')}"></label>
    <label class="wide" data-k="msg video countdown event task doc subs cele">النص<textarea name="body" rows="3" maxlength="600" placeholder="اختياري">${esc(v.body || '')}</textarea></label>
    <div class="wide pp-img" data-k="msg"><span class="pp-lbl">صورة أو بانر (اختياري)</span><div class="pp-imgw"><img id="pp-imgv" alt=""${v.img ? ` src="${esc(v.img)}"` : ' hidden'}><label class="btn sm">${icon('upload', 'sm')}اختيار صورة<input type="file" id="pp-imgf" accept="image/*" hidden></label><button type="button" class="btn sm ghost" id="pp-imgx"${v.img ? '' : ' hidden'}>إزالة</button></div><small class="muted">تُصغَّر تلقائياً. يفضّل عرض أكبر من الارتفاع.</small></div>
    <label data-k="msg">نص الزر<input name="btnLabel" value="${esc(v.btnLabel || '')}" maxlength="30" placeholder="مثل: سجّل الآن"></label>
    <label data-k="msg">الزر يفتح<select name="btnKind">${PP_TO.map(([r, l]) => opt(r, 'صفحة: ' + l, isUrl ? '' : btnTo)).join('')}${opt('url', 'رابطاً خارجياً', isUrl ? 'url' : '')}</select></label>
    <label class="wide" data-k="msg" id="pp-urlw">الرابط<input name="btnUrl" dir="ltr" value="${esc(isUrl ? btnTo : '')}" placeholder="https://"></label>
    <label class="wide" data-k="video">رابط يوتيوب<input name="video" dir="ltr" value="${esc(v.video || '')}" placeholder="https://www.youtube.com/watch?v=…"><small class="muted" id="pp-vhint"></small></label>
    <p class="wide pp-auto" data-k="subs">${icon('info', 'sm')}تعرض لكل جمعية تسليماتها غير المعتمدة الأقرب موعداً. لا تظهر الشريحة إن لم يكن لديها تسليمات مطلوبة.</p>
    <p class="wide pp-auto" data-k="cele">${icon('info', 'sm')}تظهر مرة واحدة عند انتقال الجمعية إلى مرحلة جديدة أو حصولها على شارة جديدة منذ آخر دخول.</p>
  </div>
  <fieldset class="wide tha pp-aud"><legend>${icon('users', 'sm')}تظهر لـ</legend>
    <div class="seg pp-segaud" role="radiogroup">${[['all', 'كل جمعيات المشروع'], ['stage', 'جمعيات مراحل معينة'], ['orgs', 'جمعيات محددة']].map(([k, l]) => `<label class="${v.aud === k ? 'on' : ''}"><input type="radio" name="aud" value="${k}"${v.aud === k ? ' checked' : ''}>${l}</label>`).join('')}</div>
    <div class="tha-list" data-aud="stage">${ORDER.map(st => chk('stages', st, (v.stages || []).includes(st), OST[st], orgs.filter(o => o.stage === st).length + ' جمعية')).join('')}</div>
    <div data-aud="orgs"><label class="tha-find">${icon('search', 'sm')}<input type="search" id="pp-oq" placeholder="ابحث باسم الجمعية…"></label><div class="tha-list" id="pp-ol">${orgs.map(o => chk('orgIds', o.id, (v.orgIds || []).includes(o.id), o.name, OST[o.stage] || '')).join('') || '<p class="muted">لا توجد جمعيات</p>'}</div></div>
  </fieldset>
  <div class="pp-fields">
    <label>تظهر من (اختياري)<input type="date" name="from" value="${esc(v.from || '')}"></label>
    <label>حتى (اختياري)<input type="date" name="to" value="${esc(v.to || '')}"></label>
    <label class="pp-onl"><span class="pp-sw"><input type="checkbox" name="on"${v.on === false ? '' : ' checked'}><span></span></span>البطاقة مفعّلة</label>
  </div>
  <p class="err" id="pp-err"></p>
  <div class="mact"><button class="btn pri" type="submit">${x ? 'حفظ' : 'إضافة البطاقة'}</button><button class="btn" type="button" id="pp-try">${icon('eye', 'sm')}معاينة البطاقة</button><button class="btn" type="button" data-close>إلغاء</button></div></form>`, null, true);
  const f = $('#ppf'); let img = v.img || '';
  const paint = () => {
    const k = f.kind.value, aud = f.aud.value;
    f.querySelectorAll('.pp-kind').forEach(l => l.classList.toggle('on', l.querySelector('input').checked));
    f.querySelectorAll('[data-k]').forEach(el => { el.hidden = !el.dataset.k.split(' ').includes(k); });
    const ev = f.ref_event; [...ev.options].forEach(o => { if (o.dataset.k2) o.hidden = k !== 'countdown'; }); if (k === 'event' && !ev.value && ev.options.length > 1) ev.selectedIndex = 1;
    $('#pp-atw').hidden = k !== 'countdown' || !!ev.value;
    $('#pp-urlw').hidden = k !== 'msg' || f.btnKind.value !== 'url';
    f.querySelectorAll('.pp-segaud label').forEach(l => l.classList.toggle('on', l.querySelector('input').checked));
    f.querySelectorAll('[data-aud]').forEach(el => { el.hidden = el.dataset.aud !== aud; });
    f.querySelectorAll('.tha-it').forEach(l => l.classList.toggle('on', l.querySelector('input').checked));
    const id = ytId(f.video.value); $('#pp-vhint').textContent = f.video.value && !id ? 'الرابط لا يبدو رابط يوتيوب صحيحاً' : '';
  };
  f.addEventListener('change', paint); f.addEventListener('input', e => { if (e.target.name === 'video') paint(); });
  $('#pp-oq').addEventListener('input', e => { const q = e.target.value.trim(); $$('#pp-ol .tha-it').forEach(l => { l.hidden = !!q && !l.textContent.includes(q); }); });
  $('#pp-imgf').addEventListener('change', async e => { const fl = e.target.files[0]; if (!fl) return; try { img = await imgData(fl); if (img.length > 700000) img = await imgData(fl, 800); $('#pp-imgv').src = img; $('#pp-imgv').hidden = false; $('#pp-imgx').hidden = false; } catch (er) { toast('تعذّر قراءة الصورة'); } });
  $('#pp-imgx').addEventListener('click', () => { img = ''; $('#pp-imgv').hidden = true; $('#pp-imgx').hidden = true; });
  const read = () => {
    const k = f.kind.value, d = {kind: k, title: f.title.value.trim(), body: f.body.value.trim(), aud: f.aud.value, stages: $$('#ppf [name=stages]:checked').map(i => i.value), orgIds: $$('#ppf [name=orgIds]:checked').map(i => i.value), from: f.from.value || '', to: f.to.value || '', on: f.on.checked, ref: '', at: '', img: '', btnLabel: '', btnTo: '', video: ''};
    if (k === 'task') d.ref = f.ref_task.value; if (k === 'doc') d.ref = f.ref_doc.value; if (k === 'event' || k === 'countdown') d.ref = f.ref_event.value;
    if (k === 'countdown' && !d.ref) d.at = f.at.value;
    if (k === 'msg') { d.img = img; d.btnLabel = f.btnLabel.value.trim(); d.btnTo = f.btnKind.value === 'url' ? f.btnUrl.value.trim() : f.btnKind.value; }
    if (k === 'video') d.video = f.video.value.trim();
    return d;
  };
  const check = d => d.kind === 'doc' && !d.ref ? 'اختر المادة المعرفية' : d.kind === 'event' && !d.ref ? 'اختر الفعالية' : d.kind === 'countdown' && !d.ref && !d.at ? 'اختر فعالية أو حدّد موعد العدّ التنازلي' : d.kind === 'video' && !ytId(d.video) ? 'أدخل رابط يوتيوب صحيحاً' : d.kind === 'msg' && !d.title && !d.body && !d.img ? 'اكتب عنواناً أو نصاً أو أضف صورة' : d.kind === 'msg' && d.btnLabel && /^url$/.test(f.btnKind.value) && !/^https?:\/\/\S+\.\S+/i.test(d.btnTo) ? 'أدخل رابطاً صحيحاً يبدأ بـ https://' : d.aud === 'stage' && !d.stages.length ? 'اختر مرحلة واحدة على الأقل' : d.aud === 'orgs' && !d.orgIds.length ? 'اختر جمعية واحدة على الأقل' : d.from && d.to && d.to < d.from ? 'تاريخ النهاية قبل تاريخ البداية' : '';
  $('#pp-try').addEventListener('click', () => { const d = read(), er = check(d); $('#pp-err').textContent = er; if (er) return; popPreview(p, [{...d, id: '__try'}], () => popForm(p, x, d)); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = read(), er = check(d); $('#pp-err').textContent = er; if (er) return;
    closeModal();
    if (x) run(() => B().update('popups', x.id, {...d, updatedAt: nowISO(), updatedBy: S.me.id}), 'حُفظت البطاقة');
    else run(() => B().add('popups', {...d, projectId: p.id, access: projAccess(p), order: popsOf(p.id).reduce((m, y) => Math.max(m, +y.order || 0), 0) + 1, byName: S.me.name || '', createdAt: nowISO(), createdBy: S.me.id}), 'أُضيفت البطاقة للنافذة المنبثقة');
  });
  paint();
}
/* شرائح الجمعية: تُبنى من البطاقات النشطة المستهدِفة لها، وتُتجاوز البطاقة التي لا محتوى لها الآن */
function popSlides(cards, ctx) {
  const {o, p, preview} = ctx, t0 = todayStr(), now = Date.now(), sched = p ? scheduleOf(p.id) : [], out = [];
  const head = (x, kick, ic) => `<div class="pp-kick">${icon(ic, 'sm')}${esc(kick)}</div><h2 class="pp-t">${esc(x.title || '')}</h2>`;
  const bodyP = x => x.body ? `<p class="pp-p">${esc(x.body)}</p>` : '';
  const evAt = e => e && e.date ? new Date(e.date + 'T' + (/^\d{1,2}:\d{2}$/.test(e.time || '') ? e.time.padStart(5, '0') : '09:00') + ':00') : null;
  const r = o ? rank(o) : 1;
  for (const x of cards) {
    const k = x.kind;
    if (k === 'task') {
      let items = preview ? [...S.data.tasks, ...S.data.actions].filter(t => t.projectId === (p && p.id) && t.org && t.status !== 'done') : [...vis('tasks'), ...vis('actions')].filter(t => t.status !== 'done');
      if (x.ref) { const [c, id] = x.ref.split(':'); items = items.filter(t => t.id === id && (c === 'tasks' ? S.data.tasks : S.data.actions).includes(t)); }
      items = items.sort((a, b) => String(a.dueDate || '9').localeCompare(String(b.dueDate || '9'))).slice(0, x.ref ? 1 : 3);
      if (!items.length) continue;
      out.push({k, ic: 'check', html: `${head({title: x.title || (x.ref ? items[0].title : 'مهام مطلوبة منكم')}, x.ref ? 'مهمة مطلوبة منكم' : 'أقرب مهامكم المفتوحة', 'check')}${bodyP(x)}<ul class="pp-tasks">${items.map(t => { const n = t.dueDate ? diffDays(t.dueDate, t0) : null; return `<li><div><b>${esc(t.title)}</b><small>${t.dueDate ? fmtD(t.dueDate) : 'بلا موعد'}${n != null ? ` · <span class="${n < 0 ? 'c-red' : n <= 3 ? 'c-amber' : ''}">${n < 0 ? 'متأخرة ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}</span>` : ''}</small></div><span class="pp-prog"><i style="width:${Math.max(0, Math.min(100, +t.progress || 0))}%"></i></span><em>${Math.round(+t.progress || 0)}%</em></li>`; }).join('')}</ul>`, btn: `<a class="btn pri" href="#ptasks" data-pp-go>${icon('check', 'sm')}فتح المهام المطلوبة</a>`});
    } else if (k === 'doc' && String(x.ref || '').startsWith('ref:')) {
      const rf = (S.data.stagerefs || []).find(z => z.id === x.ref.slice(4)); if (!rf) continue;
      if (!preview && ORDER.indexOf(rf.stage) > Math.max(r, 1)) continue;
      out.push({k, ic: 'book', html: `${head({title: x.title || rf.title}, 'مرجع من مدير البرنامج · ' + (OST[rf.stage] || ''), 'book')}${x.title ? `<p class="pp-sub">${esc(rf.title)}</p>` : ''}${rf.note ? `<p class="pp-p">${esc(rf.note)}</p>` : ''}${bodyP(x)}<div class="pp-files">${fileChips(rf.files || [])}</div>`});
    } else if (k === 'doc') {
      const d = window.KB && KB.find(z => z.id === x.ref); if (!d) continue;
      const read = !preview && (apProg().read || []).includes(d.id);
      out.push({k, ic: 'book', html: `${head({title: x.title || d.t}, 'مادة معرفية مقترحة لكم', 'book')}${x.title ? `<p class="pp-sub">${esc(d.t)}</p>` : ''}${d.d ? `<p class="pp-p">${esc(d.d)}</p>` : ''}${bodyP(x)}${read ? `<p class="pp-ok">${icon('check', 'sm')}اطّلعتم عليها من قبل</p>` : ''}`, btn: `<button class="btn pri" type="button" data-pp-doc="${esc(d.id)}">${icon('book', 'sm')}اطّلع الآن</button>`});
    } else if (k === 'event' || (k === 'countdown' && x.ref)) {
      const e = sched.find(z => z.id === x.ref); if (!e || e.status === 'cancelled') continue;
      const at = evAt(e); if (!at || at.getTime() + 3 * 3600e3 < now) continue;
      if (!preview && rank({stage: e.minStage || 'accepted'}) > Math.max(r, 1)) continue;
      const dd = new Date(e.date + 'T00:00:00'), cd = k === 'countdown';
      out.push({k, ic: cd ? 'alarm' : 'megaphone', html: `${head({title: x.title || e.title}, (EVT[e.type] || 'فعالية') + (cd ? ' · عدّ تنازلي' : ' قادمة'), cd ? 'alarm' : 'megaphone')}${x.title ? `<p class="pp-sub">${esc(e.title)}</p>` : ''}
        <div class="pp-ev"><span class="pp-date"><b>${dd.getDate()}</b><small>${dd.toLocaleDateString('ar-SA-u-ca-gregory', {month: 'long'})}</small></span><ul class="pp-meta">${[[ 'cal', dd.toLocaleDateString('ar-SA-u-ca-gregory-nu-latn', {weekday: 'long', day: 'numeric', month: 'long'})], ['clock', e.time], ['map', e.location], ['user', e.presenter]].filter(z => z[1]).map(z => `<li>${icon(z[0], 'sm')}${esc(z[1])}</li>`).join('')}</ul></div>
        ${cd ? `<div class="pp-cd" data-cd="${at.getTime()}"></div>` : ''}${bodyP(x)}`, btn: `${preview ? '' : `<button class="btn pri" type="button" data-pp-ics="${esc(e.id)}">${icon('cal', 'sm')}أضف لتقويمي</button>`}${e.link ? `<a class="btn" href="${esc(e.link)}" target="_blank" rel="noopener">${icon('link', 'sm')}رابط الحضور</a>` : ''}`});
    } else if (k === 'countdown') {
      const at = x.at ? new Date(x.at) : null; if (!at || isNaN(at) || at.getTime() < now) continue;
      out.push({k, ic: 'alarm', html: `${head({title: x.title || 'العدّ التنازلي'}, 'عدّ تنازلي', 'alarm')}<p class="pp-sub">${esc(at.toLocaleString('ar-SA-u-ca-gregory-nu-latn', {weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit'}))}</p><div class="pp-cd" data-cd="${at.getTime()}"></div>${bodyP(x)}`});
    } else if (k === 'subs') {
      let q = preview ? [] : vis('requests').filter(z => reqSt(z) !== 'accepted' && reqSt(z) !== 'submitted');
      if (!preview && !q.length) continue;
      q = q.sort((a, b) => String(a.due || '9').localeCompare(String(b.due || '9'))).slice(0, 4);
      out.push({k, ic: 'upload', html: `${head({title: x.title || 'تسليمات بانتظاركم'}, 'تذكير بالتسليمات', 'upload')}${bodyP(x)}${preview ? '<p class="pp-p muted">تظهر هنا لكل جمعية تسليماتها المطلوبة الأقرب موعداً، والمتأخرة باللون الأحمر.</p>' : `<ul class="pp-tasks">${q.map(z => { const n = z.due ? diffDays(z.due, t0) : null; return `<li><div><b>${esc(z.title)}</b><small>${esc(REQST[reqSt(z)] || '')}${z.due ? ' · ' + fmtD(z.due) : ''}${n != null ? ` · <span class="${n < 0 ? 'c-red' : n <= 3 ? 'c-amber' : ''}">${n < 0 ? 'متأخر ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}</span>` : ''}</small></div></li>`; }).join('')}</ul>`}`, btn: `<a class="btn pri" href="#deliveries" data-pp-go>${icon('upload', 'sm')}الذهاب للتسليمات</a>`});
    } else if (k === 'msg') {
      const to = String(x.btnTo || ''), url = /^https?:/i.test(to);
      out.push({k, ic: 'msg', html: `${x.img ? `<img class="pp-img" src="${esc(x.img)}" alt="">` : ''}${x.title ? `<h2 class="pp-t">${esc(x.title)}</h2>` : ''}${bodyP(x)}`, btn: x.btnLabel ? `<a class="btn pri" href="${esc(url ? to : '#' + (to || 'portal'))}"${url ? ' target="_blank" rel="noopener"' : ' data-pp-go'}>${esc(x.btnLabel)}${url ? ' ' + icon('link', 'sm') : ''}</a>` : ''});
    } else if (k === 'video') {
      const id = ytId(x.video); if (!id) continue;
      out.push({k, ic: 'present', html: `${head({title: x.title || 'شاهدوا'}, 'فيديو', 'present')}<div class="pp-vid" data-yt="${id}"><button type="button" class="pp-play" aria-label="تشغيل الفيديو"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span>▶</span></button></div>${bodyP(x)}`});
    } else if (k === 'cele') {
      const c = ctx.cele || (preview ? {stage: o ? OST[o.stage] : 'مقبولة', badges: []} : null); if (!c) continue;
      out.push({k, ic: 'medal', cele: 1, html: `<div class="pp-cele-ic">${icon('medal')}</div><div class="pp-kick">${icon('star', 'sm')}مبروك</div><h2 class="pp-t">${esc(x.title || (c.stage ? 'انتقلتم إلى مرحلة «' + c.stage + '»' : 'حصلتم على شارة جديدة'))}</h2>${c.stage && !x.title ? '<p class="pp-p">خطوة جديدة في رحلتكم بالبرنامج. نفخر بتقدمكم ونتطلع لما بعده.</p>' : ''}${c.badges && c.badges.length ? `<ul class="pp-badges">${c.badges.map(b => `<li>${icon('medal', 'sm')}${esc(b)}</li>`).join('')}</ul>` : ''}${bodyP(x)}`});
    }
  }
  return out;
}
function popOpen(slides, opts = {}) {
  if (!slides.length) return;
  let i = 0, tick = null;
  const B0 = (S.pub[(opts.p || {}).id] || {}).theme;
  openModal(`<div class="pp" dir="rtl"><button class="pp-x" type="button" data-close aria-label="إغلاق">${icon('x', 'sm')}</button>${opts.preview ? '<span class="pp-pv">معاينة</span>' : ''}
    <div class="pp-track">${slides.map((s, k) => `<section class="pp-s k-${s.k}${s.cele ? ' cele' : ''}" data-i="${k}"${k ? ' hidden' : ''} aria-roledescription="شريحة" aria-label="${k + 1} من ${slides.length}"><div class="pp-in">${s.html}</div>${s.btn ? `<div class="pp-btns">${s.btn}</div>` : ''}</section>`).join('')}</div>
    <footer class="pp-f">${slides.length > 1 ? `<div class="pp-dots" role="tablist">${slides.map((s, k) => `<button type="button" role="tab" data-go="${k}" aria-label="الشريحة ${k + 1}"${k ? '' : ' aria-selected="true"'}></button>`).join('')}</div>` : '<span></span>'}
    <div class="pp-nav">${slides.length > 1 ? `<button class="btn ghost" type="button" data-step="-1" disabled>السابق</button><button class="btn pri" type="button" data-step="1">التالي <span aria-hidden="true">←</span></button>` : `<button class="btn pri" type="button" data-close>تم</button>`}</div></footer></div>`, () => { clearInterval(tick); if (opts.onClose) opts.onClose(); });
  const box = $('#modal-root .mbox'); box.classList.add('pp-box');
  const fmtCd = ms => { const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return [[d, 'يوم'], [h, 'ساعة'], [m, 'دقيقة'], [ss, 'ثانية']].map(([v, l]) => `<span><b>${v}</b><small>${l}</small></span>`).join(''); };
  const cd = () => $$('#modal-root [data-cd]').forEach(el => { el.innerHTML = fmtCd(+el.dataset.cd - Date.now()); });
  cd(); tick = setInterval(cd, 1000);
  const show = (n, dir) => {
    if (n < 0 || n >= slides.length || n === i) return;
    const all = $$('#modal-root .pp-s'); all[i].hidden = true; all[n].hidden = false;
    all[n].classList.remove('in-n', 'in-p'); void all[n].offsetWidth; all[n].classList.add(dir > 0 ? 'in-n' : 'in-p'); i = n;
    $$('#modal-root .pp-dots button').forEach((b, k) => b.setAttribute('aria-selected', k === i ? 'true' : 'false'));
    const pv = $('#modal-root [data-step="-1"]'), nx = $('#modal-root [data-step="1"]');
    if (pv) pv.disabled = i === 0;
    if (nx) { nx.innerHTML = i === slides.length - 1 ? 'تم' : 'التالي <span aria-hidden="true">←</span>'; nx.dataset.last = i === slides.length - 1 ? '1' : ''; }
  };
  box.addEventListener('click', e => {
    const st = e.target.closest('[data-step]'); if (st) { if (st.dataset.last) { closeModal(true); return; } show(i + +st.dataset.step, +st.dataset.step); return; }
    const dg = e.target.closest('[data-go]'); if (dg) { show(+dg.dataset.go, +dg.dataset.go > i ? 1 : -1); return; }
    const pl = e.target.closest('.pp-play'); if (pl) { const v = pl.parentElement; v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0" title="فيديو" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`; return; }
    if (opts.preview) { if (e.target.closest('[data-pp-go],[data-pp-doc],[data-pp-ics]')) { e.preventDefault(); toast('في المعاينة لا تعمل الأزرار'); } return; }
    if (e.target.closest('[data-pp-go]')) { closeModal(true); return; }
    const dc = e.target.closest('[data-pp-doc]'); if (dc) { closeModal(true); ACT['ap-doc']({id: dc.dataset.ppDoc}); return; }
    const ic = e.target.closest('[data-pp-ics]'); if (ic) { apIcs(ic.dataset.ppIcs); return; }
  });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i + 1, 1); else if (e.key === 'ArrowRight') show(i - 1, -1); });
}
function popPreview(p, cards, back) {
  const o = S.data.orgs.find(z => z.projectId === p.id && z.stage !== 'excluded') || null;
  const sl = popSlides(cards, {o, p, preview: true});
  if (!sl.length) { toast('لا يوجد ما يُعرض الآن: تحقق من الفعالية أو الموعد أو المادة المختارة'); if (back) back(); return; }
  popOpen(sl, {preview: true, p, onClose: back});
}
const popDue = () => { try { sessionStorage.setItem('pmo-pop-due', '1'); } catch (e) {} };
function popMaybe() {
  if (!isAssoc() || S.ui.popDone || $('#modal-root').innerHTML || !S.loaded.has('popups')) return;
  const s = apState(), o = s.o, p = s.p; if (!o || !p || s.excluded) return;
  const k = 'pmo-pop-' + S.me.id; let last = 0, due = false;
  try { last = +localStorage.getItem(k) || 0; due = sessionStorage.getItem('pmo-pop-due') === '1'; } catch (e) {}
  if (!due && Date.now() - last < PP_GAP) { S.ui.popDone = true; return; }
  const t0 = todayStr();
  const cards = popsOf(p.id).filter(x => x.on !== false && (!x.from || x.from <= t0) && (!x.to || x.to >= t0) && (x.aud === 'stage' ? (x.stages || []).includes(o.stage) : x.aud === 'orgs' ? (x.orgIds || []).includes(o.id) : true));
  // التهنئة: مقارنة المرحلة والشارات بآخر ما شاهدته الجمعية
  const ck = 'pmo-cele-' + S.me.id, bd = apBadges(s).filter(b => b.on).map(b => b.t), cur = {r: rank(o), b: bd};
  let cele = null; try { const pr = JSON.parse(localStorage.getItem(ck) || 'null'); if (pr) { const nb = bd.filter(b => !(pr.b || []).includes(b)); if (cur.r > pr.r || nb.length) cele = {stage: cur.r > pr.r ? OST[o.stage] : '', badges: nb}; } } catch (e) {}
  const sl = popSlides(cards, {o, p, cele});
  S.ui.popDone = true;
  try { localStorage.setItem(ck, JSON.stringify(cur)); sessionStorage.removeItem('pmo-pop-due'); } catch (e) {}
  if (!sl.length) return;
  try { localStorage.setItem(k, String(Date.now())); } catch (e) {}
  popOpen(sl, {p});
}
const evRating = id => { const l = (S.data.feedback || []).filter(f => f.eventId === id); return l.length ? {avg: l.reduce((s, f) => s + (+f.rating || 0), 0) / l.length, n: l.length, list: l} : null; };
function evRatingHtml(e) {
  const r = evRating(e.id); if (!r) return '';
  return `<button class="ev-rate" data-act="ev-fb" data-id="${esc(e.id)}" title="تقييم الجمعيات">${icon('star', 'sm')}${r.avg.toFixed(1)} <small>(${r.n})</small></button>`;
}
function evFeedback(id) {
  const e = S.data.events.find(x => x.id === id), r = evRating(id); if (!r) return;
  const stars = v => `<span class="fb-st" aria-label="${v} من 5">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= v ? 'on' : ''}">★</i>`).join('')}</span>`;
  const list = r.list.slice().sort((x, y) => (+y.rating || 0) - (+x.rating || 0) || String(y.createdAt || '').localeCompare(String(x.createdAt || '')));
  const rated = new Set(list.map(f => f.org)), att = e ? (e.attendees || []).map(id => S.data.orgs.find(o => o.id === id)).filter(Boolean) : [];
  const miss = att.filter(o => !rated.has(o.name));
  openModal(`<h3>${icon('star', 'sm')}تقييم الجمعيات: ${esc(e ? e.title : '')}</h3><p class="muted">المتوسط <b>${r.avg.toFixed(1)}</b> من 5 · قيّمت ${r.n === 1 ? '<b>جمعية واحدة</b>' : r.n === 2 ? '<b>جمعيتان</b>' : `<b>${r.n}</b> ${r.n <= 10 ? 'جمعيات' : 'جمعية'}`}${att.length ? ` من ${att.length} حضرت (${Math.round(r.n * 100 / att.length)}%)` : ''} · ${list.filter(f => f.comment).length} بتعليق مكتوب</p>
  <div class="ev-dist">${[5, 4, 3, 2, 1].map(n => { const c = list.filter(f => +f.rating === n).length; return `<button type="button" class="fb-row" data-fbr="${n}"${c ? '' : ' disabled'} title="عرض من قيّم بـ ${n}"><span>${n} ${icon('star', 'sm')}</span>${apBar(c / r.n, 'gold')}<small>${c}</small></button>`; }).join('')}</div>
  <div class="fb-h"><h4>الجمعيات المقيِّمة</h4><button type="button" class="linkbtn" data-fbr="" hidden id="fb-all">عرض الكل</button></div>
  <ul class="fb-list">${list.map(f => `<li data-r="${+f.rating || 0}"><div class="fb-top"><b>${esc(f.org || 'جمعية')}</b>${stars(+f.rating || 0)}</div>${f.comment ? `<p>${esc(f.comment)}</p>` : '<p class="muted">بدون تعليق</p>'}<small class="muted">${[f.uname || (S.data.users.find(u => u.id === f.uid) || {}).name || '', f.createdAt ? fmtD(f.createdAt.slice(0, 10)) : ''].filter(Boolean).join(' · ')}</small></li>`).join('')}</ul>
  ${miss.length ? `<details class="fb-miss"><summary>حضرت ولم تقيّم بعد (${miss.length})</summary><ul>${miss.map(o => `<li>${esc(o.name)}</li>`).join('')}</ul></details>` : ''}
  <div class="mact"><button class="btn" data-close>إغلاق</button></div>`);
  const m = $('#modal-root'), all = m.querySelector('#fb-all');
  m.querySelectorAll('[data-fbr]').forEach(b => b.addEventListener('click', () => { const v = b.dataset.fbr;
    m.querySelectorAll('.fb-list li').forEach(li => { li.hidden = !!v && li.dataset.r !== v; }); m.querySelectorAll('.fb-row').forEach(x => x.classList.toggle('on', x.dataset.fbr === v)); all.hidden = !v; }));
  apAnimate($('#modal-root'));
}


/* ---------- معاينة الملفات المسلّمة في نافذة منبثقة دون مغادرة الصفحة ---------- */
function pvInfo(url) {
  let u; try { u = new URL(url); } catch (e) { return {kind: 'none'}; }
  const h = u.hostname, path = u.pathname;
  let m = path.match(/\/file\/d\/([\w-]{10,})/) || (h.includes('drive.google.com') && (u.searchParams.get('id') || '').match(/^([\w-]{10,})$/));
  if (m && h.includes('google.com')) return {kind: 'frame', src: 'https://drive.google.com/file/d/' + m[1] + '/preview', dl: 'https://drive.google.com/uc?export=download&id=' + m[1]};
  m = path.match(/\/(document|spreadsheets|presentation|forms)\/d\/([\w-]{10,})/);
  if (m && h.includes('docs.google.com')) return {kind: 'frame', src: `https://docs.google.com/${m[1]}/d/${m[2]}/${m[1] === 'forms' ? 'viewform?embedded=true' : 'preview'}`};
  m = path.match(/\/folders\/([\w-]{10,})/);
  if (m && h.includes('drive.google.com')) return {kind: 'frame', src: 'https://drive.google.com/embeddedfolderview?id=' + m[1] + '#grid', folder: 1};
  if (/\.(png|jpe?g|gif|webp|svg)$/i.test(path)) return {kind: 'img', src: url};
  if (/\.pdf$/i.test(path)) return {kind: 'frame', src: url};
  if (/(^|\.)(1drv\.ms|onedrive\.live\.com|sharepoint\.com)$/i.test(h)) return {kind: 'frame', src: url, maybe: 1};
  return {kind: 'none'};
}
function filePreview(url, title) {
  const i = pvInfo(url);
  const body = i.kind === 'img' ? `<div class="pv-img"><img src="${esc(i.src)}" alt="${esc(title)}"></div>`
    : i.kind === 'frame' ? `<div class="pv-frame"><div class="pv-load">${icon('clock', 'sm')}جارٍ تحميل المعاينة…</div><iframe src="${esc(i.src)}" title="معاينة ${esc(title)}" allow="autoplay" referrerpolicy="no-referrer"></iframe></div>${i.maybe ? '<p class="muted pv-note">إن لم تظهر المعاينة فمالك الملف لم يسمح بعرضه داخل صفحات أخرى؛ افتحه في تبويب جديد.</p>' : ''}`
    : `<div class="pv-none">${icon('link')}<b>لا تتوفر معاينة لهذا النوع من الروابط</b><small class="muted" dir="ltr">${esc(url.length > 90 ? url.slice(0, 90) + '…' : url)}</small></div>`;
  openModal(`<div class="pv"><div class="pv-h"><h3>${esc(title || 'معاينة الملف')}</h3><div class="pv-a"><a class="btn sm" href="${esc(url)}" target="_blank" rel="noopener">${icon('link', 'sm')}فتح في تبويب جديد</a>${i.dl ? `<a class="btn sm" href="${esc(i.dl)}" target="_blank" rel="noopener">${icon('download', 'sm')}تحميل</a>` : ''}<button class="btn sm" data-close aria-label="إغلاق">إغلاق</button></div></div>${body}</div>`, null, true);
  const f = $('#modal-root .pv-frame iframe'); if (f) f.addEventListener('load', () => f.parentElement.classList.add('ok'));
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-pv]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  e.preventDefault(); filePreview(a.getAttribute('href'), a.dataset.pv);
});

/* ---------- تفاصيل تسليم مطلوب من الجمعيات (نافذة منبثقة) ---------- */
function delGroup(pid, key) {
  const p = proj(pid); if (!p) return;
  const [title, due] = [key.slice(0, key.lastIndexOf('|')), key.slice(key.lastIndexOf('|') + 1)];
  const an = assocNames(pid), t0 = todayStr(), can = canOrgs(p);
  const list = S.data.requests.filter(q => q.projectId === pid && an.has(q.org) && q.title === title && (q.due || '') === due);
  if (!list.length) { closeModal(); return; }
  const q0 = list.slice().sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)))[0];
  const subsOf = q => S.data.submissions.filter(x => x.targetCol === 'requests' && x.targetId === q.id).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  const cnt = k => list.filter(q => reqSt(q) === k).length;
  const acc = cnt('accepted'), sub = cnt('submitted'), ret = cnt('returned'), open = cnt('open'), N = list.length;
  const late = due && due < t0, left = due ? diffDays(due, t0) : null;
  const orgRow = q => {
    const ss = subsOf(q), last = ss[0], st = reqSt(q), o = orgsOf(pid).find(x => x.name.trim() === q.org);
    const nm = o ? `<a href="#org-${esc(o.id)}" data-close>${esc(q.org)}</a>` : esc(q.org);
    const lateOrg = ['open', 'returned'].includes(st) && late;
    return `<li class="dg-org st-${st}"><div class="dg-o-h"><b>${nm}</b>${subTag(st)}${lateOrg ? `<span class="pill c-red">متأخرة ${diffDays(t0, due)} يوم</span>` : ''}${threadBtn(q, 'btn sm dg-th')}</div>
    ${last ? `<div class="dg-o-f"><a class="btn sm" href="${esc(last.link)}" target="_blank" rel="noopener" data-pv="${esc(last.title || title)}">${icon('eye', 'sm')}معاينة الملف</a><div><small><bdi>${esc(last.fileName || last.title || '')}</bdi>${last.fileSize ? ' · <bdi>' + kbSize(last.fileSize) + '</bdi>' : ''}</small><small class="muted">سُلِّم ${fmtD(localDate(last.submittedAt))}${last.submittedByName ? ' · ' + esc(last.submittedByName) : ''}${last.reviewedAt ? ' · رُوجع ' + fmtD(localDate(last.reviewedAt)) + (last.reviewedBy ? ' (' + esc(userName(last.reviewedBy)) + ')' : '') : ''}${ss.length > 1 ? ` · ${ss.length} نسخ` : ''}</small>${last.note ? `<small>ملاحظة الجمعية: ${esc(last.note)}</small>` : ''}${last.reviewNote ? `<small class="c-red">ملاحظة المراجعة: ${esc(last.reviewNote)}</small>` : ''}</div>
      ${can && last.status === 'submitted' ? `<div class="dg-o-a"><button class="btn sm pri" data-act="dg-rev" data-id="${esc(last.id)}" data-ok="1" data-pid="${esc(pid)}" data-key="${esc(key)}">قبول</button><button class="btn sm" data-act="dg-rev" data-id="${esc(last.id)}" data-ok="" data-pid="${esc(pid)}" data-key="${esc(key)}">إعادة مع ملاحظة</button></div>` : ''}</div>` : `<p class="muted dg-none">لم تسلّم بعد</p>`}</li>`;
  };
  const order = {submitted: 0, returned: 1, open: 2, accepted: 3};
  const seg = (n, cls, l) => n ? `<i class="${cls}" style="flex:${n}" title="${l}: ${n}"></i>` : '';
  openModal(`<div class="dg"><div class="dg-h"><small class="muted">${esc(p.name)}</small><h3>${esc(title)}</h3>
  <div class="dg-meta"><span class="pill ${late && acc < N ? 'c-red' : left !== null && left <= 2 ? 'c-amber' : 'c-done'}">${due ? `موعد التسليم ${fmtD(due)} · ${left < 0 ? 'مضى ' + -left + ' يوم' : left === 0 ? 'اليوم' : 'بعد ' + left + ' يوم'}` : 'بلا موعد'}</span>${q0.createdAt ? `<span class="muted">طُلب ${fmtD(localDate(q0.createdAt))}${q0.createdBy ? ' · ' + esc(userName(q0.createdBy)) : ''}</span>` : ''}</div></div>
  ${q0.details ? `<div class="dg-det"><small class="muted">المطلوب بالتفصيل</small><p>${esc(q0.details)}</p></div>` : ''}
  ${(q0.files || []).length ? `<div class="dg-det"><small class="muted">المستندات المرفقة مع الطلب</small>${fileChips(q0.files, 'sm')}</div>` : ''}${can ? `<div class="dg-det"><button class="btn sm" data-act="dg-files" data-pid="${esc(pid)}" data-key="${esc(key)}">${icon('link', 'sm')}${(q0.files || []).length ? 'تعديل المرفقات' : 'إرفاق مستند للجمعيات'}</button></div>` : ''}
  <div class="dg-stats"><div><b>${N}</b><small>جمعية مطلوب منها</small></div><div class="ok"><b>${acc}</b><small>مقبول</small></div><div class="wait"><b>${sub}</b><small>بانتظار مراجعتك</small></div><div class="ret"><b>${ret}</b><small>معاد للتعديل</small></div><div class="no"><b>${open}</b><small>لم تسلّم</small></div></div>
  <div class="dg-bar" aria-label="نسبة الإنجاز ${Math.round(acc / N * 100)}%">${seg(acc, 'ok', 'مقبول')}${seg(sub, 'wait', 'بانتظار المراجعة')}${seg(ret, 'ret', 'معاد')}${seg(open, 'no', 'لم تسلّم')}</div>
  <ul class="dg-orgs">${list.slice().sort((a, b) => order[reqSt(a)] - order[reqSt(b)] || a.org.localeCompare(b.org, 'ar')).map(orgRow).join('')}</ul>
  <div class="mact">${can && open + ret ? `<button class="btn" data-act="dg-copy" data-pid="${esc(pid)}" data-key="${esc(key)}">${icon('copy', 'sm')}نسخ تذكير للمتأخرين</button>` : ''}${isPMO() ? `<button class="btn danger" data-act="dg-del" data-pid="${esc(pid)}" data-key="${esc(key)}">${icon('trash', 'sm')}حذف التسليم</button>` : ''}<button class="btn" data-close>إغلاق</button></div></div>`, null, true);
  apAnimate($('#modal-root'));
}
/* ---------- بطاقة المهمة: التفاصيل وأدوات التحكم ---------- */
function taskCard(id) {
  const t = findIn('tasks', id); if (!t) return toast('المهمة غير موجودة أو حُذفت', 'err');
  const p = proj(t.projectId) || {}, ph = (p.phases || []).find(x => x.id === t.phaseId), t0 = todayStr();
  const ed = canEditTask(t), can = canManage(p), prog = t.status === 'done' ? 100 : +t.progress || 0;
  const late = t.status !== 'done' && t.dueDate && t.dueDate < t0, left = t.dueDate ? diffDays(t.dueDate, t0) : null;
  const dur = t.startDate && t.dueDate ? diffDays(t.dueDate, t.startDate) + 1 : null;
  const role = p.id && t.assigneeId ? teamRole(p, t.assigneeId) : '';
  const row = (k, v) => v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '';
  openModal(`<div class="tk-card">
  <div class="tk-head"><div class="tk-tags">${t.milestone ? '<span class="tag gold">معلم</span>' : '<span class="tag">مهمة</span>'}${statusTag(TST, t.status)}${late ? `<span class="pill c-red">متأخرة ${diffDays(t0, t.dueDate)} يوم</span>` : left !== null && t.status !== 'done' && left <= 3 ? `<span class="pill c-amber">${left === 0 ? 'تستحق اليوم' : 'بعد ' + left + ' يوم'}</span>` : ''}</div>
  <h3>${esc(t.title)}</h3>
  <p class="tk-path">${p.id ? `<a href="#project-${esc(p.id)}" data-act="tcard-open" data-id="${esc(t.id)}">${esc(p.name)}</a>` : ''}${ph ? ' ‹ ' + esc(ph.name) : ''}</p></div>
  <div class="tk-prog">${progBar(prog)}</div>
  <dl class="info tk-info">${row('المسؤول', esc(userName(t.assigneeId)) + (role ? ` <small class="muted">· ${esc(role)}</small>` : ''))}${row('الجهة المنفذة', t.org ? esc(t.org) : '')}
  ${row('البداية', t.startDate ? fmtD(t.startDate) : '')}${row('الاستحقاق', t.dueDate ? `<span class="${late ? 'c-red' : ''}">${fmtD(t.dueDate)}</span>` : '—')}
  ${row('المدة', dur ? dur + ' يوم' : '')}${row('اكتملت في', t.completedAt ? fmtD(t.completedAt) : '')}
  ${row('آخر تحديث', t.updatedAt ? fmtD(localDate(t.updatedAt)) + (t.updatedBy ? ' · ' + esc(userName(t.updatedBy)) : '') : '')}</dl>
  ${t.note ? `<div class="tk-note"><small class="muted">الوصف والملاحظات</small><p>${esc(t.note)}</p></div>` : ''}
  ${(t.links || []).length || t.link ? `<div class="tk-links"><small class="muted">الملفات والروابط</small>${linksHtml(t)}</div>` : ''}
  ${ed ? `<div class="tk-st"><small class="muted">تغيير الحالة</small><div class="seg" role="group" aria-label="الحالة">${opts(TST).map(([k, l]) => `<button class="${t.status === k ? 'on' : ''}" data-act="tcard-st" data-id="${esc(t.id)}" data-st="${k}" aria-pressed="${t.status === k}">${l}</button>`).join('')}</div></div>` : ''}
  <div class="mact tk-act">${ed ? `<button class="btn pri" data-act="tcard-edit" data-id="${esc(t.id)}">${icon('edit', 'sm')}${can ? 'تعديل المهمة' : 'تحديث الإنجاز'}</button>` : ''}${remBtn('tasks', t)}${p.id && !isPartner() ? `<button class="btn" data-act="tcard-open" data-id="${esc(t.id)}">فتح في المشروع</button>` : ''}${can ? `<button class="btn del" data-act="tcard-del" data-id="${esc(t.id)}">حذف</button>` : ''}<button class="btn" data-close>إغلاق</button></div></div>`, null);
}

/* ---------- البحث السريع Ctrl+K ---------- */
function paletteItems() {
  const out = [];
  if (isPartner()) {
    PNAV.forEach(([k, l]) => out.push({t: l, s: 'صفحة', go: () => go(k)}));
    out.push({t: 'رفع تسليم', s: 'إضافة', go: () => submitDelivery()});
    vis('tasks').forEach(t => out.push({t: t.title, s: 'مهمة · ' + TST[t.status], go: () => saveTask(t)}));
    vis('actions').forEach(a => out.push({t: a.title, s: 'إجراء · ' + AST[a.status], go: () => saveAction(a)}));
    vis('requests').forEach(q => out.push({t: q.title, s: 'تسليم مطلوب · ' + REQST[reqSt(q)], go: () => submitDelivery('requests', q.id)}));
    return out;
  }
  NAV.filter(n => !n[2] || n[2]()).forEach(([k, l]) => out.push({t: l, s: 'صفحة', go: () => go(k)}));
  const firstP = visibleProjects().find(canManage), firstW = visibleProjects().find(canWork);
  if (firstP) {
    out.push({t: 'مهمة جديدة', s: 'إضافة', go: () => saveTask(null, firstP.id)}, {t: 'إجراء جديد', s: 'إضافة', go: () => saveAction(null, firstP.id)}, {t: 'اجتماع جديد', s: 'إضافة', go: () => saveMeeting(null, firstP.id)}, {t: 'تقرير حالة أسبوعي', s: 'إضافة', go: () => newReport(firstP.id, 'weekly')});
  }
  if (firstW) out.push({t: 'جمعية جديدة', s: 'إضافة', go: () => saveOrg(null, firstW.id)});
  visibleProjects().forEach(p => out.push({t: p.name, s: 'مشروع', go: () => go('project-' + p.id)}));
  const tab = (pid, t) => () => { S.ui.ptab = t; go('project-' + pid); render(); };
  vis('tasks').forEach(t => out.push({t: t.title, s: 'مهمة · ' + TST[t.status] + ' · ' + userName(t.assigneeId), go: () => canEditTask(t) ? saveTask(t) : tab(t.projectId, 'plan')()}));
  vis('orgs').forEach(o => out.push({t: o.name, s: 'جمعية · ' + OST[o.stage], go: () => go('org-' + o.id)}));
  vis('actions').forEach(a => out.push({t: a.title, s: 'إجراء · ' + AST[a.status] + ' · ' + userName(a.ownerId), go: tab(a.projectId, 'actions')}));
  vis('events').forEach(e => out.push({t: e.title, s: EVT[e.type] + ' · ' + fmtD(e.date), go: tab(e.projectId, 'events')}));
  vis('risks').forEach(r => out.push({t: r.title, s: RTYPE[r.type] + ' · الدرجة ' + score(r), go: tab(r.projectId, 'risks')}));
  vis('meetings').forEach(m => out.push({t: m.title, s: 'اجتماع · ' + fmtD(m.date), go: () => viewMeeting(m.id)}));
  vis('indicators').forEach(i => out.push({t: i.name, s: 'مؤشر · ' + indFmt(i, indVal(i)) + (+i.target ? ' من ' + indFmt(i, +i.target) : ''), go: () => drillInd(i)}));
  return out;
}
const norm = x => String(x || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ًٌٍَُِّْـ]/g, '');
function openPalette() {
  if (!S.me || !['pmo', 'pm', 'exec', 'member', 'partner', 'assoc', 'consultant'].includes(role())) return;
  const all = paletteItems();
  let sel = 0, res = [];
  openModal(`<div class="pal"><input id="pal-q" placeholder="ابحث عن مهمة أو جمعية أو إجراء أو صفحة، أو اكتب «جديد»…" autocomplete="off" aria-label="بحث"><ul id="pal-r" role="listbox"></ul><p class="muted pal-h">↑↓ للتنقل · Enter للفتح · Esc للإغلاق</p></div>`);
  const q = $('#pal-q'), ul = $('#pal-r');
  const draw = () => {
    const words = norm(q.value).split(/\s+/).filter(Boolean);
    res = (words.length ? all.filter(x => { const h = norm(x.t + ' ' + x.s); return words.every(w => h.includes(w)); }) : all.filter(x => x.s === 'صفحة' || x.s === 'إضافة')).slice(0, 40);
    sel = Math.min(sel, Math.max(0, res.length - 1));
    ul.innerHTML = res.length ? res.map((x, k) => `<li role="option" aria-selected="${k === sel}" class="${k === sel ? 'on' : ''}" data-k="${k}"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></li>`).join('') : '<li class="none">لا نتائج</li>';
    const on = ul.querySelector('.on'); if (on) on.scrollIntoView({block: 'nearest'});
  };
  const pick = k => { const x = res[k]; if (!x) return; modalCancel = null; closeModal(); x.go(); };
  q.addEventListener('input', () => { sel = 0; draw(); });
  q.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, res.length - 1); draw(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); } else if (e.key === 'Enter') { pick(sel); e.preventDefault(); } });
  ul.addEventListener('click', e => { const li = e.target.closest('li[data-k]'); if (li) pick(+li.dataset.k); });
  draw(); q.focus();
}


/* ---------- بوابة الجهات الشريكة ---------- */
const subsOf = (col, id) => S.data.submissions.filter(x => x.targetCol === col && x.targetId === id).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
const subTag = st => `<span class="pill c-${{submitted: 'amber', accepted: 'green', returned: 'red'}[st] || 'hold'}">${esc(SUBST[st] || REQST[st] || REQST.open)}</span>`;
const reqSt = q => q.status || 'open';
function dueTxt(d, done) {
  if (!d) return '—';
  const n = diffDays(d, todayStr());
  return `${fmtD(d)}${done ? '' : `<br><small class="${n < 0 ? 'c-red' : n <= 3 ? 'c-amber' : 'muted'}">${n < 0 ? 'متأخر ' + -n + ' يوم' : n === 0 ? 'اليوم' : 'بعد ' + n + ' يوم'}</small>`}`;
}
function partnerItems() {
  const t0 = todayStr(), out = [];
  vis('requests').filter(q => reqSt(q) !== 'accepted').forEach(q => out.push({kind: 'تسليم مطلوب', col: 'requests', x: q, title: q.title, due: q.due, st: REQST[reqSt(q)], open: reqSt(q) !== 'submitted'}));
  vis('tasks').filter(t => t.status !== 'done').forEach(t => out.push({kind: 'مهمة', col: 'tasks', x: t, title: t.title, due: t.dueDate, st: TST[t.status], open: true}));
  vis('actions').filter(a => a.status !== 'done').forEach(a => out.push({kind: 'إجراء', col: 'actions', x: a, title: a.title, due: a.dueDate, st: AST[a.status], open: true}));
  return out.sort((a, b) => String(a.due || '9').localeCompare(String(b.due || '9')));
}
function itemActs(it) {
  const x = it.x;
  if (it.col === 'requests') return `<button class="btn sm pri" data-act="submit" data-col="requests" data-id="${esc(x.id)}">رفع التسليم</button>`;
  return `${it.col === 'tasks' ? `<button class="btn sm" data-act="edit-task" data-id="${esc(x.id)}">تحديث الحالة</button>` : `<button class="btn sm" data-act="edit-action" data-id="${esc(x.id)}">تحديث</button>`} <button class="btn sm" data-act="submit" data-col="${it.col}" data-id="${esc(x.id)}">رفع تسليم</button>`;
}
function noOrg() {
  return `<div class="head"><div><h1>بوابة الجهات الشريكة</h1></div></div><section class="panel">${empty('لم تُربط بجهتك بعد. يحدد مدير مكتب المشاريع اسم الجهة في ملفك، ثم تظهر هنا المهام والتسليمات المطلوبة منكم.')}</section>`;
}
function portalView() {
  if (!myOrg()) return noOrg();
  const t0 = todayStr(), items = partnerItems(), late = items.filter(i => i.due && i.due < t0 && i.open);
  const reqs = vis('requests'), subs = vis('submissions').sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  const ps = [...new Set([...items.map(i => i.x.projectId), ...reqs.map(q => q.projectId)])].map(proj).filter(Boolean);
  if (isAssoc() && S.me.projectId && !ps.some(p => p.id === S.me.projectId) && proj(S.me.projectId)) ps.push(proj(S.me.projectId));
  const pm = ps.map(p => user(p.managerId) || {name: userName(p.managerId)});
  const journey = isAssoc() ? assocJourney() : '';
  return `<div class="head"><div><h1>بوابة ${esc(myOrg())}</h1><p>${ps.map(p => esc(p.name)).join('، ') || 'لا توجد مشاريع مرتبطة بعد'} · ${fmtD(t0)}</p></div><div class="tools"><button class="btn pri" data-act="submit">رفع تسليم</button></div></div>
  <div class="kpis">
    <div class="kpi"><small>${icon('tasks', 'sm')}مطلوب منكم</small><b>${items.filter(i => i.open).length}</b><span>مهام وإجراءات وتسليمات مفتوحة</span></div>
    <div class="kpi${late.length ? ' warn' : ''}"><small>${icon('clock', 'sm')}متأخرة</small><b>${late.length}</b><span>تجاوزت موعدها</span></div>
    <div class="kpi"><small>${icon('upload', 'sm')}بانتظار المراجعة</small><b>${subs.filter(x => x.status === 'submitted').length}</b><span>تسليمات أرسلتموها</span></div>
    <div class="kpi${subs.some(x => x.status === 'returned') ? ' warn' : ''}"><small>${icon('info', 'sm')}معادة للتعديل</small><b>${subs.filter(x => x.status === 'returned').length}</b><span>تحتاج إعادة رفع</span></div>
    <div class="kpi"><small>${icon('check', 'sm')}مقبولة</small><b>${subs.filter(x => x.status === 'accepted').length}</b><span>من ${subs.length} تسليم</span></div>
  </div>
  ${journey}
  <div class="grid g2">
  <section class="panel" style="grid-column:1/-1"><h2>${icon('tasks', 'sm')}المطلوب منكم حسب الموعد</h2>${items.length ? `<ul class="list">${items.slice(0, 12).map(i => { const n = i.due ? diffDays(i.due, t0) : 99; return `<li>${lvDot(n < 0 ? 'high' : n <= 3 ? 'medium' : 'low')}<div style="flex:1"><b>${esc(i.title)}</b><small>${esc(i.kind)} · ${esc(i.st)} · ${i.due ? fmtD(i.due) + (n < 0 ? ` · <span class="c-red">متأخر ${-n} يوم</span>` : n === 0 ? ' · اليوم' : ` · بعد ${n} يوم`) : 'بلا موعد'}</small></div><div class="tools">${itemActs(i)}</div></li>`; }).join('')}</ul>` : empty('لا يوجد مطلوب منكم حالياً')}</section>
  <section class="panel"><h2>${icon('inbox', 'sm')}آخر التسليمات <a href="#deliveries">الكل</a></h2>${subs.length ? `<ul class="list">${subs.slice(0, 6).map(x => `<li><div style="flex:1"><b>${esc(x.title)}</b><small>${fmtD(localDate(x.submittedAt))}${x.reviewNote ? ' · ملاحظة المراجع: ' + esc(x.reviewNote) : ''}</small></div>${subTag(x.status)}</li>`).join('')}</ul>` : empty('لم ترفعوا أي تسليم بعد')}</section>
  <section class="panel"><h2>${icon('chats', 'sm')}للتواصل</h2>${pm.length ? `<dl class="info">${pm.map((u, k) => `<div><dt>مدير المشروع · ${esc(ps[k].name)}</dt><dd>${esc(u.name)}${u.email ? `<br><small dir="ltr">${esc(u.email)}</small>` : ''}${u.phone ? `<br><small dir="ltr">${esc(u.phone)}</small>` : ''}</dd></div>`).join('')}</dl>` : empty('—')}<p class="muted" style="font-size:13px">ارفعوا الملفات على Google Drive أو OneDrive، واجعلوا الرابط متاحاً للعرض، ثم الصقوه في نموذج «رفع تسليم».</p></section></div>`;
}
function ptasksView() {
  if (!myOrg()) return noOrg();
  const t0 = todayStr(), show = S.ui.pshow || 'open';
  let ts = vis('tasks'), as = vis('actions'), rq = vis('requests');
  if (show === 'open') { ts = ts.filter(t => t.status !== 'done'); as = as.filter(a => a.status !== 'done'); rq = rq.filter(q => reqSt(q) !== 'accepted'); }
  const rrow = q => { const st = reqSt(q); return `<tr><td><b>${esc(q.title)}</b>${q.details ? `<br><small class="muted">${esc(q.details)}</small>` : ''}${fileChips(q.files, 'sm')}</td><td>تسليم</td><td>${esc((proj(q.projectId) || {}).name || '')}</td><td class="n">${dueTxt(q.due, st === 'accepted')}</td><td>${subTag(st)}</td><td></td><td class="acts">${threadBtn(q)}${st !== 'accepted' ? `<button class="btn sm${st === 'submitted' ? '' : ' pri'}" data-act="submit" data-col="requests" data-id="${esc(q.id)}">${st === 'open' ? 'رفع التسليم' : 'رفع نسخة جديدة'}</button>` : ''}</td></tr>`; };
  const row = (col, x, st, due) => `<tr><td><b>${esc(x.title)}</b>${x.note ? `<br><small class="muted">${esc(x.note)}</small>` : ''}${linksHtml(x)}</td><td>${col === 'tasks' ? 'مهمة' : 'إجراء'}</td><td>${esc((proj(x.projectId) || {}).name || '')}</td><td class="n">${dueTxt(due, x.status === 'done')}</td><td>${statusTag(col === 'tasks' ? TST : AST, x.status)}</td><td>${col === 'tasks' ? progBar(x.status === 'done' ? 100 : +x.progress || 0) : ''}</td><td class="acts">${x.status !== 'done' ? itemActs({col, x}) : ''}</td></tr>`;
  const rows = [...ts.map(t => [t.dueDate, row('tasks', t, t.status, t.dueDate)]), ...as.map(a => [a.dueDate, row('actions', a, a.status, a.dueDate)]), ...rq.map(q => [q.due, rrow(q)])].sort((a, b) => String(a[0]).localeCompare(String(b[0]))).map(x => x[1]);
  return `<div class="head"><div><h1>المهام والتسليمات المطلوبة من ${esc(myOrg())}</h1><p>حدّثوا حالة كل مهمة، وارفعوا التسليمات المطلوبة، واضغطوا «السجل» لتفاصيل أي تسليم</p></div><div class="tools"><div class="seg"><button class="${show === 'open' ? 'on' : ''}" data-act="pshow" data-id="open">المفتوحة</button><button class="${show === 'all' ? 'on' : ''}" data-act="pshow" data-id="all">الكل</button></div></div></div>
  <section class="panel">${rows.length ? `<div class="scroll"><table class="stack"><thead><tr><th>البند</th><th>النوع</th><th>المشروع</th><th>الموعد</th><th>الحالة</th><th>الإنجاز</th><th></th></tr></thead><tbody>${rows.join('')}</tbody></table></div>` : empty('لا توجد مهام أو تسليمات مطلوبة من جهتكم')}</section>`;
}
function deliveriesView() {
  if (!myOrg()) return noOrg();
  const reqs = vis('requests').sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const subs = vis('submissions').sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  const target = x => { if (x.targetCol === 'general') return 'تسليم عام'; const c = {requests: S.data.requests, tasks: S.data.tasks, actions: S.data.actions}[x.targetCol]; const t = c && c.find(y => y.id === x.targetId); return t ? t.title : '—'; };
  return `<div class="head"><div><h1>التسليمات</h1><p>التسليمات المطلوبة من ${esc(myOrg())} وحالة مراجعتها</p></div><div class="tools"><button class="btn pri" data-act="submit">رفع تسليم</button></div></div>
  <section class="panel"><h2>${icon('upload', 'sm')}التسليمات المطلوبة</h2>${reqs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المطلوب</th><th>الموعد</th><th>الحالة</th><th>آخر ملاحظة</th><th></th></tr></thead><tbody>
  ${reqs.map(q => { const last = subsOf('requests', q.id)[0]; return `<tr><td><b>${esc(q.title)}</b>${q.details ? `<br><small class="muted">${esc(q.details)}</small>` : ''}${fileChips(q.files, 'sm')}</td><td class="n">${dueTxt(q.due, reqSt(q) === 'accepted')}</td><td>${subTag(reqSt(q))}</td><td>${last && last.reviewNote ? esc(last.reviewNote) : '—'}</td><td class="acts">${threadBtn(q)}${reqSt(q) !== 'accepted' ? `<button class="btn sm${reqSt(q) === 'submitted' ? '' : ' pri'}" data-act="submit" data-col="requests" data-id="${esc(q.id)}">${reqSt(q) === 'open' ? 'رفع التسليم' : 'رفع نسخة جديدة'}</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>` : empty('لا توجد تسليمات مطلوبة حالياً')}</section>
  <section class="panel" style="margin-top:16px"><h2>${icon('history', 'sm')}سجل ما رفعتموه (${subs.length})</h2>${subs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>التسليم</th><th>مرتبط بـ</th><th>أُرسل في</th><th>الحالة</th><th>ملاحظة المراجع</th></tr></thead><tbody>
  ${subs.map(x => `<tr><td><a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}">${esc(x.title)}</a>${x.note ? `<br><small class="muted">${esc(x.note)}</small>` : ''}</td><td>${esc(target(x))}</td><td class="n">${fmtD(localDate(x.submittedAt))}<br><small class="muted">${esc(x.submittedByName || '')}</small></td><td>${subTag(x.status)}</td><td>${esc(x.reviewNote || '—')}</td></tr>`).join('')}
  </tbody></table></div>` : empty('لم ترفعوا أي تسليم بعد')}</section>`;
}
/* رفع التسليم مباشرة إلى Google Drive عبر سكربت Apps Script (CFG.driveHook) */
const DRIVE_MAX_MB = 25;
function driveUpload(opts, cur, curT) {
  let file = null, mode = 'file';
  openModal(`<div class="du"><h3>${icon('upload', 'sm')} رفع تسليم</h3>
  <label class="muted">مرتبط بـ<select id="du-t">${opts.map(([k, l]) => `<option value="${esc(k)}"${k === cur ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>
  <label class="muted">عنوان التسليم<input id="du-title" value="${esc(curT)}" required></label>
  <div id="du-filebox"><label class="du-drop" id="du-drop" tabindex="0"><input type="file" id="du-file" hidden><span class="du-ic">${icon('upload')}</span><b>اسحب الملف هنا أو اضغط للاختيار</b><small>PDF أو Word أو Excel أو صور · حتى ${DRIVE_MAX_MB} م.ب · يُحفظ مباشرة في Google Drive</small></label>
  <div class="du-file" id="du-sel" hidden></div></div>
  <div id="du-linkbox" hidden><label class="muted">رابط الملف<input id="du-link" type="url" dir="ltr" placeholder="https://"></label><small class="muted">للملفات الأكبر من ${DRIVE_MAX_MB} م.ب: ارفعها على Drive أو OneDrive بمشاركة «لأي شخص لديه الرابط» والصق الرابط.</small></div>
  <button type="button" class="linkbtn" id="du-mode">ملفي كبير: أرسل رابطاً بدلاً من ذلك</button>
  <label class="muted">ملاحظات للمراجع<textarea id="du-note" rows="3"></textarea></label>
  <div class="du-prog" id="du-prog" hidden><span class="ap-bar gold"><i></i></span><small id="du-st">جارٍ الرفع إلى Google Drive…</small></div>
  <p class="err" id="du-err"></p>
  <div class="mact"><button class="btn pri" id="du-go">إرسال للمراجعة</button><button class="btn" data-close>إلغاء</button></div></div>`);
  const $m = q => $('#modal-root ' + q), err = t => { $m('#du-err').textContent = t || ''; };
  const pick = f => {
    err(''); if (!f) return;
    if (f.size > DRIVE_MAX_MB * 1048576) { err(`حجم الملف ${(f.size / 1048576).toFixed(1)} م.ب، والحد ${DRIVE_MAX_MB} م.ب. أرسل رابطاً بدلاً من ذلك.`); return; }
    file = f; const sel = $m('#du-sel'); sel.hidden = false; $m('#du-drop').hidden = true;
    sel.innerHTML = `<span class="kb-type t-${(kbType({x: (f.name.split('.').pop() || '').toLowerCase()}) || [])[1] || 'oth'}">${esc((f.name.split('.').pop() || '').toUpperCase())}</span><div><b>${esc(f.name)}</b><small>${kbSize(f.size)}</small></div><button type="button" class="btn sm" id="du-x">تغيير</button>`;
    $m('#du-x').onclick = () => { file = null; sel.hidden = true; $m('#du-drop').hidden = false; $m('#du-file').value = ''; };
  };
  $m('#du-file').onchange = e => pick(e.target.files[0]);
  const drop = $m('#du-drop');
  drop.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); $m('#du-file').click(); } };
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => pick(e.dataTransfer.files[0]));
  $m('#du-t').onchange = e => { const o = opts.find(x => x[0] === e.target.value); if (o) $m('#du-title').value = o[1].replace(/^[^:]+:\s*/, ''); };
  $m('#du-mode').onclick = () => { mode = mode === 'file' ? 'link' : 'file'; $m('#du-filebox').hidden = mode !== 'file'; $m('#du-linkbox').hidden = mode !== 'link'; $m('#du-mode').textContent = mode === 'file' ? 'ملفي كبير: أرسل رابطاً بدلاً من ذلك' : 'رفع ملف من جهازي بدلاً من ذلك'; err(''); };
  $m('#du-go').onclick = async () => {
    const title = $m('#du-title').value.trim(), note = $m('#du-note').value.trim(), target = $m('#du-t').value;
    if (!title) return err('اكتب عنوان التسليم');
    const [tc, tid] = target.split(':');
    const tgt = tc === 'general' ? {projectId: (visibleProjects()[0] || {}).id || S.me.projectId, org: myOrg()} : findIn(tc, tid);
    if (!tgt || !tgt.projectId) return err('تعذّر تحديد المشروع، تواصلوا مع مدير المشروع');
    let link = '', extra = {};
    const go = $m('#du-go'); go.disabled = true;
    try {
      if (mode === 'link') { link = $m('#du-link').value.trim(); if (!/^https?:\/\//i.test(link)) { go.disabled = false; return err('الرابط يجب أن يبدأ بـ https://'); } }
      else {
        if (!file) { go.disabled = false; return err('اختر الملف أولاً'); }
        $m('#du-prog').hidden = false; $m('#du-st').textContent = 'جارٍ تجهيز الملف…';
        const data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(new Error('تعذّرت قراءة الملف')); r.readAsDataURL(file); });
        $m('#du-st').textContent = 'جارٍ الرفع إلى Google Drive… لا تغلق النافذة';
        const idToken = await B().idToken();
        const resp = await fetch(CFG.driveHook, {method: 'POST', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify({idToken, projectId: tgt.projectId, org: tgt.org || myOrg(), title, note, fileName: file.name, mimeType: file.type || 'application/octet-stream', data})});
        const j = await resp.json().catch(() => ({ok: false, error: 'استجابة غير متوقعة من خادم الرفع'}));
        if (!j.ok) throw new Error(j.error || 'تعذّر الرفع');
        link = j.url; extra = {driveId: j.id, fileName: file.name, fileSize: file.size};
        $m('#du-st').textContent = 'رُفع الملف، جارٍ تسجيل التسليم…';
      }
      const p = proj(tgt.projectId);
      await B().add('submissions', {projectId: tgt.projectId, org: tgt.org || myOrg(), targetCol: tc, targetId: tid, title, link, note, status: 'submitted', submittedBy: S.me.id, submittedByName: S.me.name, submittedAt: nowISO(), access: p ? projAccess(p) : [], ...extra});
      if (tc === 'requests') await B().update('requests', tid, {status: 'submitted', updatedAt: nowISO(), updatedBy: S.me.id});
      closeModal(); toast(mode === 'file' ? 'رُفع الملف إلى Google Drive وأُرسل التسليم للمراجعة' : 'أُرسل التسليم للمراجعة');
    } catch (e) { console.error(e); go.disabled = false; $m('#du-prog').hidden = true; err(errMsg(e) || String(e.message || e)); }
  };
}
async function submitDelivery(col, id) {
  const opts = [...vis('requests').filter(q => reqSt(q) !== 'accepted').map(q => ['requests:' + q.id, 'تسليم مطلوب: ' + q.title]), ...vis('tasks').filter(t => t.status !== 'done').map(t => ['tasks:' + t.id, 'مهمة: ' + t.title]), ...vis('actions').filter(a => a.status !== 'done').map(a => ['actions:' + a.id, 'إجراء: ' + a.title]), ['general:', 'تسليم عام (غير مرتبط بطلب)']];
  const cur = col && id ? col + ':' + id : opts[0][0], curT = (opts.find(o => o[0] === cur) || opts[0])[1].replace(/^[^:]+:\s*/, '');
  if (CFG.driveHook && S.mode === 'firebase') return driveUpload(opts, cur, curT);
  const v = await formModal({title: 'رفع تسليم', submit: 'إرسال للمراجعة', values: {target: cur, title: curT}, fields: [
    {k: 'target', label: 'مرتبط بـ', type: 'select', req: true, options: opts, wide: true},
    {k: 'title', label: 'عنوان التسليم', req: true, wide: true},
    {k: 'link', label: 'رابط الملف', type: 'url', req: true, wide: true, hint: 'ارفع الملف على Google Drive أو OneDrive، وفعّل المشاركة «لأي شخص لديه الرابط»، ثم الصق الرابط هنا'},
    {k: 'note', label: 'ملاحظات للمراجع', type: 'textarea', wide: true}]});
  if (!v) return;
  if (!/^https?:\/\//i.test(v.link)) { toast('الرابط يجب أن يبدأ بـ \u2066https://\u2069', 'err'); return; }
  const [tc, tid] = v.target.split(':');
  const tgt = tc === 'general' ? {projectId: (visibleProjects()[0] || {}).id || S.me.projectId, org: myOrg()} : findIn(tc, tid);
  if (!tgt || !tgt.projectId) { toast('تعذّر تحديد المشروع، تواصلوا مع مدير المشروع', 'err'); return; }
  const p = proj(tgt.projectId);
  await run(async () => {
    await B().add('submissions', {projectId: tgt.projectId, org: tgt.org || myOrg(), targetCol: tc, targetId: tid, title: v.title, link: v.link, note: v.note, status: 'submitted', submittedBy: S.me.id, submittedByName: S.me.name, submittedAt: nowISO(), access: p ? projAccess(p) : []});
    if (tc === 'requests') await B().update('requests', tid, {status: 'submitted', updatedAt: nowISO(), updatedBy: S.me.id});
  }, 'أُرسل التسليم للمراجعة');
}


function scorePair(t, pre, post) {
  const has = +post > 0 || +pre > 0, mx = Math.max(100, +pre || 0, +post || 0);
  return `<div class="pp"><b>${t}</b>${has ? `<div class="pp-row"><span>القبلي</span><div class="bar"><i style="width:${(+pre || 0) / mx * 100}%;background:var(--gray)"></i></div><span>${pre === '' || pre == null ? '—' : num(pre)}</span></div><div class="pp-row"><span>البعدي</span><div class="bar"><i style="width:${(+post || 0) / mx * 100}%"></i></div><span>${+post > 0 ? num(post) : '—'}</span></div>${+post > 0 && pre !== '' && pre != null ? `<small class="muted">التحسن ${signed(+post - +pre)} نقطة</small>` : ''}` : '<small class="muted">تظهر بعد القياس</small>'}</div>`;
}
function assocJourney() {
  const o = vis('orgs')[0];
  if (!o) return `<section class="panel">${empty('جارٍ تحميل بيانات جمعيتكم… إن استمر ظهور هذه الرسالة فتواصلوا مع مدير المشروع.')}</section>`;
  const r = rank(o), a = o.attN ? {n: +o.attN, a: +o.attA, pct: +o.attA / +o.attN * 100} : (S.mode === 'demo' ? orgAtt(o) : null), t0 = todayStr();
  const up = scheduleOf(o.projectId).filter(e => e.status === 'planned' && e.date >= t0 && rank({stage: e.minStage || 'accepted'}) <= Math.max(r, 0)).slice(0, 5);
  const flags = [['أتمت ورش التأسيس', o.foundationDone || r >= 3], ['الجلسة الاستشارية', o.sessionDone], ['وحدة الإسناد', o.unitDone], ['تقديم عرض عبر اعتماد', o.offerSubmitted], ['ترسية', o.awarded]];
  return `<section class="panel"><h2>${icon('map', 'sm')}مسيرة ${esc(o.name)} في المسرعة</h2><div class="stepper">${ORDER.map((st, k) => `<div class="${o.stage === 'excluded' ? '' : k < r ? 'done' : k === r ? 'cur' : ''}"><i>${k + 1}</i><span>${OST[st]}</span></div>`).join('')}</div>${o.stage === 'excluded' ? '<p class="c-red">الجمعية خارج المسار حالياً، تواصلوا مع مدير المشروع.</p>' : ''}</section>
  <div class="grid g2" style="margin:16px 0">
  <section class="panel"><h2>${icon('users', 'sm')}الحضور</h2>${a ? `<div style="display:flex;gap:16px;align-items:center">${ring(a.pct, 84)}<div><b style="font-size:22px">${a.a} من ${a.n}</b><br><span class="muted">فعالية حضرتموها</span><br>${a.pct >= ATT_MIN() ? '<span class="tag ok">تستوفون شرط الانتقال</span>' : `<span class="tag" style="color:var(--red)">الانتقال للمرحلة التالية يتطلب ${ATT_MIN()}% حضوراً</span>`}</div></div>` : empty('يظهر بعد أول ورشة')}</section>
  <section class="panel"><h2>${icon('present', 'sm')}الورش والفعاليات القادمة</h2>${up.length ? `<ul class="list">${up.map(e => `<li><span class="dot k-ev"></span><div><b>${esc(e.title)}</b><small>${fmtD(e.date)} · ${esc(EVT[e.type] || '')}${e.presenter ? ' · ' + esc(e.presenter) : ''}</small></div></li>`).join('')}</ul>` : empty('لا توجد فعاليات قادمة لمرحلتكم الآن')}</section>
  <section class="panel"><h2>${icon('chart', 'sm')}نتائج القياس</h2>${scorePair('القياس المعرفي', o.knowPre, o.knowPost)}${scorePair('مقياس الجاهزية', o.readyPre, o.readyPost)}</section>
  <section class="panel"><h2>${icon('medal', 'sm')}الإنجازات</h2><ul class="checks2">${flags.map(([l, v]) => `<li class="${v ? 'on' : ''}">${v ? '✓' : '○'} ${l}</li>`).join('')}</ul></section></div>`;
}


function assocDeliveriesPanel(p, can) {
  const an = assocNames(p.id), t0 = todayStr();
  const reqs = S.data.requests.filter(q => q.projectId === p.id && an.has(q.org));
  const subs = S.data.submissions.filter(x => x.projectId === p.id && an.has(x.org));
  if (!reqs.length && !subs.length) return '';
  const pend = subs.filter(x => x.status === 'submitted').sort((a, b) => String(a.submittedAt).localeCompare(String(b.submittedAt)));
  const orgLink = name => { const o = orgsOf(p.id).find(x => x.name.trim() === name); return o ? `<a href="#org-${esc(o.id)}">${esc(name)}</a>` : esc(name); };
  const target = x => { if (x.targetCol === 'general') return 'تسليم عام'; const c = {requests: S.data.requests, tasks: S.data.tasks, actions: S.data.actions}[x.targetCol]; const t = c && c.find(y => y.id === x.targetId); return t ? t.title : '—'; };
  const groups = {};
  reqs.forEach(q => { const k = q.title + '|' + q.due; (groups[k] = groups[k] || {title: q.title, due: q.due, list: []}).list.push(q); });
  const G = Object.values(groups).sort((a, b) => String(a.due).localeCompare(String(b.due)));
  return `<section class="panel" style="margin-top:16px"><h2>${icon('upload', 'sm')}تسليمات الجمعيات <small class="muted" style="font-weight:400">${pend.length ? `<span class="c-amber">${pend.length} بانتظار مراجعتك</span>` : 'لا شيء بانتظار المراجعة'}</small></h2>
  ${pend.length ? `<h3 class="ksec">بانتظار المراجعة</h3><ul class="list">${pend.map(x => `<li data-rid="${esc(x.id)}"><div style="flex:1"><a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}"><b>${esc(x.title)}</b></a><small>${orgLink(x.org)} · مرتبط بـ: ${esc(target(x))} · ${fmtD(localDate(x.submittedAt))}${x.note ? ' · ' + esc(x.note) : ''}</small></div>${can ? `<div class="tools">${x.targetCol === 'requests' ? `<button class="btn sm" data-act="rt-open" data-id="${esc(x.targetId)}">${icon('msg', 'sm')}مراجعة المطابقة</button>` : ''}<button class="btn sm pri" data-act="rev-ok" data-id="${esc(x.id)}">قبول</button><button class="btn sm" data-act="rev-back" data-id="${esc(x.id)}">إعادة مع ملاحظة</button></div>` : ''}</li>`).join('')}</ul>` : ''}
  ${G.length ? `<h3 class="ksec">التسليمات المطلوبة <small class="muted" style="font-weight:400">· اضغط على أي تسليم لعرض تفاصيله</small></h3><div class="scroll"><table class="stack"><thead><tr><th>المطلوب</th><th>الموعد</th><th>الجمعيات</th><th>سلّمت</th><th>مقبول</th><th>لم تسلّم</th>${isPMO() ? '<th></th>' : ''}</tr></thead><tbody>
  ${G.map(g => { const st = k => g.list.filter(q => reqSt(q) === k); const notYet = g.list.filter(q => ['open', 'returned'].includes(reqSt(q))); const late = g.due && g.due < t0;
    return `<tr class="dg-row" data-act="dg-open" data-pid="${esc(p.id)}" data-key="${esc(g.title + '|' + (g.due || ''))}" tabindex="0" title="اضغط لعرض تفاصيل التسليم"><td><b>${esc(g.title)}</b> <span class="dg-more" aria-hidden="true">${icon('eye', 'sm')}</span></td><td class="n">${dueTxt(g.due, !notYet.length)}</td><td class="n">${g.list.length}</td><td class="n">${st('submitted').length}</td><td class="n c-green">${st('accepted').length}</td><td>${notYet.length ? `<span class="${late ? 'c-red' : ''}">${notYet.map(q => orgLink(q.org) + (reqSt(q) === 'returned' ? ' <small>(معاد)</small>' : '')).join('، ')}</span>` : '<span class="c-green">✓ الكل</span>'}</td>${isPMO() ? `<td class="acts"><button class="btn sm danger dg-del" data-act="dg-del" data-pid="${esc(p.id)}" data-key="${esc(g.title + '|' + (g.due || ''))}" aria-label="حذف التسليم ${esc(g.title)}" title="حذف التسليم">${icon('trash', 'sm')}</button></td>` : ''}</tr>`; }).join('')}
  </tbody></table></div>` : ''}</section>`;
}

/* ---------- الجهات الشريكة من جهة فريق المشروع ---------- */
function projPartners(p, m, can) {
  const an = assocNames(p.id);
  const orgs = [...new Set([...partnerOrgs().filter(o => !an.has(o)).filter(o => S.data.users.some(u => u.role === 'partner' && (u.org || '').trim() === o && projAccess(p).includes(u.id)) || [...S.data.tasks, ...S.data.actions, ...S.data.requests].some(x => x.projectId === p.id && x.org === o))])];
  const t0 = todayStr();
  if (!orgs.length) return `<section class="panel"><h2>${icon('handshake', 'sm')}الجهات الشريكة</h2>${empty('لا توجد جهات شريكة مرتبطة بالمشروع. أضف مستخدماً بدور «جهة شريكة» واكتب اسم جهته، ثم أضفه لفريق المشروع.')}</section>`;
  return orgs.map(o => {
    const ts = S.data.tasks.filter(x => x.projectId === p.id && x.org === o), as = S.data.actions.filter(x => x.projectId === p.id && x.org === o);
    const reqs = S.data.requests.filter(x => x.projectId === p.id && x.org === o).sort((a, b) => String(a.due).localeCompare(String(b.due)));
    const subs = S.data.submissions.filter(x => x.projectId === p.id && x.org === o).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
    const pend = subs.filter(x => x.status === 'submitted'), users = S.data.users.filter(u => u.role === 'partner' && (u.org || '').trim() === o);
    const lateN = [...ts.filter(x => x.status !== 'done' && x.dueDate < t0), ...as.filter(x => x.status !== 'done' && x.dueDate < t0), ...reqs.filter(x => reqSt(x) !== 'accepted' && x.due < t0)].length;
    const target = x => { if (x.targetCol === 'general') return 'تسليم عام'; const c = {requests: S.data.requests, tasks: S.data.tasks, actions: S.data.actions}[x.targetCol]; const t = c && c.find(y => y.id === x.targetId); return t ? t.title : '—'; };
    return `<section class="panel porg"><h2><span>${icon('team')} ${esc(o)} <small class="muted" style="font-weight:400">${users.map(u => esc(u.name)).join('، ') || 'لا يوجد مستخدم مرتبط'}</small></span>${can ? `<button class="btn sm pri" data-act="add-req" data-id="${esc(p.id)}" data-org="${esc(o)}">طلب تسليم جديد</button>` : ''}</h2>
    <div class="kpis"><div class="kpi"><small>مهام وإجراءات مفتوحة</small><b>${ts.filter(x => x.status !== 'done').length + as.filter(x => x.status !== 'done').length}</b><span>من ${ts.length + as.length}</span></div><div class="kpi${lateN ? ' warn' : ''}"><small>متأخرة</small><b>${lateN}</b><span>مهام وتسليمات</span></div><div class="kpi${pend.length ? ' warn' : ''}"><small>بانتظار مراجعتك</small><b>${pend.length}</b><span>تسليم</span></div><div class="kpi"><small>تسليمات مقبولة</small><b>${subs.filter(x => x.status === 'accepted').length}</b><span>من ${reqs.length} مطلوب</span></div></div>
    ${pend.length ? `<h3 class="ksec">بانتظار المراجعة</h3><ul class="list">${pend.map(x => `<li><div style="flex:1"><a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}"><b>${esc(x.title)}</b></a><small>مرتبط بـ: ${esc(target(x))} · ${esc(x.submittedByName || '')} · ${fmtD(localDate(x.submittedAt))}${x.note ? ' · ' + esc(x.note) : ''}</small></div>${can ? `<div class="tools">${x.targetCol === 'requests' ? `<button class="btn sm" data-act="rt-open" data-id="${esc(x.targetId)}">${icon('msg', 'sm')}مراجعة المطابقة</button>` : ''}<button class="btn sm pri" data-act="rev-ok" data-id="${esc(x.id)}">قبول</button><button class="btn sm" data-act="rev-back" data-id="${esc(x.id)}">إعادة مع ملاحظة</button></div>` : ''}</li>`).join('')}</ul>` : ''}
    <h3 class="ksec">التسليمات المطلوبة (${reqs.length})</h3>${reqs.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المطلوب</th><th>الموعد</th><th>الحالة</th><th>عدد مرات الرفع</th>${can ? '<th></th>' : ''}</tr></thead><tbody>${reqs.map(q => `<tr><td><b>${esc(q.title)}</b>${q.details ? `<br><small class="muted">${esc(q.details)}</small>` : ''}</td><td class="n">${dueTxt(q.due, reqSt(q) === 'accepted')}</td><td>${subTag(reqSt(q))}</td><td class="n">${subsOf('requests', q.id).length}</td>${can ? `<td class="acts">${remBtnReq(q)}<button class="btn sm" data-act="edit-req" data-id="${esc(q.id)}">تعديل</button> <button class="btn sm del" data-act="del-req" data-id="${esc(q.id)}">حذف</button></td>` : ''}</tr>`).join('')}</tbody></table></div>` : empty('لم تُطلب تسليمات من هذه الجهة بعد')}
    <h3 class="ksec">المهام والإجراءات المسندة (${ts.length + as.length})</h3>${ts.length + as.length ? `<ul class="list">${[...ts.map(x => ['مهمة', x, TST]), ...as.map(x => ['إجراء', x, AST])].sort((a, b) => String(a[1].dueDate).localeCompare(String(b[1].dueDate))).map(([k, x, M2]) => `<li>${lvDot(x.status !== 'done' && x.dueDate < t0 ? 'high' : x.status === 'done' ? 'low' : 'medium')}<div><b>${esc(x.title)}</b><small>${k} · ${esc(M2[x.status] || '')} · ${fmtD(x.dueDate)}</small></div></li>`).join('')}</ul>` : empty('اختر «الجهة المسؤولة» عند تعديل أي مهمة أو إجراء ليظهر هنا وفي بوابة الجهة')}
    ${subs.filter(x => x.status !== 'submitted').length ? `<details style="margin-top:12px"><summary class="muted">سجل التسليمات المراجَعة (${subs.filter(x => x.status !== 'submitted').length})</summary><ul class="list" style="margin-top:8px">${subs.filter(x => x.status !== 'submitted').map(x => `<li><div style="flex:1"><a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}">${esc(x.title)}</a><small>${fmtD(localDate(x.submittedAt))}${x.reviewNote ? ' · ' + esc(x.reviewNote) : ''}</small></div>${subTag(x.status)}</li>`).join('')}</ul></details>` : ''}</section>`;
  }).join('');
}
const remBtnReq = q => '';
async function saveRequest(q, pid, org) {
  const p = proj(q ? q.projectId : pid); if (!p) return;
  const v = await formModal({title: q ? 'تعديل التسليم المطلوب' : 'طلب تسليم جديد', values: q || {org: org || '', due: addDays(todayStr(), 7)}, fields: [
    {k: 'org', label: 'الجهة أو الجمعية', type: 'select', req: true, options: [...new Set([...partnerOrgs(), ...assocNames(p.id), ...(org ? [org] : [])])].map(o => [o, (assocNames(p.id).has(o) ? 'جمعية مستفيدة: ' : '') + o])},
    {k: 'due', label: 'موعد التسليم', type: 'date', req: true},
    {k: 'title', label: 'المطلوب', req: true, wide: true},
    {k: 'details', label: 'التفاصيل والمواصفات', type: 'textarea', wide: true},
    {k: 'files', label: 'مستندات مرفقة (نماذج أو قوالب أو أدلة)', type: 'files', wide: true, ctx: () => ({projectId: p.id, org: 'مرفقات الطلبات', title: ($('#f_title') || {}).value || ''})}]});
  if (!v) return;
  q ? childUpd('requests', q.id, v, 'حُفظ') : childAdd('requests', p, {...v, status: 'open'}, 'أُرسل الطلب إلى بوابة الجهة');
}
async function bulkRequest(pid) {
  const p = proj(pid); if (!p) return;
  const active = orgsOf(pid).filter(o => o.stage !== 'excluded');
  const v = await formModal({title: 'طلب تسليم من الجمعيات', submit: 'إرسال الطلب', values: {stage: 'all', due: addDays(todayStr(), 7)}, fields: [
    {k: 'stage', label: 'يُرسل إلى', type: 'select', options: [['all', 'كل الجمعيات في المشروع (' + active.length + ')'], ...ORDER.map(st => [st, 'الجمعيات في مرحلة: ' + OST[st] + ' (' + orgsOf(pid).filter(o => o.stage === st).length + ')'])], hint: 'خيار «كل الجمعيات» يشمل جميع المراحل ما عدا المستبعدة والمنسحبة'},
    {k: 'due', label: 'موعد التسليم', type: 'date', req: true},
    {k: 'title', label: 'المطلوب', req: true, wide: true, hint: 'مثال: نموذج 1 — سجل المنافسات، أو نموذج 2 و3 — حصر الخدمات'},
    {k: 'details', label: 'التفاصيل والمواصفات', type: 'textarea', wide: true},
    {k: 'files', label: 'مستندات مرفقة للجمعيات (نماذج أو قوالب أو أدلة)', type: 'files', wide: true, ctx: () => ({projectId: p.id, org: 'مرفقات الطلبات', title: ($('#f_title') || {}).value || ''})}]});
  if (!v) return;
  const list = v.stage === 'all' ? active : orgsOf(pid).filter(o => o.stage === v.stage);
  if (!list.length) { toast(v.stage === 'all' ? 'لا توجد جمعيات في المشروع بعد' : 'لا توجد جمعيات في هذه المرحلة', 'err'); return; }
  if (list.length > 1 && !await confirmBox(`سيُرسل الطلب «${v.title}» إلى ${list.length} جمعية، ويظهر في بوابة كل منها. متابعة؟`, 'إرسال')) return;
  await run(async () => { for (const o of list) await B().add('requests', {org: o.name.trim(), due: v.due, title: v.title, details: v.details, files: v.files || [], status: 'open', projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}); }, `أُرسل الطلب إلى ${list.length} جمعية`);
}
function dlItem(title, due, st, ss, details, files0) {
  const files = ss.map(x => `<li class="dl-sub"><a class="btn sm" href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}">${icon('eye', 'sm')}معاينة الملف</a><div><span class="dl-t"><b>${esc(x.title || title)}</b>${subTag(x.status)}</span><small class="muted">سُلِّم ${fmtD(localDate(x.submittedAt))}${x.submittedByName ? ' · ' + esc(x.submittedByName) : ''}${x.reviewedAt ? ' · رُوجع ' + fmtD(localDate(x.reviewedAt)) : ''}</small>${x.note ? `<small>ملاحظة الجمعية: ${esc(x.note)}</small>` : ''}${x.reviewNote ? `<small class="c-red">ملاحظة المراجعة: ${esc(x.reviewNote)}</small>` : ''}</div></li>`).join('');
  return `<details class="dl-item"${ss.length ? '' : ''}><summary><div><b>${esc(title)}</b>${due ? `<small class="muted">موعد التسليم ${fmtD(due)}</small>` : ''}</div><span class="dl-meta">${ss.length ? `<small class="muted">${ss.length === 1 ? 'ملف واحد' : ss.length === 2 ? 'ملفان' : ss.length + ' ملفات'}</small>` : ''}${subTag(st)}<i class="dl-chev" aria-hidden="true">‹</i></span></summary>
  ${details ? `<p class="dl-det">${esc(details)}</p>` : ''}${(files0 || []).length ? `<div class="dl-det"><small class="muted">المستندات المرفقة مع الطلب</small>${fileChips(files0, 'sm')}</div>` : ''}${ss.length ? `<ul class="dl-subs">${files}</ul>` : '<p class="muted dl-det">لم تسلّم الجمعية ملفاً بعد</p>'}</details>`;
}
function orgDeliveries(o, p) {
  const name = o.name.trim(), reqs = S.data.requests.filter(q => q.projectId === p.id && q.org === name).sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const subs = S.data.submissions.filter(x => x.projectId === p.id && x.org === name).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));
  if (!reqs.length && !subs.length) return '';
  const can = canOrgs(p);
  return `<section class="panel"><h2>${icon('upload', 'sm')}التسليمات</h2>
  ${subs.filter(x => x.status === 'submitted').map(x => `<div class="pendrow"><div><a href="${esc(x.link)}" target="_blank" rel="noopener" data-pv="${esc(x.title || '')}"><b>${esc(x.title)}</b></a><small class="muted"> · ${fmtD(localDate(x.submittedAt))}${x.note ? ' · ' + esc(x.note) : ''}</small></div>${can ? `<div class="tools">${x.targetCol === 'requests' ? `<button class="btn sm" data-act="rt-open" data-id="${esc(x.targetId)}">${icon('msg', 'sm')}مراجعة المطابقة</button>` : ''}<button class="btn sm pri" data-act="rev-ok" data-id="${esc(x.id)}">قبول</button><button class="btn sm" data-act="rev-back" data-id="${esc(x.id)}">إعادة مع ملاحظة</button></div>` : ''}</div>`).join('')}
  ${reqs.length ? `<div class="dl-list">${reqs.map(q => { const ss = subs.filter(x => x.targetCol === 'requests' && x.targetId === q.id); return dlItem(q.title, q.due, reqSt(q), ss, q.details, q.files); }).join('')}</div>` : ''}
  ${(() => { const other = subs.filter(x => !(x.targetCol === 'requests' && reqs.some(q => q.id === x.targetId))); return other.length ? `<h3 class="dl-h">تسليمات أخرى</h3><div class="dl-list">${other.map(x => dlItem(x.title, '', x.status, [x])).join('')}</div>` : ''; })()}</section>`;
}
async function review(id, ok) {
  const x = findIn('submissions', id); if (!x) return;
  let note = '';
  if (!ok) { const v = await formModal({title: 'إعادة التسليم للتعديل', submit: 'إعادة', fields: [{k: 'note', label: 'ما المطلوب تعديله؟', type: 'textarea', req: true, wide: true}]}); if (!v) return; note = v.note; }
  await run(async () => {
    await B().update('submissions', id, {status: ok ? 'accepted' : 'returned', reviewNote: note, reviewedBy: S.me.id, reviewedAt: nowISO()});
    if (x.targetCol === 'requests') await B().update('requests', x.targetId, {status: ok ? 'accepted' : 'returned', updatedAt: nowISO(), updatedBy: S.me.id});
  }, ok ? 'قُبل التسليم' : 'أُعيد التسليم للجهة مع الملاحظة');
}

/* ---------- صفحات المحفظة ---------- */

function tasksView() {
  const t0 = todayStr();
  if (S.ui.tscope == null) S.ui.tscope = isStaff() ? 'all' : 'mine';
  const view = S.ui.tview || 'board';
  let list = vis('tasks');
  if (S.ui.tscope !== 'all') list = list.filter(t => t.assigneeId === S.me.id);
  if (S.ui.tst === 'late') list = list.filter(t => t.status !== 'done' && t.dueDate && t.dueDate < t0);
  else if (S.ui.tst === 'ms') list = list.filter(t => t.milestone);
  else if (S.ui.tst && view === 'table') list = list.filter(t => t.status === S.ui.tst);
  if (S.ui.tproj) list = list.filter(t => t.projectId === S.ui.tproj);
  if (S.ui.tph) list = list.filter(t => t.phaseId === S.ui.tph);
  list = list.slice().sort((a, b) => (a.status === 'done') - (b.status === 'done') || String(a.dueDate).localeCompare(String(b.dueDate)));
  const multi = visibleProjects().length > 1, phs = visibleProjects().flatMap(p => (p.phases || []).map(ph => [ph.id, ph.name]));
  const filters = `<select id="flt-tscope" data-filter="tscope"><option value="mine"${S.ui.tscope !== 'all' ? ' selected' : ''}>مهامي</option><option value="all"${S.ui.tscope === 'all' ? ' selected' : ''}>كل المهام</option></select>
  ${sel('tst', [['late', 'المتأخرة'], ['ms', 'المعالم فقط'], ...(view === 'table' ? opts(TST) : [])], 'كل المهام')}${multi ? sel('tproj', projOpts(), 'كل المشاريع') : ''}${phs.length ? sel('tph', phs, 'كل المراحل') : ''}`;
  return `<div class="head"><div><h1>المهام والمعالم</h1><p>${list.length} مهمة${view === 'board' ? ' · اسحب البطاقة بين الأعمدة لتغيير حالتها' : ''}</p></div>
  <div class="tools"><div class="seg" role="group" aria-label="طريقة العرض"><button class="${view === 'board' ? 'on' : ''}" data-act="tview" data-id="board">لوحة</button><button class="${view === 'table' ? 'on' : ''}" data-act="tview" data-id="table">جدول</button></div>${filters}<button class="btn" data-act="export" data-k="tasks">تصدير Excel</button></div></div>
  ${view === 'board' ? board(list, multi) : `<section class="panel">${list.length ? `<div class="scroll"><table class="stack"><thead><tr><th>المهمة</th><th>المشروع</th><th>المسؤول</th><th>الاستحقاق</th><th>الحالة</th><th>الإنجاز</th><th></th></tr></thead><tbody>
  ${list.map(t => { const late = t.status !== 'done' && t.dueDate && t.dueDate < t0, can = canManage(proj(t.projectId)), own = canUpdateOwn(t, 'assigneeId'); return `<tr data-tid="${esc(t.id)}" class="tk-row" title="اضغط لعرض تفاصيل المهمة"><td>${t.milestone ? '<span class="tag gold">معلم</span> ' : ''}<b>${esc(t.title)}</b>${linksHtml(t)}</td><td>${projLink(t.projectId)}</td><td>${esc(userName(t.assigneeId))}</td><td class="n${late ? ' c-red' : ''}">${fmtD(t.dueDate)}</td><td>${statusTag(TST, t.status)}</td><td style="min-width:120px">${progBar(t.status === 'done' ? 100 : +t.progress || 0)}</td><td class="acts">${remBtn('tasks', t)}${can || own ? `<button class="btn sm" data-act="edit-task" data-id="${esc(t.id)}">${can ? 'تعديل' : 'تحديث'}</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div>` : empty(S.ui.tscope === 'all' ? 'لا توجد مهام مطابقة' : 'لا توجد مهام مسندة إليك بهذه التصفية')}</section>`}`;
}
function risksView() {
  let list = vis('risks');
  const st = S.ui.rst == null ? 'open' : S.ui.rst;
  if (st) list = list.filter(r => r.status === st);
  if (S.ui.rtype) list = list.filter(r => r.type === S.ui.rtype);
  if (S.ui.rproj) list = list.filter(r => r.projectId === S.ui.rproj);
  list = list.slice().sort((a, b) => score(b) - score(a));
  const addable = visibleProjects().filter(canManage);
  return `<div class="head"><div><h1>المخاطر والقضايا</h1><p>${list.length} سجل</p></div>
  <div class="tools"><select id="flt-rst" data-filter="rst"><option value="open"${st === 'open' ? ' selected' : ''}>المفتوحة</option><option value="closed"${st === 'closed' ? ' selected' : ''}>المغلقة</option><option value=""${st === '' ? ' selected' : ''}>الكل</option></select>
  ${sel('rtype', RTYPE, 'المخاطر والقضايا')}${sel('rproj', projOpts(), 'كل المشاريع')}<button class="btn" data-act="export" data-k="risks">تصدير Excel</button>${addable.length ? '<button class="btn pri" data-act="add-risk">إضافة</button>' : ''}</div></div>
  <div class="grid g2"><section class="panel" style="grid-column:1/-1">${list.length ? riskRows(list, true) : empty('لا توجد سجلات مطابقة')}</section>
  <section class="panel"><h2>${icon('risk', 'sm')}خريطة المخاطر (حسب التصفية)</h2>${heatMap(list.filter(r => r.status !== 'closed'))}</section></div>`;
}
function actionsView() {
  const t0 = todayStr();
  let list = vis('actions');
  const st = S.ui.ast == null ? 'open' : S.ui.ast;
  if (st === 'late') list = list.filter(a => a.status !== 'done' && a.dueDate && a.dueDate < t0);
  else if (st) list = list.filter(a => a.status === st);
  if (S.ui.amine === 'mine') list = list.filter(a => a.ownerId === S.me.id);
  if (S.ui.aproj) list = list.filter(a => a.projectId === S.ui.aproj);
  list = list.slice().sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));
  const addable = visibleProjects().filter(canManage);
  return `<div class="head"><div><h1>متابعة الإجراءات</h1><p>الإجراءات المتفق عليها في الاجتماعات واللجان</p></div>
  <div class="tools"><select id="flt-ast" data-filter="ast"><option value="open"${st === 'open' ? ' selected' : ''}>المفتوحة</option><option value="late"${st === 'late' ? ' selected' : ''}>المتأخرة</option><option value="done"${st === 'done' ? ' selected' : ''}>المنجزة</option><option value=""${st === '' ? ' selected' : ''}>الكل</option></select>
  <select id="flt-amine" data-filter="amine"><option value="">كل المسؤولين</option><option value="mine"${S.ui.amine === 'mine' ? ' selected' : ''}>المسندة إليّ</option></select>${sel('aproj', projOpts(), 'كل المشاريع')}<button class="btn" data-act="export" data-k="actions">تصدير Excel</button>${addable.length ? '<button class="btn pri" data-act="add-action">إجراء جديد</button>' : ''}</div></div>
  <section class="panel">${list.length ? actionRows(list, true) : empty('لا توجد إجراءات مطابقة')}</section>`;
}
function alertsView() {
  const al = alerts();
  const g = lv => al.filter(a => a.lv === lv);
  const allRecs = visibleProjects().filter(p => p.status === 'active').flatMap(p => recs(p).map(r => ({...r, p})));
  const o = {high: 0, medium: 1, low: 2};
  allRecs.sort((a, b) => o[a.lv] - o[b.lv]);
  return `<div class="head"><div><h1>التنبيهات والتوصيات</h1><p>تُحسب تلقائياً من بيانات المشاريع عند كل تحديث</p></div></div>
  <div class="grid g2">
  <section class="panel"><h2>${icon('alarm', 'sm')}تنبيهات عالية (${g('high').length})</h2>${alertList(g('high'))}</section>
  <section class="panel"><h2>${icon('bell', 'sm')}تنبيهات متوسطة ومنخفضة (${g('medium').length + g('low').length})</h2>${alertList([...g('medium'), ...g('low')])}</section>
  <section class="panel" style="grid-column:1/-1"><h2>${icon('info', 'sm')}توصيات استباقية</h2>${allRecs.length ? `<ul class="list">${allRecs.map(r => `<li>${lvDot(r.lv)}<div>${esc(r.t)}<small><a href="#project-${esc(r.p.id)}">${esc(r.p.name)}</a></small></div></li>`).join('')}</ul>` : empty('لا توجد توصيات')}</section></div>`;
}
function reportsView() {
  const list = vis('reports').slice().sort((a, b) => String(b.date).localeCompare(String(a.date)));
  const can = visibleProjects().some(canManage);
  return `<div class="head"><div><h1>تقارير الحالة</h1><p>تقارير أسبوعية وشهرية تُبنى تلقائياً من بيانات المشروع وتُستكمل بملاحظات مدير المشروع</p></div>
  <div class="tools">${can ? '<button class="btn pri" data-act="new-report" data-type="weekly">تقرير أسبوعي</button><button class="btn" data-act="new-report" data-type="monthly">تقرير شهري</button>' : ''}</div></div>
  <section class="panel">${list.length ? reportRows(list, true) : empty('لم تصدر تقارير بعد')}</section>`;
}
function usersView() {
  const us = S.data.users.slice().sort((a, b) => (a.role === 'pending' ? 0 : 1) - (b.role === 'pending' ? 0 : 1) || byName(a, b));
  return `<div class="head"><div><h1>المستخدمون والصلاحيات</h1><p>${S.mode === 'demo' ? 'في الوضع الفعلي يسجّل المستخدم حسابه بنفسه، ثم تحدد دوره هنا.' : 'يسجّل المستخدم حسابه بنفسه، ثم يظهر هنا «بانتظار التفعيل» لتحدد دوره.'}</p></div>
  <div class="tools">${S.mode === 'demo' ? '<button class="btn pri" data-act="add-user">مستخدم تجريبي جديد</button>' : ''}</div></div>
  <section class="panel"><div class="scroll"><table class="stack"><thead><tr><th>الاسم</th><th>البريد</th><th>الدور</th><th>الجهة (للجمعيات)</th><th>المشاريع</th><th>نشاط اليوم</th><th></th></tr></thead><tbody>
  ${us.map(u => `<tr${u.role === 'disabled' ? ' class="u-off"' : ''}><td>${u.role === 'pending' || u.role === 'disabled' ? '' : presDot(u.id)}<b>${esc(u.name)}</b>${u.role === 'pending' ? ' <span class="pill c-amber">جديد</span>' : u.role === 'disabled' ? ' <span class="pill c-red">موقوف</span>' : ''}</td><td dir="ltr" style="text-align:end">${esc(u.email)}</td>
  <td><select data-act="set-role" data-id="${esc(u.id)}" aria-label="الدور"${u.id === S.me.id ? ' disabled' : ''}>${opts(ROLES).map(([k, l]) => `<option value="${k}"${u.role === k ? ' selected' : ''}>${l}</option>`).join('')}</select>${mailBadge(u)}</td>
  <td>${esc(u.org || '—')}</td><td class="n">${S.data.projects.filter(p => projAccess(p).includes(u.id)).length}</td>
  <td class="n">${u.role === 'pending' ? '<span class="muted">—</span>' : `<button class="btn sm act-b" data-act="act-profile" data-id="${esc(u.id)}" title="عرض ساعات العمل">${icon('clock', 'sm')}${hm(actMins(actOf(u.id, todayStr())))}</button>`}</td>
  <td class="acts"><button class="btn sm" data-act="edit-user" data-id="${esc(u.id)}">تعديل</button>${u.id === S.me.id ? '' : u.role === 'disabled' ? ` <button class="btn sm" data-act="user-on" data-id="${esc(u.id)}">إعادة التفعيل</button> <button class="btn sm del" data-act="del-user" data-id="${esc(u.id)}">حذف نهائي</button>` : ` <button class="btn sm del" data-act="user-off" data-id="${esc(u.id)}">إيقاف الحساب</button>`}</td></tr>`).join('')}
  </tbody></table></div></section>`;
}

/* ---------- النماذج والإجراءات ---------- */
const userOpts = roles => S.data.users.filter(u => !roles || roles.includes(u.role)).slice().sort(byName).map(u => [u.id, u.name + (u.org ? ' — ' + u.org : '') + ' (' + (ROLES[u.role] || '') + ')']);
function projectFields(p) {
  const f = [
    {k: 'name', label: 'اسم المشروع', req: true, wide: true},
    {k: 'code', label: 'رمز المشروع'},
    {k: 'sponsor', label: 'الجهة الراعية / الممولة'},
    {k: 'description', label: 'الوصف والأهداف', type: 'textarea', wide: true},
    {k: 'startDate', label: 'تاريخ البداية', type: 'date', req: true},
    {k: 'endDate', label: 'تاريخ النهاية', type: 'date', req: true},
    {k: 'budget', label: `الميزانية (${CUR})`, type: 'number'},
    {k: 'spent', label: `المصروف حتى الآن (${CUR})`, type: 'number'},
    {k: 'phase', label: 'المرحلة', type: 'select', options: opts(PHASES)},
    {k: 'status', label: 'الحالة', type: 'select', options: opts(PST)},
    {k: 'priority', label: 'الأولوية', type: 'select', options: opts(PRI)},
    {k: 'progress', label: 'نسبة الإنجاز اليدوية', type: 'range', hint: 'تُستخدم فقط إن لم تكن للمشروع مهام؛ وإلا تُحسب من المهام'},
    {k: 'link', label: 'رابط مجلد المستندات (Google Drive أو SharePoint)', type: 'url', wide: true},
    {k: 'regOpen', label: 'نموذج التسجيل العام للجمعيات مفتوح', type: 'check', wide: true},
    {k: 'memberIds', label: 'الفريق والجمعيات المشاركة', type: 'multi', wide: true, options: userOpts(['pmo', 'pm', 'member', 'consultant', 'partner'])}
  ];
  if (isPMO()) f.splice(3, 0, {k: 'managerId', label: 'مدير المشروع', type: 'select', req: true, empty: 'اختر', options: userOpts(['pm', 'pmo'])});
  if (isPMO() || (p && role() === 'pm' && p.managerId === S.me.id)) f.splice(isPMO() ? 4 : 3, 0, {k: 'coManagerIds', label: 'مديرون مشاركون (بصلاحيات مدير المشروع كاملة)', type: 'multi', wide: true, options: userOpts(['pm', 'member']), hint: 'اختياري. يستطيعون إدارة المشروع كالمدير، ولا يغيّرون المدير أو المديرين المشاركين'});
  return f;
}
async function saveProject(p, preset) {
  const v = await formModal({title: p ? 'تعديل المشروع' : 'مشروع جديد', fields: projectFields(p), values: p || {status: 'active', phase: 'init', priority: 'medium', startDate: todayStr(), memberIds: [], ...(preset || {})}});
  if (!v) return;
  const mgr = v.managerId || (p && p.managerId);
  if (v.coManagerIds) v.coManagerIds = [...new Set(v.coManagerIds)].filter(id => id && id !== mgr);
  v.memberIds = [...new Set([...(v.memberIds || []), ...(v.coManagerIds || (p && p.coManagerIds) || [])])].filter(id => id !== mgr);
  if (!p) {
    let id;
    const ok = await run(async () => { id = await B().add('projects', {...v, createdAt: nowISO(), createdBy: S.me.id}); await publishPublic({...v, id}); }, 'أُضيف المشروع');
    if (ok && id) go('project-' + id);
    return;
  }
  const merged = {...p, ...v}, oldA = projAccess(p).sort().join(), newA = projAccess(merged).sort();
  await run(async () => {
    await B().update('projects', p.id, {...v, updatedAt: nowISO(), updatedBy: S.me.id});
    if (v.name !== p.name || !!v.regOpen !== !!p.regOpen) await publishPublic({...p, ...v});
    if (oldA !== newA.join()) {
      const ops = [];
      CHILD.forEach(col => S.data[col].filter(x => x.projectId === p.id).forEach(x => ops.push({col, id: x.id, patch: {access: newA}})));
      if (ops.length) { const r = await B().batchEach(ops); if (r.fail) toast(`تعذّر تحديث صلاحية ${r.fail} من بنود المشروع`, 'err'); }
    }
  }, 'حُفظت التعديلات');
}
async function delProject(p) {
  const n = CHILD.reduce((a, c) => a + S.data[c].filter(x => x.projectId === p.id).length, 0);
  if (await trashFlow('projects', p.id, p.name, `حذف مشروع «${p.name}» وكل ما يتبعه (${n} سجل)؟ يُنقل إلى سلة المحذوفات ويمكنك استعادته.`)) go('projects');
}
async function pickProject(title) {
  const ps = visibleProjects().filter(p => canManage(p) && p.status !== 'done' && p.status !== 'cancelled');
  if (ps.length === 1) return ps[0];
  const v = await formModal({title, submit: 'متابعة', fields: [{k: 'pid', label: 'المشروع', type: 'select', req: true, empty: 'اختر المشروع', options: ps.slice().sort(byName).map(p => [p.id, p.name])}]});
  return v ? proj(v.pid) : null;
}
const LINKS_F = {k: 'links', label: 'روابط الملفات والمستندات', type: 'textarea', wide: true, hint: 'ضع كل رابط في سطر مستقل (Google Drive أو OneDrive أو غيرهما). يمكنك كتابة اسم قبل الرابط، مثل: محضر الاجتماع | https://...'};
function parseLinks(txt) {
  return String(txt || '').split(/\n+/).map(l => l.trim()).filter(Boolean).map(l => {
    let [name, url] = l.includes('|') ? l.split('|').map(x => x.trim()) : ['', l];
    if (!url) { url = name; name = ''; }
    if (!/^https?:\/\//i.test(url) && /\.[a-z]{2,}/i.test(url)) url = 'https://' + url;
    return /^https?:\/\/\S+$/i.test(url) ? (name ? name + ' | ' + url : url) : null;
  }).filter(Boolean).slice(0, 20);
}
function linksHtml(t) {
  const ls = (t && t.links) || []; if (!ls.length) return '';
  return `<span class="tlinks">${ls.map((l, k) => { const [n, u] = l.includes(' | ') ? l.split(' | ') : ['', l]; let host = ''; try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) {} const lab = n || (/drive\.google|docs\.google/.test(host) ? 'Google Drive' : /sharepoint|onedrive|1drv/.test(host) ? 'OneDrive' : host || 'رابط'); return `<a class="tlink" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(u)}">${icon('link', 'sm')}${esc(ls.length > 1 && !n ? lab + ' ' + (k + 1) : lab)}</a>`; }).join('')}</span>`;
}
async function saveTask(t, pid, phId) {
  const p = proj(t ? t.projectId : pid); if (!p) return;
  const full = canManage(p), team = teamOpts(p, t && t.assigneeId);
  const fields = full ? [
    {k: 'title', label: 'المهمة', req: true, wide: true},
    {k: 'phaseId', label: 'المرحلة', type: 'select', empty: 'بدون مرحلة', options: (p.phases || []).map(ph => [ph.id, ph.name])},
    {k: 'assigneeId', label: 'المسؤول', type: 'select', empty: 'غير محدد', options: team},
    {k: 'org', label: 'الجهة الشريكة المسؤولة', type: 'select', empty: 'فريق المشروع', options: partnerOrgs().map(o => [o, o]), hint: 'تظهر المهمة في بوابة هذه الجهة، وتستطيع تحديثها'},
    {k: 'weight', label: 'الوزن النسبي', type: 'select', options: [['1', '1 (عادي)'], ['2', '2'], ['3', '3'], ['5', '5 (كبير)']]},
    {k: 'startDate', label: 'البداية', type: 'date'},
    {k: 'dueDate', label: 'الاستحقاق', type: 'date', req: true},
    {k: 'status', label: 'الحالة', type: 'select', options: opts(TST)},
    {k: 'progress', label: 'نسبة الإنجاز', type: 'range'},
    {k: 'milestone', label: 'معلم رئيسي (Milestone)', type: 'check', wide: true},
    {k: 'note', label: 'ملاحظات', type: 'textarea', wide: true},
    LINKS_F
  ] : [
    {k: 'status', label: 'الحالة', type: 'select', options: opts(TST)},
    {k: 'progress', label: 'نسبة الإنجاز', type: 'range'},
    {k: 'note', label: 'ملاحظات وعوائق', type: 'textarea', wide: true},
    LINKS_F
  ];
  const v = await formModal({title: t ? (full ? 'تعديل المهمة' : `تحديث: ${t.title}`) : 'مهمة جديدة', fields, values: t ? {...t, weight: String(t.weight || 1), links: (t.links || []).join('\n')} : {status: 'todo', progress: 0, weight: '1', startDate: todayStr(), phaseId: phId || ''}});
  if (!v) return;
  if (v.weight) v.weight = Number(v.weight);
  v.links = parseLinks(v.links);
  if (full && !v.org && v.assigneeId) { const au = user(v.assigneeId); if (au && au.role === 'partner' && au.org) v.org = au.org.trim(); }
  if (v.status === 'done') v.progress = 100;
  else if (v.progress >= 100) v.progress = 95;
  if (v.status === 'todo' && v.progress > 0) v.status = 'doing';
  v.completedAt = v.status === 'done' ? ((t && t.completedAt) || todayStr()) : null;
  v.updatedAt = nowISO(); v.updatedBy = S.me.id;
  if (t) await run(() => B().update('tasks', t.id, v), 'حُفظت المهمة');
  else await run(() => B().add('tasks', {...v, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}), 'أُضيفت المهمة');
}
async function saveRisk(r, pid) {
  let p = proj(r ? r.projectId : pid);
  if (!p) p = await pickProject('إضافة خطر أو قضية');
  if (!p) return;
  const scale = [['1', '1 - منخفض جداً'], ['2', '2 - منخفض'], ['3', '3 - متوسط'], ['4', '4 - مرتفع'], ['5', '5 - مرتفع جداً']];
  const v = await formModal({title: r ? 'تعديل' : `خطر أو قضية جديدة — ${p.name}`, values: r ? {...r, probability: String(r.probability), impact: String(r.impact)} : {type: 'risk', probability: '3', impact: '3', status: 'open'}, fields: [
    {k: 'type', label: 'النوع', type: 'select', options: opts(RTYPE), hint: 'الخطر محتمل الحدوث، والقضية حدثت فعلاً'},
    {k: 'status', label: 'الحالة', type: 'select', options: opts(RST)},
    {k: 'title', label: 'الوصف', req: true, wide: true},
    {k: 'probability', label: 'الاحتمال', type: 'select', options: scale},
    {k: 'impact', label: 'الأثر', type: 'select', options: scale},
    {k: 'ownerId', label: 'المسؤول', type: 'select', empty: 'غير محدد', options: teamOpts(p, r && r.ownerId)},
    {k: 'mitigation', label: 'خطة المعالجة', type: 'textarea', wide: true}
  ]});
  if (!v) return;
  v.probability = Number(v.probability); v.impact = Number(v.impact); v.updatedAt = nowISO(); v.updatedBy = S.me.id;
  if (r) await run(() => B().update('risks', r.id, v), 'حُفظ');
  else await run(() => B().add('risks', {...v, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}), 'أُضيف للسجل');
}
async function saveAction(a, pid) {
  let p = proj(a ? a.projectId : pid);
  if (!p) p = await pickProject('إجراء جديد');
  if (!p) return;
  const full = canManage(p);
  const fields = full ? [
    {k: 'title', label: 'الإجراء المطلوب', req: true, wide: true},
    {k: 'ownerId', label: 'المسؤول', type: 'select', empty: 'غير محدد', options: teamOpts(p, a && a.ownerId)},
    {k: 'org', label: 'الجهة الشريكة المسؤولة', type: 'select', empty: 'فريق المشروع', options: partnerOrgs().map(o => [o, o])},
    {k: 'dueDate', label: 'الاستحقاق', type: 'date', req: true},
    {k: 'source', label: 'المصدر', hint: 'مثل: اجتماع الحالة الأسبوعي، لجنة التوجيه'},
    {k: 'status', label: 'الحالة', type: 'select', options: opts(AST)},
    {k: 'note', label: 'ملاحظات', type: 'textarea', wide: true}
  ] : [
    {k: 'status', label: 'الحالة', type: 'select', options: opts(AST)},
    {k: 'note', label: 'ملاحظات', type: 'textarea', wide: true}
  ];
  const v = await formModal({title: a ? 'تحديث الإجراء' : `إجراء جديد — ${p.name}`, fields, values: a || {status: 'open', dueDate: addDays(todayStr(), 7)}});
  if (!v) return;
  v.completedAt = v.status === 'done' ? ((a && a.completedAt) || todayStr()) : null;
  v.updatedAt = nowISO(); v.updatedBy = S.me.id;
  if (a) await run(() => B().update('actions', a.id, v), 'حُفظ الإجراء');
  else await run(() => B().add('actions', {...v, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id}), 'أُضيف الإجراء');
}

/* ---------- تقارير الحالة ---------- */
function draftReport(p, type, end) {
  const days = type === 'monthly' ? 30 : 7, start = addDays(end, -days + 1), nextEnd = addDays(end, days);
  const m = M(p), ts = tasksOf(p.id);
  const done = ts.filter(t => t.status === 'done' && t.completedAt && t.completedAt >= start && t.completedAt <= end);
  const evDone = eventsOf(p.id).filter(e => e.status === 'done' && e.date >= start && e.date <= end);
  const progressing = ts.filter(t => t.status === 'doing' && t.updatedAt && localDate(t.updatedAt) >= start);
  const next = ts.filter(t => t.status !== 'done' && ((t.dueDate && t.dueDate > end && t.dueDate <= nextEnd) || (t.status === 'doing' && (!t.startDate || t.startDate <= nextEnd))));
  const issues = [
    ...m.overdue.map(t => `مهمة متأخرة: ${t.title} (${diffDays(end, t.dueDate)} يوم)`),
    ...m.blocked.map(t => `مهمة متعثرة: ${t.title}${t.note ? ' — ' + t.note : ''}`),
    ...m.risks.filter(r => r.type === 'issue').map(r => `قضية مفتوحة: ${r.title}`),
    ...m.actsOverdue.map(a => `إجراء متأخر: ${a.title} (المسؤول: ${userName(a.ownerId)})`)
  ];
  const summary = `الإنجاز الفعلي ${pct(m.actual)} مقابل ${pct(m.planned)} مخطط (انحراف ${signed(m.sv)} نقطة). المصروف ${money(m.spent)} من ${money(m.budget)}${m.cpi !== null ? '، ومؤشر أداء التكلفة ' + m.cpi.toFixed(2) : ''}.${m.forecastEnd ? ' الانتهاء المتوقع ' + fmtD(m.forecastEnd) + (m.delay > 0 ? ' بتأخير ' + m.delay + ' يوم.' : ' ضمن الموعد.') : ''}`;
  const lines = a => a.length ? a.map(x => '• ' + x).join('\n') : '';
  return {type, date: end, periodStart: start, rag: m.rag === 'hold' || m.rag === 'done' ? 'green' : m.rag, summary,
    achievements: lines([...done.map(t => `اكتمل: ${t.title}`), ...evDone.map(e => `نُفذت: ${e.title}${+e.invited ? ' (الحضور ' + pct(+e.attended / +e.invited * 100) + ')' : ''}`), ...progressing.map(t => `تقدّم: ${t.title} (${pct(t.progress)})`)]),
    next: lines(next.map(t => `${t.title} — ${fmtD(t.dueDate)} (${userName(t.assigneeId)})`)),
    issues: lines(issues),
    support: lines(recs(p).filter(r => r.lv === 'high').map(r => r.t)),
    kpis: lines(indsOf(p.id).filter(i => +i.target > 0).sort((a, b) => (+a.code || 0) - (+b.code || 0)).map(i => `${i.name}: ${indFmt(i, indVal(i))} من ${indFmt(i, +i.target)}`)),
    risks: m.risks.slice().sort((a, b) => score(b) - score(a)).slice(0, 5).map(r => ({title: r.title, score: score(r), mitigation: r.mitigation || ''})),
    metrics: {actual: Math.round(m.actual), planned: Math.round(m.planned), spent: m.spent, budget: m.budget, cpi: m.cpi, forecastEnd: m.forecastEnd}};
}
async function newReport(pid, type) {
  let p = proj(pid);
  if (!p) p = await pickProject(`تقرير ${RTYPES[type]} جديد`);
  if (!p) return;
  const d = draftReport(p, type, todayStr());
  const v = await formModal({title: `تقرير ${RTYPES[type]} — ${p.name} (${fmtD(d.periodStart)} – ${fmtD(d.date)})`, submit: 'حفظ التقرير', values: d, fields: [
    {k: 'rag', label: 'المؤشر العام', type: 'select', options: [['green', RAG.green], ['amber', RAG.amber], ['red', RAG.red]], hint: 'مقترح تلقائياً من البيانات، ويمكن لمدير المشروع تعديله'},
    {k: 'summary', label: 'الملخص', type: 'textarea', wide: true},
    {k: 'achievements', label: 'الإنجازات خلال الفترة', type: 'textarea', wide: true},
    {k: 'kpis', label: 'المؤشرات', type: 'textarea', wide: true},
    {k: 'next', label: 'المخطط للفترة القادمة', type: 'textarea', wide: true},
    {k: 'issues', label: 'العوائق والقضايا', type: 'textarea', wide: true},
    {k: 'support', label: 'الدعم والقرارات المطلوبة', type: 'textarea', wide: true}
  ]});
  if (!v) return;
  const rec = {...d, ...v, projectId: p.id, access: projAccess(p), createdAt: nowISO(), createdBy: S.me.id};
  let nid = null;
  if (await run(async () => { nid = await B().add('reports', rec); }, 'حُفظ التقرير') && nid) { S.ui.lastRep = {...rec, id: nid}; viewReport(S.ui.lastRep); }
}
function reportHtml(r) {
  const p = proj(r.projectId) || {}, m = r.metrics || {};
  const block = (t, v) => `<h4>${t}</h4>${v ? `<p>${esc(v)}</p>` : '<p class="muted">لا يوجد</p>'}`;
  return `<div class="rhead"><div><b style="font-size:18px">${esc(p.name || '')}</b><br><span class="muted">تقرير ${esc(RTYPES[r.type] || '')} · ${fmtD(r.periodStart)} – ${fmtD(r.date)} · أعدّه ${esc(userName(r.createdBy))}</span></div>${ragPill(r.rag || 'green')}</div>
  <div class="kpis" style="margin:10px 0"><div class="kpi"><small>الإنجاز</small><b>${pct(m.actual)}</b><span>المخطط ${pct(m.planned)}</span></div><div class="kpi"><small>المصروف</small><b>${pct(m.budget ? m.spent / m.budget * 100 : 0)}</b><span>${money(m.spent)}</span></div><div class="kpi"><small>الانتهاء المتوقع</small><b style="font-size:18px">${m.forecastEnd ? fmtD(m.forecastEnd) : fmtD(p.endDate)}</b></div></div>
  ${block('الملخص', r.summary)}${block('الإنجازات خلال الفترة', r.achievements)}${r.kpis ? block('المؤشرات', r.kpis) : ''}${block('المخطط للفترة القادمة', r.next)}${block('العوائق والقضايا', r.issues)}${block('الدعم والقرارات المطلوبة', r.support)}
  <h4>أبرز المخاطر</h4>${(r.risks || []).length ? `<ul>${r.risks.map(x => `<li>${esc(x.title)} (الدرجة ${x.score})${x.mitigation ? ' — ' + esc(x.mitigation) : ''}</li>`).join('')}</ul>` : '<p class="muted">لا يوجد</p>'}`;
}
const findRep = id => S.data.reports.find(x => x.id === id) || (S.ui.lastRep && S.ui.lastRep.id === id ? S.ui.lastRep : null);
function viewReport(r) {
  openModal(`<div class="rep">${reportHtml(r)}</div><div class="mact"><button class="btn pri" data-act="pdf-report" data-id="${esc(r.id)}">تنزيل PDF</button><button class="btn" data-act="print-report" data-id="${esc(r.id)}">طباعة</button><button class="btn" data-act="copy-report" data-id="${esc(r.id)}">نسخ النص</button><a class="btn wa" href="https://wa.me/?text=${encodeURIComponent(reportText(r))}" target="_blank" rel="noopener">إرسال بواتساب</a><button class="btn" data-close>إغلاق</button></div>`, null, true);
}
function reportText(r) {
  const p = proj(r.projectId) || {};
  return [`تقرير حالة ${RTYPES[r.type] || ''}: ${p.name || ''}`, `الفترة: ${fmtD(r.periodStart)} – ${fmtD(r.date)} | المؤشر: ${RAG[r.rag] || ''}`, '', 'الملخص:', r.summary || '—', '', 'الإنجازات:', r.achievements || '—', '', 'المخطط للفترة القادمة:', r.next || '—', '', 'العوائق والقضايا:', r.issues || '—', '', 'الدعم المطلوب:', r.support || '—'].join('\n');
}

/* ---------- المستخدمون ---------- */
async function saveUser(u) {
  const fields = [{k: 'name', label: 'الاسم', req: true}, {k: 'email', label: 'البريد', type: 'email', req: !u}, {k: 'phone', label: 'الجوال (للتذكير بواتساب)', type: 'tel'}, {k: 'role', label: 'الدور', type: 'select', options: opts(ROLES)}, {k: 'org', label: 'الجهة / الجمعية', hint: 'للجهات الشريكة: اسم الجهة'}];
  if (u && S.mode === 'firebase') fields.splice(1, 1);
  const v = await formModal({title: u ? 'تعديل المستخدم' : 'مستخدم جديد', fields, values: u || {role: 'member'}});
  if (!v) return;
  if (u && u.id === S.me.id) v.role = u.role;
  if (u) await run(() => B().update('users', u.id, {...v, updatedAt: nowISO()}), 'حُفظ');
  else await run(() => B().add('users', {...v, createdAt: nowISO()}), 'أُضيف المستخدم');
}

/* ---------- الأحداث ---------- */
const ACT = {
  'reg-clear': () => { const f = $('form[data-form="register"]'); if (!f) return; try { localStorage.removeItem(regKey(f.dataset.pid)); } catch (e) {} f.reset(); $('#r-saved').textContent = ''; },
  'demo-login': d => { Demo.loginAs(d.id); setTimeout(maybeWelcome, 600); },
  'demo-reset': async () => { if (await confirmBox('استبدال كل البيانات الحالية في هذا المتصفح بالبيانات النموذجية؟', 'إعادة')) { Demo.reset(); toast('أُعيدت البيانات النموذجية'); } },
  logout: async () => { if (prOK()) { PR.on = null; try { await B().ping?.(dstr(new Date()), false); } catch (e) {} } tCacheSet(null); setVars(null); themeKey = null; return B().logout(); },
  google: () => { popDue(); run(() => FB.google()); },
  'toggle-signup': () => { S.ui.signup = !S.ui.signup; render(); },
  forgot: async () => {
    const email = ($('#l-email') || {}).value || '';
    if (!email) { $('#l-err').textContent = 'اكتب بريدك أولاً ثم اضغط «نسيت كلمة المرور»'; return; }
    run(() => FB.reset(email.trim()), 'أُرسل رابط إعادة التعيين إلى بريدك');
  },
  'dq-more': d => { S.ui[d.k] = !S.ui[d.k]; render(); },
  'goto-ptab': d => { S.ui.ptab = d.tab; if (location.hash === '#project-' + d.id) render(); else location.hash = 'project-' + d.id; },
  changelog: () => { if (isPMO()) showChangelog(); },
  'goto-alert': d => { closeModal(); S.ui.ptab = d.tab || 'overview'; if (d.ph) S.ui.openPh = d.ph; S.ui.hl = d.ref || (d.ph ? 'ph:' + d.ph : 'tabs'); if (location.hash === '#project-' + d.id) render(); else location.hash = 'project-' + d.id; },
  ptab: d => { const o = $('.tabs button.on'); S.ui.pillFrom = o ? {x: o.offsetLeft, y: o.offsetTop, w: o.offsetWidth, h: o.offsetHeight} : null; S.ui.ptab = d.id; render(); },
  'add-project': () => saveProject(null),
  'edit-project': d => saveProject(proj(d.id)),
  'del-project': d => delProject(proj(d.id)),
  'add-task': d => saveTask(null, d.id, d.ph),
  'add-phase': d => savePhase(proj(d.id)),
  'edit-phase': d => savePhase(proj(d.id), d.ph),
  'del-phase': async d => { const p = proj(d.id), ph = (p.phases || []).find(x => x.id === d.ph); if (ph && await confirmBox(`حذف مرحلة «${ph.name}»؟`)) run(() => B().update('projects', p.id, {phases: p.phases.filter(x => x.id !== ph.id)}), 'حُذفت المرحلة'); },
  'add-wp': d => saveWp(null, d.id), 'edit-wp': d => saveWp(findIn('wps', d.id)), 'del-wp': d => delChild('wps', d.id, 'name'),
  'add-org': d => saveOrg(null, d.id), 'edit-org': d => saveOrg(findIn('orgs', d.id)), 'del-org': d => delChild('orgs', d.id, 'name'), 'import-orgs': d => importOrgs(d.id),
  'add-ev': d => saveEvent(null, d.id), 'edit-ev': d => saveEvent(findIn('events', d.id)), 'del-ev': d => delChild('events', d.id, 'title'),
  'add-ind': d => saveInd(null, d.id), 'edit-ind': d => saveInd(findIn('indicators', d.id)),
  'add-del': d => saveDel(null, d.id), 'edit-del': d => saveDel(findIn('deliverables', d.id)), 'del-del': d => delChild('deliverables', d.id, 'title'),
  'add-lf': d => saveLf(null, d.id), 'edit-lf': d => saveLf(findIn('logframe', d.id)), 'del-lf': d => delChild('logframe', d.id, 'level'),
  'import-seed': () => importSeed(),
  'import-projects': () => importProjects(),
  submit: d => submitDelivery(d.col, d.id),
  'invite-org': d => inviteOrg(d.id),
  'bulk-req': d => bulkRequest(d.id),
  pshow: d => { S.ui.pshow = d.id; render(); },
  'add-req': d => saveRequest(null, d.id, d.org), 'edit-req': d => saveRequest(findIn('requests', d.id)), 'del-req': d => delChild('requests', d.id, 'title'),
  'rev-ok': d => review(d.id, true), 'rev-back': d => review(d.id, false),
  palette: () => openPalette(),
  navtog: () => { S.ui.navOpen = !S.ui.navOpen; render(); if (S.ui.navOpen) { const a = $('#sidenav a'); if (a) a.focus(); } },
  skip: () => { const m = $('#main'); if (m) m.focus(); },
  'my-profile': async () => {
    const v = await formModal({title: 'ملفي', values: {...S.me, roleTxt: ROLES[role()] || ''}, after: `<div class="pf-pw">${icon('lock', 'sm')}<div><b>كلمة المرور</b><small class="muted">${S.mode === 'demo' || B().hasPassword?.() ? (S.me.pwChangedAt ? 'آخر تغيير ' + fmtD(localDate(S.me.pwChangedAt)) : 'لم تُغيَّر من داخل المنصة بعد') : 'تدخل بحساب Google'}</small></div><button type="button" class="btn sm" data-act="my-pw">تغيير كلمة المرور</button></div>`, fields: [{k: 'name', label: 'الاسم', req: true}, {k: 'position', label: 'المنصب الحالي', hint: 'مثال: مدير مشروع أول، أخصائي جودة'}, {k: 'email', label: 'البريد الإلكتروني', type: 'ro', hint: 'بريد تسجيل الدخول، ولا يمكن تغييره من هنا'}, {k: 'phone', label: 'الجوال (يُستخدم في تذكيرات واتساب)', type: 'tel'}, {k: 'roleTxt', label: 'الصلاحية في المنصة', type: 'ro'}]});
    if (v) run(() => B().update('users', S.me.id, {...v, updatedAt: nowISO()}), 'حُفظ ملفك');
  },
  'my-pw': () => { closeModal(true); setTimeout(myPwModal, 40); },
  'pwb-x': () => { try { sessionStorage.setItem('pmo-pwb', '1'); } catch (e) {} render(); },
  'org-creds': d => orgCreds(d.id),
  drill: d => drillDash(d.k),
  'drill-ind': d => { const i = findIn('indicators', d.id); if (i) drillInd(i); },
  'export-last': () => { const l = S.ui.lastList; if (l) exportXlsx(l.name, l.headers, l.rows); },
  export: d => runExport(d.k, d.id),
  'print-kpis': d => { const p = proj(d.id); printHtml(`مؤشرات ${p.name}`, indTable(indsOf(p.id).slice().sort((a, b) => (+a.code || 0) - (+b.code || 0)), false)); },
  'print-org': d => { const o = findIn('orgs', d.id); if (o) printHtml(`ملف جمعية: ${o.name}`, orgView(o.id).replace(/<div class="tools">[\s\S]*?<\/div><\/div>/, '</div>')); },
  'print-meet': d => { const m = findIn('meetings', d.id); if (m) printHtml('محضر اجتماع', meetingHtml(m)); },
  'rt-open': d => { closeModal(); setTimeout(() => reqThread(d.id), 40); },
  'org-chat': d => { closeModal(); S.ui.hl = 'chat'; go('org-' + d.id); if (route().v === 'org') render(); },
  'ptab-orgs': d => { S.ui.ptab = 'orgs'; const o = location.hash.match(/org-(.+)/); const x = o && findIn('orgs', o[1]); if (x) go('project-' + x.projectId); },
  'ptab-kpis': d => { S.ui.ptab = 'kpis'; go('project-' + d.id); render(); },
  tview: d => { S.ui.tview = d.id; if (d.id === 'board' && !['late', 'ms', ''].includes(S.ui.tst || '')) S.ui.tst = ''; render(); },
  kview: d => { S.ui.kview = d.id; render(); },
  ofield: d => { S.ui.ofield = S.ui.ofield === d.id ? '' : d.id; render(); },
  'g-zoom': d => { S.ui.gz = d.id; render(); },
  'g-tog': d => { const r = route(), p = proj(r.id); S.ui.gx = S.ui.gx || {}; const cur = p && ((p.phases || []).find(ph => phaseInfo(p, ph).current) || {}).id; const was = S.ui.gx[d.id] === undefined ? d.id === cur : S.ui.gx[d.id]; S.ui.gx[d.id] = !was; render(); },
  'g-all': d => { const p = proj(route().id); S.ui.gx = {}; (p && p.phases || []).forEach(ph => { S.ui.gx[ph.id] = d.id === '1'; }); render(); },
  'g-today': () => { S.ui.gScroll = ''; render(); },
  'cal-m': d => { S.ui.cm = d.id; render(); },
  'cal-k': d => { S.ui.calOff = S.ui.calOff || {}; S.ui.calOff[d.id] = !S.ui.calOff[d.id]; render(); },
  'cal-go': d => { S.ui.ptab = d.tab; closeModal(); go(d.href); render(); },
  'cal-item': d => calGo(d.key, d.pid),
  'open-task': d => taskCard(d.id),
  'ap-ics': d => apIcs(d.id),
  'ap-survey': d => apSurvey(d.id),
  'ap-doc': d => { if (!window.KB) return; kbCard(d.id); $$('#modal-root .kb-act a, #kb-pv').forEach(el => el.addEventListener('click', () => { if (isAssoc() && !apProg().read?.includes(d.id)) { apMarkRead(d.id); render(); } })); },
  'ap-read': d => { apMarkRead(d.id, !(apProg().read || []).includes(d.id)); render(); },
  'ap-stage': d => { S.ui.apStage = d.id; render(); },
  'ap-cert': () => apCert(),
  'ap-att': () => apAttModal(),
  'pp-add': d => { const p = proj(d.id); if (p && canManage(p)) popForm(p); },
  'pp-edit': d => { const x = (S.data.popups || []).find(y => y.id === d.id), p = x && proj(x.projectId); if (p && canManage(p)) popForm(p, x); },
  'pp-del': async d => { const x = (S.data.popups || []).find(y => y.id === d.id); if (x && await confirmBox(`حذف البطاقة «${x.title || (PPK[x.kind] || PPK.msg)[0]}» من النافذة المنبثقة؟`)) run(() => B().remove('popups', x.id), 'حُذفت البطاقة'); },
  'pp-on': d => { const x = (S.data.popups || []).find(y => y.id === d.id); if (x) run(() => B().update('popups', x.id, {on: x.on === false}), x.on === false ? 'فُعّلت البطاقة' : 'أُوقفت البطاقة'); },
  'pp-prev': d => { const p = proj(d.id); if (!p) return; const t0 = todayStr(); popPreview(p, popsOf(p.id).filter(x => x.on !== false && (!x.from || x.from <= t0) && (!x.to || x.to >= t0))); },
  'pp-mv': d => { const x = (S.data.popups || []).find(y => y.id === d.id); if (!x) return; const l = popsOf(x.projectId), i = l.indexOf(x), j = i + +d.d; if (j < 0 || j >= l.length) return; const y = l[j];
    run(async () => { await B().update('popups', x.id, {order: j + 1}); await B().update('popups', y.id, {order: i + 1}); await Promise.all(l.filter(z => z !== x && z !== y).map((z, k) => +z.order === l.indexOf(z) + 1 ? null : B().update('popups', z.id, {order: l.indexOf(z) + 1}))); }); },
  'ap-cert-req': () => apCertReq(),
  pview: d => { S.ui.pview = d.id; try { localStorage.setItem('pmo-pview', d.id); } catch (e) {} render(); },
  'pcard-close': () => pcToggle(null),
  'pcard-tab': d => { S.ui.ptab = d.tab; S.ui.pexp = null; go('project-' + d.id); },
  'cert-pv': d => certPreview(d.id),
  'as-new': d => { const p = proj(d.id); if (p && canOrgs(p)) assessBuilder(p); },
  'as-edit': d => { const a = (S.data.assessments || []).find(x => x.id === d.id), p = a && proj(a.projectId); if (p && canOrgs(p)) assessBuilder(p, a); },
  'as-pub': async d => { const a = (S.data.assessments || []).find(x => x.id === d.id); if (!a) return; if (!(a.questions || []).length) { toast('أضف أسئلة للاختبار أولاً', 'err'); return; } if (await confirmBox(`نشر «${a.title}» للجمعيات (${aTargets(a).length})؟ يظهر في بوابة كل جمعية.`, 'نشر')) run(() => B().update('assessments', a.id, {status: 'open', updatedAt: nowISO()}), 'نُشر الاختبار'); },
  'as-close': async d => { const a = (S.data.assessments || []).find(x => x.id === d.id); if (a && await confirmBox(`إغلاق «${a.title}»؟ لن تستطيع الجمعيات التي لم تُجب الإجابة عليه.`, 'إغلاق')) run(() => B().update('assessments', a.id, {status: 'closed', updatedAt: nowISO()}), 'أُغلق الاختبار'); },
  'as-del': async d => { const a = (S.data.assessments || []).find(x => x.id === d.id); if (a && !respOf(a.id).length && await confirmBox(`حذف الاختبار «${a.title}»؟`)) run(() => B().remove('assessments', a.id), 'حُذف الاختبار'); },
  'as-res': d => { const a = (S.data.assessments || []).find(x => x.id === d.id); if (a) assessResults(a); },
  'as-rev': d => { closeModal(); setTimeout(() => assessReview(d.id), 30); },
  'as-take': d => assessTake(d.id),
  'ref-add': d => { const p = proj(d.id); if (p && canOrgs(p)) refForm(p, null, d.st); },
  'ref-edit': d => { const r = (S.data.stagerefs || []).find(x => x.id === d.id), p = r && proj(r.projectId); if (p && canOrgs(p)) refForm(p, r); },
  'ref-del': async d => { const r = (S.data.stagerefs || []).find(x => x.id === d.id); if (r && await confirmBox(`حذف المرجع «${r.title}»؟ يختفي من مكتبة الجمعيات.`)) run(() => B().remove('stagerefs', r.id), 'حُذف المرجع'); },
  rst: d => { S.ui.rst = d.id; render(); },
  'cert-ok': async d => { const c = (S.data.certs || []).find(x => x.id === d.id), p = c && proj(c.projectId); if (!c || !p || !canManage(p)) return; closeModal(); if (!await confirmBox(`اعتماد شهادة إتمام «${c.orgName}» وإصدار رقمها؟ تستطيع الجمعية تنزيلها بعد الاعتماد مباشرة.`, 'اعتماد وإصدار')) return; const number = certNo(p); run(() => B().update('certs', c.id, {status: 'approved', number, approvedBy: S.me.id, approvedByName: S.me.name || '', approvedAt: nowISO(), access: projAccess(p)}), 'اعتُمدت الشهادة برقم ' + number); },
  'cert-no': async d => { const c = (S.data.certs || []).find(x => x.id === d.id); if (!c) return; closeModal(); const v = await formModal({title: 'رفض طلب الشهادة', submit: 'رفض', fields: [{k: 'note', label: 'السبب (يظهر للجمعية)', type: 'textarea', req: true, wide: true}]}); if (v) run(() => B().update('certs', c.id, {status: 'rejected', note: v.note, reviewedBy: S.me.id, reviewedAt: nowISO()}), 'رُفض الطلب'); },
  'assoc-link': d => { const url = apLink(d.id); openModal(`<h3>رابط دخول الجمعيات</h3><p class="muted">صفحة دخول خاصة بالجمعيات بثيم المشروع. أرسلوا هذا الرابط لممثلي الجمعيات المقبولة ليدخلوا إلى بوابتهم.</p><input id="rl" value="${esc(url)}" dir="ltr" readonly onclick="this.select()"><div class="mact"><button class="btn pri" data-act="copy-rl">نسخ الرابط</button><a class="btn" href="${esc(url)}" target="_blank" rel="noopener">معاينة</a><button class="btn" data-close>إغلاق</button></div>`); },
  'ann-add': d => { const p = proj(d.id); if (p && canManage(p)) annForm(p); },
  'ann-edit': d => { const a = (S.data.announcements || []).find(x => x.id === d.id), p = a && proj(a.projectId); if (p && canManage(p)) annForm(p, a); },
  'ann-del': async d => { const a = (S.data.announcements || []).find(x => x.id === d.id); if (a && await confirmBox(`حذف الإعلان «${a.title}»؟`)) run(() => B().remove('announcements', a.id), 'حُذف الإعلان'); },
  'ev-fb': d => evFeedback(d.id),
  'dg-open': d => delGroup(d.pid, d.key),
  'dg-files': async d => { const p = proj(d.pid); if (!p || !canOrgs(p)) return; const key = d.key, title = key.slice(0, key.lastIndexOf('|')), due = key.slice(key.lastIndexOf('|') + 1), an = assocNames(p.id); const list = S.data.requests.filter(q => q.projectId === p.id && an.has(q.org) && q.title === title && (q.due || '') === due); if (!list.length) return; closeModal();
    const v = await formModal({title: 'مرفقات الطلب: ' + title, submit: 'حفظ وإرسال للجمعيات', values: {files: list[0].files || []}, fields: [{k: 'files', label: `مستندات تصل إلى ${list.length} جمعية مع هذا الطلب`, type: 'files', wide: true, ctx: () => ({projectId: p.id, org: 'مرفقات الطلبات', title})}]});
    if (v) await run(async () => { for (const q of list) await B().update('requests', q.id, {files: v.files, updatedAt: nowISO(), updatedBy: S.me.id}); }, 'حُدّثت المرفقات وظهرت للجمعيات');
    setTimeout(() => delGroup(p.id, key), 350); },
  'dg-del': async d => {
    if (!isPMO()) return;
    const p = proj(d.pid); if (!p) return;
    const key = d.key, title = key.slice(0, key.lastIndexOf('|')), due = key.slice(key.lastIndexOf('|') + 1), an = assocNames(p.id);
    const reqs = S.data.requests.filter(q => q.projectId === p.id && an.has(q.org) && q.title === title && (q.due || '') === due); if (!reqs.length) return;
    const ids = new Set(reqs.map(q => q.id)), subs = S.data.submissions.filter(x => x.targetCol === 'requests' && ids.has(x.targetId));
    closeModal();
    if (!await confirmBox(`حذف التسليم «${title}» من ${reqs.length} ${reqs.length === 1 ? 'جمعية' : 'جمعيات'}${subs.length ? ` مع ${subs.length} ملف مسلَّم` : ''}؟ يختفي من بوابات الجمعيات، ويُنقل إلى سلة المحذوفات ويمكنك استعادته.`)) return;
    let tid = null;
    const ok = await run(async () => {
      const [first, ...rest] = reqs;
      const kids = [...rest.map(q => ({col: 'requests', id: q.id, data: stripId(q)})), ...subs.map(x => ({col: 'submissions', id: x.id, data: stripId(x)}))];
      const rec = {col: 'requests', docId: first.id, title: `تسليم: ${title}`.slice(0, 200), projectId: p.id, projectName: p.name || '', data: stripId(first), kids, deletedAt: nowISO(), deletedBy: S.me.id, byName: S.me.name || ''};
      tid = await B().add('trash', rec); TRASH_CACHE.set(tid, {...rec, id: tid});
      for (const k of kids) await B().remove(k.col, k.id);
      await B().remove('requests', first.id);
    });
    if (ok && tid) toastUndo(`حُذف التسليم «${title.slice(0, 40)}» ونُقل إلى سلة المحذوفات`, () => restoreTrash(tid));
  },
  'dg-rev': async d => { await review(d.id, !!d.ok); setTimeout(() => delGroup(d.pid, d.key), 350); },
  'dg-copy': d => { const [title, due] = [d.key.slice(0, d.key.lastIndexOf('|')), d.key.slice(d.key.lastIndexOf('|') + 1)]; const an = assocNames(d.pid); const l = S.data.requests.filter(q => q.projectId === d.pid && an.has(q.org) && q.title === title && (q.due || '') === due && ['open', 'returned'].includes(reqSt(q))); const txt = `تذكير: نرجو من الجمعيات التالية رفع «${title}»${due ? ' قبل ' + fmtD(due) : ''} عبر بوابة الجمعيات:\n` + l.map(q => '• ' + q.org + (reqSt(q) === 'returned' ? ' (أُعيد للتعديل)' : '')).join('\n') + `\n\nرابط البوابة: ${apLink(d.pid)}`; navigator.clipboard?.writeText(txt).then(() => toast('نُسخ نص التذكير، الصقه في الواتساب أو البريد'), () => toast('تعذّر النسخ', 'err')); },
  'wl-close': () => wlClose(),
  'wl-task': d => { wlClose(); taskCard(d.id); },
  'wl-go': d => { wlClose(); const v = d.id; if (v === 'tasks:mine') { S.ui.tscope = 'mine'; S.ui.tst = ''; go('tasks'); } else if (v === 'tasks:late') { S.ui.tscope = isStaff() ? 'all' : 'mine'; S.ui.tst = 'late'; S.ui.tview = 'table'; go('tasks'); } else { if (v.startsWith('project-')) S.ui.ptab = 'overview'; go(v); } render(); },
  'tcard-edit': d => { const t = findIn('tasks', d.id); closeModal(); if (t) saveTask(t); },
  'tcard-del': d => { const t = findIn('tasks', d.id); closeModal(); if (t) trashFlow('tasks', t.id, t.title); },
  'tcard-open': d => { const t = findIn('tasks', d.id); if (!t) return; closeModal(); S.ui.ptab = 'plan'; if (t.phaseId) S.ui.openPh = t.phaseId; S.ui.hl = t.id; if (location.hash === '#project-' + t.projectId) render(); else location.hash = 'project-' + t.projectId; },
  'tcard-st': async d => { await setTaskStatus(d.id, d.st); setTimeout(() => { if ($('#modal-root .tk-card')) taskCard(d.id); }, 350); },
  'cal-day': d => calDay(d.id, d.pid, d.hi),
  att: d => { const e = findIn('events', d.id); if (e) attendance(e); },
  'att-all': () => { $$('#attf .attlist input').forEach(i => { i.checked = true; }); $('#attf').dispatchEvent(new Event('change')); },
  'att-none': () => { $$('#attf .attlist input').forEach(i => { i.checked = false; }); $('#attf').dispatchEvent(new Event('change')); },
  promote: d => { S.ui.promFrom = ''; promote(d.id); },
  scores: d => scoresGrid(d.id),
  'reg-link': d => { const url = regLink(d.id); openModal(`<h3>رابط نموذج التسجيل</h3><p class="muted">أرسل هذا الرابط لجمعية أفق لتنشره مع الإعلان. لا يحتاج من يفتحه إلى حساب، وتصل الطلبات إلى قسم «طلبات التسجيل الواردة».</p><input id="rl" value="${esc(url)}" dir="ltr" readonly onclick="this.select()"><div class="mact"><button class="btn pri" data-act="copy-rl">نسخ الرابط</button><button class="btn" data-close>إغلاق</button></div>`); },
  'copy-rl': async () => { try { await navigator.clipboard.writeText($('#rl').value); toast('نُسخ الرابط'); } catch (e) { $('#rl').select(); toast('حدّد الرابط وانسخه يدوياً'); } },
  'reg-toggle': d => { const p = proj(d.id); run(async () => { await B().update('projects', p.id, {regOpen: !p.regOpen, updatedAt: nowISO()}); await publishPublic({...p, regOpen: !p.regOpen}); }, p.regOpen ? 'أُغلق التسجيل العام' : 'فُتح التسجيل العام'); },
  'reg-accept': d => regAccept(d.id),
  'reg-reject': async d => { const x = S.data.registrations.find(r => r.id === d.id); if (x && await confirmBox(`رفض طلب «${x.name}» وحذفه؟`, 'رفض')) run(() => B().remove('registrations', x.id), 'حُذف الطلب'); },
  'reg-again': () => { S.ui.regDone = ''; render(); },
  'add-meet': d => saveMeeting(null, d.id),
  'view-meet': d => viewMeeting(d.id),
  'edit-meet': d => { closeModal(); saveMeeting(findIn('meetings', d.id)); },
  'meet-items': d => { closeModal(); addMeetItems(d.id); },
  remind: d => remind(d.col, d.id),
  'send-wa': () => { const r = S.ui.rem || {}; openExt(`https://wa.me/${r.ph || ''}?text=${encodeURIComponent($('#rem-t').value)}`); },
  'send-mail': () => { const r = S.ui.rem || {}; openExt(`mailto:${r.email || ''}?subject=${encodeURIComponent(r.subj || '')}&body=${encodeURIComponent($('#rem-t').value)}`); },
  'copy-rem': async () => { try { await navigator.clipboard.writeText($('#rem-t').value); toast('نُسخ النص'); } catch (e) { toast('تعذّر النسخ', 'err'); } },
  'edit-task': d => saveTask(S.data.tasks.find(x => x.id === d.id)),
  'del-task': d => { const t = S.data.tasks.find(x => x.id === d.id); if (t) trashFlow('tasks', t.id, t.title); },
  'add-risk': d => saveRisk(null, d.id),
  'edit-risk': d => saveRisk(S.data.risks.find(x => x.id === d.id)),
  'del-risk': d => { const r = S.data.risks.find(x => x.id === d.id); if (r) trashFlow('risks', r.id, r.title); },
  'add-action': d => saveAction(null, d.id),
  'edit-action': d => saveAction(S.data.actions.find(x => x.id === d.id)),
  'done-action': d => run(() => B().update('actions', d.id, {status: 'done', completedAt: todayStr(), updatedAt: nowISO(), updatedBy: S.me.id}), 'أُغلق الإجراء'),
  'del-action': d => { const a = S.data.actions.find(x => x.id === d.id); if (a) trashFlow('actions', a.id, a.title); },
  'new-report': d => newReport(d.id, d.type || 'weekly'),
  'view-report': d => { const r = S.data.reports.find(x => x.id === d.id); if (r) viewReport(r); },
  'print-report': d => { const r = findRep(d.id); if (r) printHtml('تقرير حالة المشروع', reportHtml(r)); },
  'pdf-report': d => { const r = findRep(d.id); if (r) { const p = proj(r.projectId) || {}; exportPdf('تقرير حالة المشروع', reportHtml(r), `تقرير ${RTYPES[r.type] || ''} - ${p.code || p.name || ''} - ${r.date || todayStr()}`); } },
  'copy-report': async d => { const r = findRep(d.id); try { await navigator.clipboard.writeText(reportText(r)); toast('نُسخ نص التقرير'); } catch (e) { toast('تعذّر النسخ في هذا المتصفح', 'err'); } },
  'del-report': d => { const r = S.data.reports.find(x => x.id === d.id); if (r) trashFlow('reports', r.id, `تقرير ${RTYPES[r.type] || ''} ${fmtD(r.date)}`.replace(/\s+/g, ' ')); },
  'trash-restore': async d => { if (await run(() => restoreTrash(d.id), 'استُعيد العنصر إلى مكانه')) render(); },
  'trash-purge': async d => { const t = S.data.trash.find(x => x.id === d.id); if (t && await confirmBox(`حذف «${t.title}» نهائياً؟ لا يمكن استعادته بعد ذلك.`, 'حذف نهائي')) run(() => B().remove('trash', t.id), 'حُذف نهائياً'); },
  'act-profile': d => activityProfile(d.id),
  'proj-tools': d => { const p = proj(d.id); if (p && isPMO()) projTools(p); },
  'proj-theme': d => { const p = proj(d.id); if (p && isPMO()) projThemeForm(p); },
  'theme-new': () => themeForm(),
  'theme-edit': d => themeForm(S.data.themes.find(x => x.id === d.id)),
  'theme-del': d => { const t = S.data.themes.find(x => x.id === d.id); if (t) trashFlow('themes', t.id, 'ثيم ' + t.name); },
  'theme-preview': d => { S.ui.previewTheme = S.ui.previewTheme === d.id ? '' : d.id; render(); },
  'notify-approval': d => { const u = user(d.id); if (u) notifyApproval(u, u.role, true); },
  'act-day': d => { S.ui.actDay = d.day; activityProfile(d.id); },
  'print-exec': () => printHtml(`الملخص التنفيذي — ${fmtD(todayStr())}`, executiveHtml()),
  'add-user': () => saveUser(null),
  'edit-user': d => saveUser(user(d.id)),
  'user-off': async d => {
    const u = user(d.id); if (!u || !await confirmBox(`إيقاف حساب «${u.name}»؟ لن يستطيع الدخول أو رؤية أي بيانات، ويمكنك إعادة تفعيله لاحقاً.`, 'إيقاف الحساب')) return;
    run(async () => { await B().update('users', u.id, {role: 'disabled', prevRole: u.role, disabledAt: nowISO(), disabledBy: S.me.id}); await dropInvite(u.email); }, `أُوقف حساب ${u.name}`);
  },
  'user-on': async d => {
    const u = user(d.id); if (!u) return;
    const r = u.prevRole && u.prevRole !== 'disabled' && u.prevRole !== 'pending' ? u.prevRole : 'member';
    if (await confirmBox(`إعادة تفعيل حساب «${u.name}» بدور «${ROLES[r]}»؟ تستطيع تغيير الدور بعدها من القائمة.`, 'إعادة التفعيل')) run(() => B().update('users', u.id, {role: r, disabledAt: null, updatedAt: nowISO()}), `أُعيد تفعيل حساب ${u.name}`);
  },
  'del-user': async d => {
    const u = user(d.id); if (!u || !await confirmBox(`حذف ملف «${u.name}» نهائياً؟ إن دخل بنفس البريد لاحقاً سيظهر كحساب جديد «بانتظار التفعيل». لمنعه من تسجيل الدخول نهائياً احذف حسابه أيضاً من Firebase ← Authentication.`, 'حذف نهائي')) return;
    run(async () => { await dropInvite(u.email); await B().remove('users', u.id); }, 'حُذف ملف المستخدم');
  }
};

document.addEventListener('click', e => {
  const ov = e.target.closest('[data-ov]');
  if (ov && e.target === ov) { closeModal(true); return; }
  if (e.target.closest('[data-close]')) { closeModal(true); return; }
  const a = e.target.closest('[data-act]');
  if (a && a.tagName !== 'SELECT') { e.preventDefault(); const f = ACT[a.dataset.act]; if (f) f(a.dataset); return; }
  const tk = e.target.closest('[data-tid],article.tcard[data-task]');
  if (tk && !e.target.closest('a,button,select,input,label,textarea')) { taskCard(tk.dataset.tid || tk.dataset.task); return; }
  const pc = e.target.closest('[data-pcard]');
  if (pc && !pc.classList.contains('open') && !e.target.closest('a,button,select,input')) { pcToggle(pc.dataset.pcard); return; }
  const row = e.target.closest('tr[data-href]');
  if (row && !e.target.closest('a,button,select,input')) go(row.dataset.href);
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.dataset.act === 'tc-status') { setTaskStatus(el.dataset.id, el.value); return; }
  if (el.classList.contains('trole')) {
    const p = proj(el.dataset.pid); if (!p || !canManage(p)) return;
    if (el.value === '__other') {
      el.value = el.dataset.cur || '';
      formModal({title: `دور ${userName(el.dataset.uid)} في المشروع`, fields: [{k: 'r', label: 'اكتب الدور', req: true, wide: true}], values: {r: el.dataset.cur || ''}}).then(o => {
        if (!o) return; const v = o.r.slice(0, 50), cur = {...(p.teamRoles || {})}; cur[el.dataset.uid] = v;
        run(() => B().update('projects', p.id, {teamRoles: cur, updatedAt: nowISO()}), `دور ${userName(el.dataset.uid)}: ${v}`);
      });
      return;
    }
    const v = el.value.trim().slice(0, 50), cur = {...(p.teamRoles || {})};
    if ((cur[el.dataset.uid] || '') === v) return;
    if (v) cur[el.dataset.uid] = v; else delete cur[el.dataset.uid];
    run(() => B().update('projects', p.id, {teamRoles: cur, updatedAt: nowISO()}), v ? `دور ${userName(el.dataset.uid)}: ${v}` : 'أُزيل الدور');
    return;
  }
  if (el.dataset.act === 'set-role') {
    const u = user(el.dataset.id);
    if (u) { const was = u.role; run(() => B().update('users', u.id, {role: el.value, updatedAt: nowISO()}), `أصبح دور ${u.name}: ${ROLES[el.value]}`).then(ok => { if (ok && was === 'pending' && el.value !== 'pending') notifyApproval(u, el.value); }); }
  } else if (el.dataset.filter && el.tagName === 'SELECT') { S.ui[el.dataset.filter] = el.value; render(); }
});
document.addEventListener('input', e => { const el = e.target; if (el.dataset.filter && el.tagName === 'INPUT') { S.ui[el.dataset.filter] = el.value; render(); } });
document.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('details.phase') && d.open) S.ui.openPh = d.dataset.ph; }, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#modal-root').innerHTML) closeModal(true);
  else if (e.key === 'Tab' && $('#modal-root').innerHTML) {
    const f = $$('#modal-root a[href], #modal-root button:not([disabled]), #modal-root input:not([disabled]), #modal-root select, #modal-root textarea').filter(x => x.offsetParent !== null);
    if (f.length) { const first = f[0], last = f[f.length - 1]; if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); } }
  }
  else if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K' || e.code === 'KeyK')) { e.preventDefault(); if (!$('#pal-q')) openPalette(); }
});
const tipEl = document.createElement('div'); tipEl.id = 'tip'; tipEl.setAttribute('role', 'tooltip'); document.body.appendChild(tipEl);
document.addEventListener('mouseover', e => { const t = e.target.closest && e.target.closest('[data-tip]'); if (!t) { tipEl.classList.remove('on'); return; } tipEl.textContent = t.dataset.tip; tipEl.classList.add('on'); });
document.addEventListener('mousemove', e => { if (!tipEl.classList.contains('on')) return; const w = tipEl.offsetWidth, h = tipEl.offsetHeight; let x = e.clientX - w / 2, y = e.clientY - h - 14; if (y < 6) y = e.clientY + 18; x = clamp(x, 6, innerWidth - w - 6); tipEl.style.transform = `translate(${x}px,${y}px)`; });
document.addEventListener('scroll', () => tipEl.classList.remove('on'), true);
['input', 'change'].forEach(ev => document.addEventListener(ev, e => { const f = e.target.closest && e.target.closest('form[data-form="register"]'); if (f) regSave(f); }));
document.addEventListener('dragstart', e => { const c = e.target.closest && e.target.closest('[data-task]'); if (!c) return; e.dataTransfer.setData('text/plain', c.dataset.task); e.dataTransfer.effectAllowed = 'move'; c.classList.add('dragging'); tipEl.classList.remove('on'); });
document.addEventListener('dragend', e => { const c = e.target.closest && e.target.closest('[data-task]'); if (c) c.classList.remove('dragging'); $$('.bcol.over').forEach(x => x.classList.remove('over')); });
document.addEventListener('dragover', e => { const col = e.target.closest && e.target.closest('[data-drop]'); if (!col) return; e.preventDefault(); $$('.bcol.over').forEach(x => x !== col && x.classList.remove('over')); col.classList.add('over'); });
document.addEventListener('drop', e => { const col = e.target.closest && e.target.closest('[data-drop]'); if (!col) return; e.preventDefault(); col.classList.remove('over'); const id = e.dataTransfer.getData('text/plain'); if (id) setTaskStatus(id, col.dataset.drop); });
document.addEventListener('submit', async e => {
  const f = e.target;
  if (!f.dataset.form) return;
  e.preventDefault();
  if (f.dataset.form === 'chat') { chatSend(f); return; }
  if (f.dataset.form === 'cert-verify') { certVerify(f.dataset.pid, ($('#cv-no') || {}).value); return; }
  if (f.dataset.form === 'register') { submitRegistration(f); return; }
  const email = ($('#l-email').value || '').trim(), pw = $('#l-pw').value, err = $('#l-err');
  err.textContent = '';
  if (!email || !pw) { err.textContent = 'اكتب البريد وكلمة المرور'; return; }
  try {
    if (f.dataset.form === 'signup') {
      const name = ($('#l-name').value || '').trim();
      if (!name) { err.textContent = 'اكتب اسمك'; return; }
      await FB.signup(name, email, pw);
    } else { popDue(); await FB.login(email, pw); }
  } catch (x) { err.textContent = errMsg(x); }
});
window.addEventListener('hashchange', () => { S.ui.navOpen = false; const r = route(); if (r.v !== 'project') S.ui.ptab = 'overview'; render(); window.scrollTo(0, 0); });

/* ---------- البيانات النموذجية ---------- */
function seed() { return window.PMO_SEED ? window.PMO_SEED() : Object.fromEntries(COLS.map(c => [c, []])); }
/* ---------- التشغيل ---------- */
if (S.mode === 'firebase') FB.init(); else Demo.init();
})();
