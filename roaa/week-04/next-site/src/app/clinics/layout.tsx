import Link from 'next/link';
import type { ReactNode } from 'react';
import { CLINICS } from '@/data/clinics';

export default function ClinicsLayout({ children }: { children: ReactNode }) {
  const specialties = Array.from(new Set(CLINICS.map((c) => c.specialty)));

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="w-full shrink-0 rounded-lg border border-slate-200 bg-white p-4 md:w-64">
        <h2 className="text-sm font-bold text-slate-900">تصفية حسب التخصص</h2>
        <ul className="mt-3 space-y-1.5 text-sm">
          <li>
            <Link
              href="/clinics"
              className="block rounded-md px-2.5 py-1.5 text-slate-700 hover:bg-slate-100"
            >
              جميع العيادات
            </Link>
          </li>
          {specialties.map((specialty) => (
            <li key={specialty}>
              <Link
                href={`/clinics?specialty=${encodeURIComponent(specialty)}`}
                className="block rounded-md px-2.5 py-1.5 text-slate-600 hover:bg-slate-100"
              >
                {specialty}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
          <Link
            href="/clinics/error"
            className="text-rose-600 hover:underline"
          >
            اختبار حالة الخطأ (error)
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
