import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CLINICS, getClinicById } from '@/data/clinics';

export function generateStaticParams() {
  return CLINICS.map((clinic) => ({ id: clinic.id }));
}

export default async function ClinicDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const clinic = getClinicById(id);

  if (!clinic) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/clinics" className="text-sm text-blue-600 hover:underline">
        ← العودة إلى قائمة العيادات
      </Link>
      <h1 className="mt-4 text-2xl font-bold">{clinic.name}</h1>
      <p className="mt-2 text-slate-600">{clinic.description}</p>
      <dl className="mt-6 space-y-2 rounded-lg border border-slate-200 bg-white p-4 text-sm">
        <div><strong>التخصص:</strong> {clinic.specialty}</div>
        <div><strong>المدينة:</strong> {clinic.city}</div>
        <div><strong>العنوان:</strong> {clinic.address}</div>
        <div><strong>الهاتف:</strong> {clinic.phone}</div>
        <div><strong>ساعات العمل:</strong> {clinic.hours}</div>
      </dl>
    </main>
  );
}
