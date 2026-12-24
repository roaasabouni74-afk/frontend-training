'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'favorite_clinics_v1';

export function FavoriteClinicButton({ clinicId }: { clinicId: string }) {
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      setIsFavorite(ids.includes(clinicId));
    } catch {
      setIsFavorite(false);
    }
  }, [clinicId]);

  function toggleFavorite() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      const ids: string[] = raw ? JSON.parse(raw) : [];
      const next = ids.includes(clinicId)
        ? ids.filter((id) => id !== clinicId)
        : [...ids, clinicId];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setIsFavorite(next.includes(clinicId));
    } catch {
      // تجاهل أخطاء التخزين في البيئات المقيدة
    }
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      aria-pressed={isFavorite}
      className={`rounded-md px-4 py-2 text-sm font-medium transition ${
        isFavorite
          ? 'bg-amber-500 text-white hover:bg-amber-600'
          : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
      }`}
    >
      {isFavorite ? '★ في المفضلة' : '☆ أضف للمفضلة'}
    </button>
  );
}