'use client';

import { useSyncExternalStore } from 'react';

type FavoriteDoctorButtonProps = {
  doctorId: string;
  doctorName?: string;
};

const STORAGE_KEY = 'favorite-doctors';
const listeners = new Set<() => void>();

const subscribe = (callback: () => void) => {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
};

const readFavoriteIds = (): string[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

const FavoriteDoctorButton = ({ doctorId, doctorName }: FavoriteDoctorButtonProps) => {
  const isFavorite = useSyncExternalStore(
    subscribe,
    () => readFavoriteIds().includes(doctorId),
    () => false,
  );

  const handleToggle = () => {
    const current = readFavoriteIds();
    const next = current.includes(doctorId)
      ? current.filter((id) => id !== doctorId)
      : [...current, doctorId];

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // تجاهل خطأ التخزين المحلي إذا تعذّر الوصول
    }
    listeners.forEach((listener) => listener());
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isFavorite}
      className="rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
    >
      {isFavorite ? 'إزالة من المفضلة' : 'أضف للمفضلة'}
      {doctorName ? ` (${doctorName})` : ''}
    </button>
  );
};

export default FavoriteDoctorButton;
