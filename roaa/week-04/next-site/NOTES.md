# ملاحظات مكونات الخادم ومكونات العميل (ب4-3)

## تجربة خطأ مقصود: استخدام `useState` في مكوّن خادم
- **الخطأ:** محاولة استخدام `useState` داخل React Server Component بدون `'use client'` تفشل في البناء/الترجمة.
- **السبب:** مكونات الخادم تُنفَّذ على الخادم ولا تملك حالة تفاعلية أو Hooks الخاصة بالمتصفح، لذا يجب عزل التفاعل في مكوّن عميل صغير.

## جدول المكونات
| المكوّن | النوع | السبب |
| :--- | :--- | :--- |
| `src/app/layout.tsx` | Server | تخطيط جذري يمرّر `children` ولا يحتاج حالة عميل. |
| `src/components/Navbar.tsx` | Client | يستخدم `usePathname` لتحديد الرابط النشط. |
| `src/app/(marketing)/page.tsx` | Server | محتوى تعريفي ثابت. |
| `src/app/(marketing)/about/page.tsx` | Server | محتوى تعريفي ثابت. |
| `src/app/(marketing)/contact/page.tsx` | Server | محتوى تعريفي ثابت. |
| `src/app/clinics/page.tsx` | Server | يعرض قائمة ثابتة من `src/data/clinics.ts`. |
| `src/app/clinics/[id]/page.tsx` | Server | يقرأ `params` و`generateStaticParams` ويمرّر محتوى الخادم إلى `ClinicTabs`. |
| `src/components/FavoriteClinicButton.tsx` | Client | يحتاج `onClick` و`useState` و`localStorage`. |
| `src/components/ClinicTabs.tsx` | Client | يدير التبويب النشط ويعرض محتوى خادم ممرّر كـ props. |
