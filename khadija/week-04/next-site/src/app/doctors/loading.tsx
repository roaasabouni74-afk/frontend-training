const DoctorsLoading = () => {
  return (
    <div className="space-y-4 p-4" aria-busy="true">
      <div className="h-8 w-48 animate-pulse rounded bg-slate-200" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-28 animate-pulse rounded border bg-slate-200" />
        ))}
      </div>
    </div>
  );
};

export default DoctorsLoading;
