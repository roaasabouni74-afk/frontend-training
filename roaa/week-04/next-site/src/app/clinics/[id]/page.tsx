import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CLINICS, getClinicById } from '@/data/clinics';
import { FavoriteClinicButton } from '@/components/FavoriteClinicButton';
import { ClinicTabs } from '@/components/ClinicTabs';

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

  const overviewContent = (
    <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700">
      <p>{clinic.description}</p>
      <p className="mt-2">
        <strong>التخصص:</strong> {clinic.specialty}
      </p>
    </div>
  );

  const scheduleContent = (
    <dl className="space-y-2 rounded-lg border border-slate-200 bg-white p-4 text-sm">
      <div>
        <strong>المدينة:</strong> {clinic.city}
      </div>
      <div>
        <strong>العنوان:</strong> {clinic.address}
      </div>
      <div>
        <strong>الهاتف:</strong> {clinic.phone}
      </div>
      <div>
        <strong>ساعات العمل:</strong> {clinic.hours}
      </div>
    </dl>
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/clinics" className="text-sm text-blue-600 hover:underline">
        ← العودة إلى قائمة العيادات
      </Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{clinic.name}</h1>
        <FavoriteClinicButton clinicId={clinic.id} />
      </div>

      <ClinicTabs
        overviewContent={overviewContent}
        scheduleContent={scheduleContent}
      />
    </main>
  );
}
