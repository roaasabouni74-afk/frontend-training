'use client';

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
    <div className="rounded border border-red-200 bg-red-50 p-6 text-right">
      <h2 className="text-lg font-bold text-red-800">حدث خطأ أثناء تحميل البيانات</h2>
      <p className="mt-2 text-sm text-red-700">{error.message || 'خطأ غير متوقع'}</p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
      >
        إعادة المحاولة
      </button>
    </div>
  );
};

export default DoctorsError;
