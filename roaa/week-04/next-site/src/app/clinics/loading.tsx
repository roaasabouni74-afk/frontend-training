export default function ClinicsLoading() {
  return (
    <div className="space-y-4 animate-pulse" aria-label="جاري تحميل العيادات">
      <div className="h-7 w-48 rounded bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="h-5 w-2/3 rounded bg-slate-200" />
            <div className="mt-2 h-4 w-1/3 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-full rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
