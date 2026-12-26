import type { Metadata } from 'next';
import { Cairo } from 'next/font/google';
import { Navbar } from '@/components/Navbar';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'دليل العيادات',
    template: '%s | دليل العيادات',
  },
  description: 'تطبيق Next.js App Router للعيادات والصفحات التعريفية والخدمات الطبية.',
  icons: {
    icon: '/icon.png',
  },
  openGraph: {
    title: 'دليل العيادات',
    description: 'تطبيق Next.js App Router للعيادات والصفحات التعريفية والخدمات الطبية.',
    locale: 'ar_SY',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'دليل العيادات',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <Navbar />
        <div className="flex-1">{children}</div>
        <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-500">
          دليل العيادات — جميع الحقوق محفوظة
        </footer>
      </body>
    </html>
  );
}