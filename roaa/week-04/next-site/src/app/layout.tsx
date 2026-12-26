import type { Metadata } from 'next';
import { Navbar } from '@/components/Navbar';
import './globals.css';

export const metadata: Metadata = {
  title: 'دليل العيادات',
  description: 'تطبيق Next.js App Router للعيادات والصفحات التعريفية',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-500">
          دليل العيادات — جميع الحقوق محفوظة
        </footer>
      </body>
    </html>
  );
}
