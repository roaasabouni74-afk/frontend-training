'use client';

import Link from 'next/link';
import { useState } from 'react';
import { doctors } from '@/data/doctors';

const specialties = ['الكل', ...Array.from(new Set(doctors.map((d) => d.specialty)))];

const DoctorsLayout = ({ children }: { children: React.ReactNode }) => {
  const [selected, setSelected] = useState('الكل');

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 p-6 md:flex-row">
      <aside className="w-full shrink-0 rounded border bg-white p-4 md:w-60">
        <h2 className="mb-3 font-bold">التصفية حسب التخصص</h2>
        <ul className="space-y-1.5 text-sm">
          {specialties.map((spec) => (
            <li key={spec}>
              <button
                type="button"
                onClick={() => setSelected(spec)}
                className={`w-full rounded px-3 py-1.5 text-right ${
                  selected === spec ? 'bg-blue-600 text-white' : 'hover:bg-slate-100'
                }`}
              >
                {spec}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t pt-3 text-xs text-slate-500">
          <Link href="/doctors/error" className="text-red-600 hover:underline">
            تجربة حالة الخطأ (error)
          </Link>
        </div>
      </aside>
      <section className="min-w-0 flex-1" data-selected-specialty={selected}>
        {children}
      </section>
    </div>
  );
};

export default DoctorsLayout;
