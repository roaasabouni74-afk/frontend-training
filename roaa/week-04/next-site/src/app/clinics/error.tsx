'use client';

import { useEffect } from 'react';

export default function ClinicsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="rounded-lg border border-rose-200 bg-rose-50 p-6 text-rose-900">
      <h2 className="text-lg font-bold">حدث خطأ أثناء تحميل بيانات العيادة</h2>
      <p className="mt-2 text-sm">{error.message || 'تعذر إتمام الطلب.'}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white hover:bg-rose-700"
      >
        إعادة المحاولة
      </button>
    </div>
  );
}
