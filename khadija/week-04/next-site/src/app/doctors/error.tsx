'use client';

import Link from 'next/link';
import { useEffect } from 'react';

const DoctorsError = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div
      dir="rtl"
      className="rounded border border-red-200 bg-red-50 p-6 text-right text-slate-900"
    >
      <h2 className="text-lg font-bold text-red-800">حدث خطأ أثناء تحميل البيانات</h2>
      <p className="mt-2 text-sm text-red-700">{error.message || 'خطأ غير متوقع'}</p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
        >
          إعادة المحاولة
        </button>
        <Link
          href="/doctors"
          className="rounded border border-red-300 bg-white px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"
        >
          العودة إلى قائمة الأطباء
        </Link>
      </div>
    </div>
  );
};

export default DoctorsError;
