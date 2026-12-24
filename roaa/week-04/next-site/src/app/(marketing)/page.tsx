import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">مرحباً بك في دليل العيادات</h1>
      <p className="mt-3 text-slate-600">تصفح العيادات المتخصصة واحجز موعدك بسهولة.</p>
      <Link href="/clinics" className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        استعراض العيادات
      </Link>
    </main>
  );
}
