'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CalculatorProps {
  calculator: {
    slug: string;
    title: string;
    description: string;
    inputs: any[];
    formula: string; // Serialized function name, will be handled by component logic
    resultText: string; // Serialized result formatter name, will be handled by component logic
    realTime: boolean;
  };
}

// Define formulas as separate functions available client-side
const calculateFormula = (slug: string, inputs: Record<string, any>) => {
  switch (slug) {
    case 'gramm-in-ml':
      return (inputs.gramm || 0) / parseFloat(inputs.dichte || "1");
    case 'schritte-in-km':
      const standardLaenge = inputs.schrittlaenge || 70;
      return (inputs.schritte * standardLaenge) / 100000;
    case 'brutto-netto':
      const brutto = inputs.brutto || 0;
      const steuerklasse = inputs.steuerklasse || "1";
      const steuerFaktoren: Record<string, number> = {
        "1": 0.65, "2": 0.67, "3": 0.72,
        "4": 0.65, "5": 0.55, "6": 0.45
      };
      return brutto * (steuerFaktoren[steuerklasse] || 0.65);
    case 'bmi-rechner':
      return (inputs.gewicht || 0) / (((inputs.groesse || 0) / 100) ** 2);
    default:
      return 0;
  }
};

const formatResult = (slug: string, result: number) => {
  switch (slug) {
    case 'gramm-in-ml':
      return `${result.toFixed(2)} ml`;
    case 'schritte-in-km':
      return `${result.toFixed(2)} Kilometer`;
    case 'brutto-netto':
      return `≈ ${result.toFixed(2)} € Netto`;
    case 'bmi-rechner':
      let kategorie = "";
      if (result < 18.5) kategorie = "Untergewicht";
      else if (result < 25) kategorie = "Normalgewicht";
      else if (result < 30) kategorie = "Übergewicht";
      else kategorie = "Adipositas";
      return `BMI: ${result.toFixed(1)} (${kategorie})`;
    default:
      return result.toString();
  }
};

export default function Calculator({ calculator }: CalculatorProps) {
  const [inputs, setInputs] = useState<Record<string, any>>({});
  const [result, setResult] = useState<any>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  useEffect(() => {
    if (calculator.realTime && Object.keys(inputs).length > 0) {
      const timeout = setTimeout(() => {
        calculateResult();
      }, 500);

      return () => clearTimeout(timeout);
    }
  }, [inputs]);

  const handleInputChange = (name: string, value: any) => {
    setInputs(prev => ({ ...prev, [name]: value }));
  };

  const calculateResult = async () => {
    setIsCalculating(true);

    // Simulate calculation delay for better UX
    await new Promise(resolve => setTimeout(resolve, 300));

    try {
      if (Object.keys(inputs).length > 0) {
        const calculated = calculateFormula(calculator.slug, inputs);
        setResult(calculated);
      }
    } catch (error) {
      setResult(null);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-purple-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold gradient-text mb-4">
            {calculator.title}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {calculator.description}
          </p>
        </motion.header>

        {/* Schema.org Structured Data für den Rechner */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              "name": calculator.title,
              "applicationCategory": "UtilitiesApplication",
              "description": calculator.description,
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "EUR"
              },
              "operatingSystem": "WebBrowser",
              "url": `https://www.kostenlos-rechner.de/rechner/${calculator.slug}`,
              "inLanguage": "de-DE",
              "creator": {
                "@type": "Organization",
                "name": "Kostenlos-Rechner.de"
              }
            })
          }}
        />

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 mb-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {calculator.inputs.map((input, index) => (
              <motion.div
                key={input.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="space-y-2"
              >
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  {input.label}
                </label>

                {input.type === 'select' ? (
                  <select
                    className="glass-input w-full"
                    onChange={(e) => handleInputChange(input.name, e.target.value)}
                  >
                    <option value="">Bitte wählen</option>
                    {input.options?.map((opt: any) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <motion.input
                    whileFocus={{ scale: 1.02 }}
                    type={input.type}
                    placeholder={input.placeholder}
                    className="glass-input w-full"
                    onChange={(e) => handleInputChange(input.name, input.type === 'number' ? parseFloat(e.target.value) || 0 : e.target.value)}
                  />
                )}
              </motion.div>
            ))}
          </div>

          {!calculator.realTime && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-semibold text-lg hover:shadow-lg transition-all duration-300"
              onClick={calculateResult}
              disabled={isCalculating}
            >
              {isCalculating ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full mx-auto"
                />
              ) : (
                'Berechnen'
              )}
            </motion.button>
          )}
        </motion.div>

        {/* Result Display */}
        <AnimatePresence>
          {result !== null && !isNaN(result) && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.9 }}
              className="glass-card rounded-3xl p-8 text-center"
            >
              <motion.h3
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-2xl font-bold gradient-text mb-4"
              >
                Ergebnis
              </motion.h3>

              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="text-4xl font-bold text-gray-800 dark:text-white mb-4"
              >
                {formatResult(calculator.slug, result)}
              </motion.p>

              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.6, duration: 1 }}
                className="h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}