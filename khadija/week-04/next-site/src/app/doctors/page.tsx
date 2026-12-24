import Link from 'next/link';
import { doctors } from '@/data/doctors';

const DoctorsPage = () => {
  return (
    <main className="mx-auto max-w-4xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">قائمة الأطباء</h1>
      <ul className="grid gap-4 sm:grid-cols-2">
        {doctors.map((doctor) => (
          <li key={doctor.id} className="rounded border p-4">
            <h2 className="text-lg font-semibold">{doctor.name}</h2>
            <p className="text-sm text-slate-600">
              {doctor.specialty} — {doctor.city}
            </p>
            <Link
              href={`/doctors/${doctor.id}`}
              className="mt-3 inline-block text-sm font-medium text-blue-600 hover:underline"
            >
              عرض التفاصيل
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
};

export default DoctorsPage;
