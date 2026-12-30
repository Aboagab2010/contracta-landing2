/*
  إعدادات النظام
  ----------------
  1) الصق إعدادات مشروع Firebase مكان null في السطر firebase (من: إعدادات المشروع ← تطبيقاتك ← firebaseConfig).
     ما دامت القيمة null يعمل النظام في "الوضع التجريبي" ببيانات نموذجية محفوظة في المتصفح فقط.
  2) adminEmails: من يسجّل بأحد هذه الإيميلات يصبح مدير مكتب المشاريع تلقائياً. القائمة نفسها مكتوبة في firestore.rules.
*/
window.PMO_CONFIG = {
  appName: 'منصة إدارة المشاريع',
  appNameEn: 'Project Management Platform',
  orgName: 'كونتراكت',
  logo: 'logo.svg', // الشعار الملون: للطباعة والتقارير
  logoLight: 'logo-white.svg', // الشعار الأبيض: للقائمة الجانبية وصفحة الدخول
  // إشعار القبول: '' = نص جاهز يُرسل عبر الواتساب أو البريد يدوياً (بلا أي اشتراك)
  //               'firebase' = إرسال تلقائي عبر إضافة Trigger Email from Firestore (تحتاج خطة Blaze)
  mailVia: '',
  // بديل بلا Blaze: رابط Google Apps Script (يُستخدم فقط إذا كانت mailVia فارغة)
  mailHook: '',
  // رفع التسليمات مباشرة إلى Google Drive: رابط Web app لسكربت drive-upload.gs (اتركه فارغاً لإرسال الروابط فقط)
  driveHook: 'https://script.google.com/macros/s/AKfycbwlsnXni-9CcJl52Wemm2T244QOiebhR9wt-S_fkeLE_ksdz3RpC7kw5dSr0pnLZhkTBg/exec',

  firebase: {
    apiKey: "AIzaSyDt3pXYUJWMcG9pxHZJ7xPOGM2nWGCgRXg",
    authDomain: "pmo-db15c.firebaseapp.com",
    projectId: "pmo-db15c",
    storageBucket: "pmo-db15c.firebasestorage.app",
    messagingSenderId: "497693857254",
    appId: "1:497693857254:web:0be597142a9398f7f33227"
  },
  /* مثال:
  firebase: {
    apiKey: "...",
    authDomain: "pmo-office.firebaseapp.com",
    projectId: "pmo-office",
    storageBucket: "pmo-office.firebasestorage.app",
    messagingSenderId: "...",
    appId: "..."
  },
  */

  adminEmails: ['aboagab2010@gmail.com', 'contractax@gmail.com', 'yosef.182018@gmail.com'],

  currency: 'ر.س',
  attendanceMin: 80, // الحد الأدنى لنسبة الحضور
  // مجالات الأولوية في دعوات الجمعيات
  priorityFields: ['الصحة', 'التقنية', 'الثقافة', 'السياحة', 'البيئة', 'الترفيه', 'الرياضة'],

  // حدود التنبيهات وحالة المشروع (أخضر/أصفر/أحمر)
  thresholds: {
    svAmber: -5,        // انحراف الجدول (نقاط مئوية) الذي يحوّل المشروع للأصفر
    svRed: -15,         // ... وللأحمر
    cpiAmber: 0.95,     // مؤشر أداء التكلفة للأصفر
    cpiRed: 0.85,       // ... وللأحمر
    endingSoonDays: 14, // تنبيه اقتراب موعد الانتهاء
    staleDays: 14       // مهمة قيد التنفيذ لم تُحدَّث منذ هذه المدة
  }
};
