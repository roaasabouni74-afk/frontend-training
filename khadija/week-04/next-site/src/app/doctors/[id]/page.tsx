import Link from 'next/link';
import { notFound } from 'next/navigation';
import { doctors } from '@/data/doctors';
import FavoriteDoctorButton from '@/components/FavoriteDoctorButton';
import DoctorTabs from '@/components/DoctorTabs';

export const generateStaticParams = async () => {
  return doctors.map((doctor) => ({ id: String(doctor.id) }));
};

type DoctorDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const DoctorDetailsPage = async ({ params }: DoctorDetailsPageProps) => {
  const { id } = await params;
  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (id === 'error') {
    throw new Error('خطأ أثناء جلب بيانات الطبيب');
  }
  const doctor = doctors.find((item) => String(item.id) === id);
  if (!doctor) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-8 text-white">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <section>
          <h1 className="text-2xl font-bold">{doctor.name}</h1>
          <p className="text-slate-300">{doctor.specialty}</p>
        </section>
        <FavoriteDoctorButton doctorId={String(doctor.id)} doctorName={doctor.name} />
      </div>

      <DoctorTabs
        overviewContent={
          <div className="rounded-md border border-slate-700 p-4 text-sm text-slate-200">
            <p>الاختصاص: {doctor.specialty}</p>
            <p className="mt-1">المعرّف: {String(doctor.id)}</p>
          </div>
        }
      >
        <div className="rounded-md border border-slate-700 p-4 text-sm text-slate-200">
          <p>محتوى إضافي من الخادم داخل التبويب الثاني (يُمرَّر عبر children).</p>
        </div>
      </DoctorTabs>

      <Link
        href="/doctors"
        className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        العودة إلى قائمة الأطباء
      </Link>
    </main>
  );
};

export default DoctorDetailsPage;
