/* الصق هنا إعدادات تطبيق الويب من Firebase (Project settings > General > Your apps > SDK setup and configuration > Config).
   مهم: تأكد من وجود databaseURL، وهو رابط Realtime Database الظاهر أعلى تبويب Data.
   هذه القيم ليست أسرارًا؛ الحماية تتم عبر قواعد قاعدة البيانات. اترك القيم كما هي لتشغيل الموقع في وضع التجربة دون حفظ. */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyBZM4zXAMWB5Ij22R-qsSd4MPCmSjr7GPQ",
  authDomain: "kafaat-test-7d02b.firebaseapp.com",
  databaseURL: "https://kafaat-test-7d02b-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kafaat-test-7d02b",
  storageBucket: "kafaat-test-7d02b.firebasestorage.app",
  messagingSenderId: "416287508568",
  appId: "1:416287508568:web:8ebccbc8d5417fd505622d",
  measurementId: "G-X9S6455SY4"
};

/* التصحيح المقالي الدقيق بالذكاء الاصطناعي (Firebase AI Logic + Gemini). راجع الخطوة 8 في README.
   الصق هنا مفتاح reCAPTCHA Enterprise (المفتاح نفسه الذي سجلته في App Check)، وهو ليس سريًا.
   اتركه PASTE_... أو اجعل enabled: false ليعمل الموقع بالتصحيح التقريبي بالكلمات المفتاحية. */
window.AI_CONFIG = {
  enabled: true,
  recaptchaSiteKey: "6LfnkEcuAAAAADb3Qxj2n7Qtqy4BnKbEZy8QrP4L",
  recaptchaType: "enterprise",
  // النموذج الأول هو الأساسي، والثاني احتياطي إن تعذر الأول. يمكنك تغيير الأسماء دون تعديل أي ملف آخر.
  models: ["gemini-3.8-flash", "gemini-3.5-flash-lite"]
};
