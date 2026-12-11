import type { Metadata } from 'next';
import Script from 'next/script';
import { AppHeader } from '../components/app-header';
import { AppFooter } from '../components/app-footer';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Bytewise | Learn software engineering',
    template: '%s | Bytewise',
  },
  description:
    'Clear explanations, structured learning paths and practical examples for software engineers.',
};

const themeBootstrap = [
  '(function () {',
  '  try {',
  "    var saved = localStorage.getItem('bytewise-theme');",
  "    var dark = saved === 'dark' || (!saved || saved === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches;",
  "    document.documentElement.classList.toggle('dark', dark);",
  "    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';",
  '  } catch (_) {}',
  '})();',
].join('\n');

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
        <AppFooter />
      </body>
    </html>
  );
}
