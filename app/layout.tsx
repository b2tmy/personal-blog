import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Ambient from '@/components/Ambient';
import ScrollReveal from '@/components/ScrollReveal';

// 首屏前就定好主题，避免闪一下白
const themeInit = `(function(){try{var t=localStorage.getItem('shinobu-theme');if(t==='light'){document.documentElement.classList.add('light');}}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: '物語の記録 — 技术与生活',
    template: '%s | 物語の記録',
  },
  description: '分享技术心得、学习笔记和生活感悟的个人博客',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '256x256' },
    ],
    apple: '/icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Ambient />
        <ScrollReveal />
        <Header />
        <main className="relative z-10 flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
