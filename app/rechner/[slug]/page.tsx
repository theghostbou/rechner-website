import { calculators } from '../../../data/calculators';
import Calculator from '../../../components/Calculator';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function RechnerPage({ params }: PageProps) {
  const resolvedParams = await params;
  const calculator = calculators.find(c => c.slug === resolvedParams.slug);

  if (!calculator) {
    notFound();
  }

  // Prepare calculator data for client component without functions
  const serializedCalculator = {
    ...calculator,
    // Remove functions and replace with identifiers
    formula: calculator.slug,  // Use slug to identify formula in client component
    resultText: calculator.slug  // Use slug to identify result formatter in client component
  };

  return <Calculator calculator={serializedCalculator} />;
}

export function generateStaticParams() {
  return calculators.map((calculator) => ({
    slug: calculator.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const resolvedParams = await params;
  const calculator = calculators.find(c => c.slug === resolvedParams.slug);

  // Keyword-optimierte Meta-Tags für SEO
  let keywords = '';
  switch(calculator?.slug) {
    case 'gramm-in-ml':
      keywords = 'gramm in ml, ml in gramm, umrechnung gramm milliliter, gewichtsumrechner, umrechnung';
      break;
    case 'schritte-in-km':
      keywords = 'schritte in km, schrittzähler umrechnung, schritte kilometer rechner, distanz berechnung, schritte wandern';
      break;
    case 'brutto-netto':
      keywords = 'brutto netto rechner, nettolohn berechnen, gehaltsrechner deutschland, brutto zu netto, lohnsteuer rechner';
      break;
    case 'bmi-rechner':
      keywords = 'bmi rechner, body mass index berechnen, bmi formel, gewichtskalkulator, gesundheitsrechner';
      break;
    default:
      keywords = 'online rechner, umrechnung, berechnung, rechner kostenlos';
  }

  return {
    title: `${calculator?.title} - Kostenlos online berechnen | RechnerPro`,
    description: `${calculator?.description} Mit unserem kostenlosen Online-Rechner können Sie schnell und präzise Ergebnisse erhalten.`,
    keywords: keywords,
    openGraph: {
      title: `${calculator?.title} - Kostenlos online berechnen`,
      description: calculator?.description,
      type: 'article',
      locale: 'de_DE',
    },
    twitter: {
      card: 'summary_large_image',
      title: calculator?.title,
      description: calculator?.description,
    },
    alternates: {
      canonical: `https://www.kostenlos-rechner.de/rechner/${calculator?.slug}`,
    }
  };
}

// Sitemap generieren
export async function generateSitemap() {
  return calculators.map((calculator) => ({
    url: `https://www.kostenlos-rechner.de/rechner/${calculator.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));
}