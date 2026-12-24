import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'Next App Router - Doctors',
  description: 'Special files in App Router',
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t bg-white px-6 py-4 text-center text-sm text-slate-600">
          منصة الأطباء — جميع الحقوق محفوظة
        </footer>
      </body>
    </html>
  );
};

export default RootLayout;
