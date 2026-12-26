import Link from 'next/link';
import { notFound } from 'next/navigation';
import { fetchClinicDetails } from '@/data/clinics';
import { FavoriteClinicButton } from '@/components/FavoriteClinicButton';
import { ClinicTabs } from '@/components/ClinicTabs';

export const dynamic = 'force-dynamic';

export default async function ClinicDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const clinic = await fetchClinicDetails(id);

  if (!clinic) {
    notFound();
  }

  return (
    <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link href="/clinics" className="text-sm text-blue-600 hover:underline">
            ← العودة إلى العيادات
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">{clinic.name}</h1>
          <p className="text-sm text-slate-500">{clinic.specialty}</p>
        </div>
        <FavoriteClinicButton clinicId={clinic.id} />
      </div>

      <ClinicTabs
        overview={<p className="text-sm text-slate-700">{clinic.description ?? 'تفاصيل العيادة.'}</p>}
        doctors={<p className="text-sm text-slate-700">الطاقم الطبي متاح حسب المواعيد.</p>}
        location={<p className="text-sm text-slate-700">{clinic.address ?? 'العنوان متوفر عند الحجز.'}</p>}
      />
    </article>
  );
}
