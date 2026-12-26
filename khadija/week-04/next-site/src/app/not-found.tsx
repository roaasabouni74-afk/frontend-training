import Link from 'next/link';

const NotFound = () => {
  return (
    <main className="mx-auto max-w-xl px-4 py-16 text-center">
      <h1 className="text-3xl font-bold text-white">404 - الصفحة أو الطبيب غير موجود</h1>
      <p className="mt-3 text-sm text-slate-300">تعذر العثور على المطلوب.</p>
      <Link
        href="/doctors"
        className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        العودة إلى قائمة الأطباء
      </Link>
    </main>
  );
};

export default NotFound;
