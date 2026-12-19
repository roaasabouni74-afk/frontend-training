const TaskCard = ({ title, status, onToggle }) => {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h2 className="font-semibold text-slate-800">{title}</h2>
        <span className="text-xs text-slate-500">{status}</span>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="rounded-md bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-700"
      >
        تبديل الحالة
      </button>
    </div>
  );
};

export default TaskCard;
