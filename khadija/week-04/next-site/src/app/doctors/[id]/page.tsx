import Link from 'next/link';
import { notFound } from 'next/navigation';
import { doctors } from '@/data/doctors';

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
    <section className="space-y-4 p-6">
      <Link href="/doctors" className="text-sm underline">
        العودة إلى قائمة الأطباء
      </Link>
      <h1 className="text-2xl font-bold">{doctor.name}</h1>
      <p>{doctor.specialty}</p>
    </section>
  );
};

export default DoctorDetailsPage;
