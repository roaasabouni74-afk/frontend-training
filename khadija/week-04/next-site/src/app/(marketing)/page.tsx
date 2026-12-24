import Link from 'next/link';

const HomePage = () => {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">منصة الأطباء</h1>
      <div className="flex gap-3">
        <Link href="/doctors" className="rounded bg-blue-600 px-4 py-2 text-white">
          الأطباء
        </Link>
        <Link href="/about" className="rounded border px-4 py-2">
          عن المنصة
        </Link>
        <Link href="/contact" className="rounded border px-4 py-2">
          تواصل معنا
        </Link>
      </div>
    </main>
  );
};

export default HomePage;
