import Link from 'next/link';
import { CLINICS } from '@/data/clinics';

export default function ClinicsPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold">قائمة العيادات</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {CLINICS.map((clinic) => (
          <Link
            key={clinic.id}
            href={`/clinics/${clinic.id}`}
            className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-blue-500"
          >
            <h2 className="text-lg font-semibold text-slate-900">{clinic.name}</h2>
            <p className="mt-1 text-sm text-blue-600">{clinic.specialty}</p>
            <p className="mt-2 text-sm text-slate-600">{clinic.city} — {clinic.address}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
