import type { CardProps } from '../types';

const Card = ({ title = 'بطاقة', subtitle = 'تفاصيل مختصرة', children }: CardProps) => {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mb-3 text-sm text-slate-500">{subtitle}</p>
      {children}
    </section>
  );
};

export default Card;
