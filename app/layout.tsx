import type { Metadata } from 'next';
import Script from 'next/script';
import { AppHeader } from '../components/app-header';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bytewise',
  description: 'A structured software-engineering learning platform.',
};

const themeBootstrap = `(function () {
  try {
    var preference = localStorage.getItem('bytewise-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = preference === 'dark' || (preference !== 'light' && systemDark);
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch (_) {}
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-slate-950 antialiased dark:bg-slate-950 dark:text-slate-100">
        <Script id="bytewise-theme-bootstrap" strategy="beforeInteractive">
          {themeBootstrap}
        </Script>
        <AppHeader />
        {children}
      </body>
    </html>
  );
}
