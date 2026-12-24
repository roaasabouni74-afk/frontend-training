import Link from 'next/link';

const NotFoundPage = () => {
  return (
    <main className="mx-auto max-w-xl space-y-4 p-10 text-center">
      <h1 className="text-3xl font-bold">الصفحة أو الطبيب غير موجود</h1>
      <p className="text-slate-600">تعذر العثور على المطلوب.</p>
      <Link
        href="/doctors"
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        العودة إلى قائمة الأطباء
      </Link>
    </main>
  );
};

export default NotFoundPage;
