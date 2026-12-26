import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-slate-900">404 — الصفحة غير موجودة</h1>
      <p className="mt-3 text-sm text-slate-600">
        العنصر أو العيادة المطلوبة غير متوفرة.
      </p>
      <Link
        href="/clinics"
        className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        العودة إلى العيادات
      </Link>
    </main>
  );
}
