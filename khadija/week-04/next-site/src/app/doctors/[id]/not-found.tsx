import Link from 'next/link';

const DoctorNotFound = () => (
  <section className="space-y-4 p-6">
    <h1 className="text-xl font-bold">الطبيب غير موجود</h1>
    <Link href="/doctors" className="underline">
      العودة إلى قائمة الأطباء
    </Link>
  </section>
);

export default DoctorNotFound;
