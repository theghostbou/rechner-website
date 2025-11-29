'use client';
import { calculators } from '../data/calculators';
import Link from 'next/link';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03
    }
  }
};

const itemVariants = {
  hidden: { y: 8, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.2
    }
  }
};

export default function Home() {
  // JSON-LD Structured Data
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Kostenlos-Rechner.de",
    "description": "Über 50 spezielle Rechner für den deutschen Markt - Kostenlos, schnell & präzise",
    "url": "https://www.kostenlos-rechner.de/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.kostenlos-rechner.de/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    },
    "inLanguage": "de-DE"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-gray-900 dark:to-slate-800">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData)
        }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="breadcrumb" className="container mx-auto px-4 py-2">
        <ol className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <li>
            <a href="/" className="hover:text-blue-600 dark:hover:text-blue-400">Startseite</a>
          </li>
        </ol>
      </nav>
      {/* Hero Section */}
      <section className="text-center py-12 px-4">
        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
        >
          Kostenlose Online Rechner
        </motion.h1>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-xl text-gray-600 dark:text-gray-300 mb-2 max-w-2xl mx-auto"
        >
          Über 50 spezielle Rechner für den deutschen Markt
        </motion.p>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-gray-500 dark:text-gray-400 max-w-md mx-auto"
        >
          Modern, Schnell & Präzise - Ihre Rechner-Plattform
        </motion.p>
      </section>

      {/* Calculator Grid */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-4 pb-16"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {calculators.map((calculator) => (
            <motion.div
              key={calculator.slug}
              variants={itemVariants}
              whileHover={{
                scale: 1.03,
                y: -5
              }}
              whileTap={{ scale: 0.98 }}
            >
              <Link href={`/rechner/${calculator.slug}`}>
                <div className="glass-card rounded-2xl p-6 cursor-pointer hover-lift group h-full flex flex-col">

                  {/* Symbol Icon based on calculator type */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {calculator.slug.includes('gramm') ? (
                      <span className="text-white font-bold text-lg">⚖️</span>
                    ) : calculator.slug.includes('schritte') ? (
                      <span className="text-white font-bold text-lg">📏</span>
                    ) : calculator.slug.includes('brutto') ? (
                      <span className="text-white font-bold text-lg">💰</span>
                    ) : calculator.slug.includes('bmi') ? (
                      <span className="text-white font-bold text-lg">📊</span>
                    ) : (
                      <span className="text-white font-bold text-lg">🧮</span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2 group-hover:gradient-text transition-all duration-300">
                      {calculator.title}
                    </h3>

                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 flex-grow line-clamp-2">
                      {calculator.description}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="flex justify-between items-center">
                    <span className="inline-block bg-blue-500/20 text-blue-600 dark:text-blue-400 text-xs px-3 py-1 rounded-full">
                      {calculator.category}
                    </span>

                    <motion.span
                      className="text-gray-400 group-hover:text-blue-500 text-sm"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      →
                    </motion.span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}

// Sitemap Eintrag für diese Seite
export async function generateSitemap() {
  return [
    {
      url: 'https://www.kostenlos-rechner.de/',
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];
}