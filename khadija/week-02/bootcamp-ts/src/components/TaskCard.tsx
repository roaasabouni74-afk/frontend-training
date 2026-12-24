import type { TaskCardProps } from '../types';

const TaskCard = ({ title, status, onToggle }: TaskCardProps) => {
  return (
    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-white p-4">
      <div>
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <span className="text-sm text-slate-600">{status}</span>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="rounded bg-slate-900 px-3 py-1.5 text-sm text-white"
      >
        تبديل الحالة
      </button>
    </div>
  );
};

export default TaskCard;
