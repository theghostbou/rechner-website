'use client';
import { useEffect, useState } from 'react';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // System preference detection
    const isDarkSystem = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(isDarkSystem);
  }, []);

  return (
    <html lang="de" className={isDark ? 'dark' : ''}>
      <head>
        <title>Kostenlos-Rechner.de - Kostenlose Online Rechner für Deutschland</title>
        <meta name="description" content="Über 50 spezielle Rechner für den deutschen Markt - Kostenlos, schnell & präzise. Gramm in ML, Schritte in KM, Brutto zu Netto uvm." />
        <meta name="keywords" content="rechner, kostenlose rechner, online rechner, deutsch, deutschland, umrechner, gramm in ml, schritte in km, bmi rechner, brutto netto rechner" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph Tags für Social Media */}
        <meta property="og:title" content="Kostenlos-Rechner.de - Kostenlose Online Rechner für Deutschland" />
        <meta property="og:description" content="Über 50 spezielle Rechner für den deutschen Markt - Kostenlos, schnell & präzise. Gramm in ML, Schritte in KM, Brutto zu Netto uvm." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kostenlos-rechner.de/" />
        <meta property="og:locale" content="de_DE" />

        {/* Twitter Cards */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Kostenlos-Rechner.de - Kostenlose Online Rechner für Deutschland" />
        <meta name="twitter:description" content="Über 50 spezielle Rechner für den deutschen Markt - Kostenlos, schnell & präzise." />

        {/* Canonical Tag */}
        <link rel="canonical" href="https://www.kostenlos-rechner.de/" />

        {/* Favicon Links */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800 transition-colors duration-300">
        {/* Header mit funktionierendem Dark Mode Toggle */}
        <header className="relative z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Kostenlos-Rechner.de
              </h1>

              {/* Funktionierender Dark Mode Toggle */}
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:shadow-md transition-all duration-300"
                aria-label="Dark Mode toggle"
              >
                {isDark ? '🌙' : '☀️'}
              </button>
            </div>
          </div>
        </header>

        {children}
      </body>
    </html>
  );
}