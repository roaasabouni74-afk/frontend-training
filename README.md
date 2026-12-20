# frontend-training

roaa/b1-1-readme-structure

مستودع تدريبي مشترك لفريق الواجهة الأمامية (مشروع منصة التبرعات) لتطبيق أسلوب العمل التعاوني باستخدام **GitHub Flow** ورسائل **Conventional Commits**.

## هيكل المستودع

frontend-training/
├── roaa/
│ └── week-01/
│ └── git-notes.md
├── khadija/
│ └── week-01/
└── README.md

- `roaa/week-NN/`: مجلد المهام والملفات الأسبوعية الخاصة برؤى (`NN` رقم الأسبوع مثل `01`، `02`).
- `khadija/week-NN/`: مجلد المهام والملفات الأسبوعية الخاصة بخديجة.

## قواعد العمل والفروع

1. **الفرع الرئيسي (`main`) محمي**: يُمنع الدفع المباشر (`push`) إليه.
2. **لكل مهمة فرع مستقل** يُنشأ من `main` وفق التسمية:
   - `roaa/b1-1-short-name` (مثال: `roaa/b1-1-git-notes`)
   - `khadija/b1-1-short-name`
3. **رسائل الالتزام (Commits)** تكون صغيرة وواضحة وبصيغة **Conventional Commits**:
   - `feat:` لإضافة ميزة جديدة.
   - `fix:` لإصلاح خطأ.
   - `docs:` لتعديل أو إضافة التوثيق.
   - `chore:` لأعمال الصيانة والإعدادات العامة.
4. **طلبات الدمج (Pull Requests)**: لا يتم الدمج في `main` إلا بعد مراجعة وموافقة مراجع واحد على الأقل.

## Team Members

- **Roaa** (`roaa/`)
- **Khadija** (`khadija/`)
- main

## Git Hooks (Husky, lint-staged & commitlint)

- **pre-commit (`lint-staged`):** يعمل تلقائياً قبل كل commit لتشغيل `eslint --fix` و`prettier --write` على الملفات المعدّلة فقط، لضمان تنسيق الكود وجودته قبل حفظه.
- **commit-msg (`commitlint`):** يتحقق من أن رسالة الـ commit تتبع معيار Conventional Commits (مثل `feat:`, `fix:`, `docs:`, `chore:`)، ويرفض أي رسالة مخالفة.
