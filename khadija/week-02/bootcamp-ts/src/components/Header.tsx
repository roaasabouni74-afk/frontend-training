import type { HeaderProps } from '../types';

const Header = ({ title = 'Bootcamp React App' }: HeaderProps) => {
  return (
    <header className="border-b border-slate-200 bg-white px-6 py-4">
      <h1 className="text-xl font-bold text-slate-900">{title}</h1>
    </header>
  );
};

export default Header;
