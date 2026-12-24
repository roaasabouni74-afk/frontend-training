import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next App Router - Doctors',
  description: 'Structured App Router task with doctors directory',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
};

export default RootLayout;
