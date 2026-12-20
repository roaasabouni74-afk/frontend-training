# ملخص GitHub Flow و Conventional Commits

## 1. ما هو GitHub Flow؟

أسلوب عمل بسيط للفرق يعتمد على أن الفرع الرئيسي `main` يكون دائماً مستقراً، وتتم أي تغييرات عبر الخطوات التالية:

1. **إنشاء فرع (Branch)** جديد من `main` باسم واضح يعبّر عن المهمة.
2. **تنفيذ التعديلات** وحفظها عبر `commits` صغيرة وواضحة.
3. **رفع الفرع** وفتح **طلب دمج (Pull Request)** نحو `main`.
4. **المراجعة والنقاش**: يقوم عضو آخر من الفريق أو المشرف بمراجعة التغييرات والموافقة عليها.
5. **الدمج (Merge)** إلى `main` ثم حذف الفرع المؤقت.

## 2. Conventional Commits (رسائل الالتزام الموحدة)

صيغة قياسية لكتابة رسائل الـ `commit` تسهل قراءة سجل المشروع:

`<type>: <وصف مختصر وواضح للتغيير>`

- **`feat:`** — إضافة ميزة جديدة.
  - مثال: `feat: add donation form component`
- **`fix:`** — إصلاح خطأ برمجي أو مشكلة في الواجهة.
  - مثال: `fix: resolve navbar overlap on mobile screens`
- **`docs:`** — إضافة أو تحديث ملفات التوثيق.
  - مثال: `docs: add repository structure and branch naming rules`
- **`chore:`** — مهام صيانة أو إعدادات عامة لا تغيّر منطق التطبيق.
  - مثال: `chore: configure repository gitignore file`

## 3. أنواع الدمج في GitHub

- **Merge commit**: يحفظ كامل تاريخ الـ commits من الفرع الفرعي ويضيف commit دمج في `main`.
- **Squash and merge**: يجمع كل الـ commits في commit واحد نظيف داخل `main`.
- **Rebase and merge**: يعيد تطبيق الـ commits فوق آخر نقطة في `main` بدون commit دمج إضافي.
