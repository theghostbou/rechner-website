export const calculators = [
  {
    slug: "gramm-in-ml",
    title: "Gramm in ML Umrechner",
    category: "umrechner",
    description: "Einfache Umrechnung von Gramm in Milliliter für Lebensmittel",
    inputs: [
      { name: "gramm", type: "number", label: "Gramm (g)", placeholder: "100" },
      { name: "dichte", type: "select", label: "Substanz", 
        options: [
          { value: "1", label: "Wasser" },
          { value: "0.96", label: "Milch" },
          { value: "0.92", label: "Öl" },
          { value: "1.59", label: "Zucker" },
          { value: "0.55", label: "Mehl" }
        ]
      }
    ],
    formula: (inputs: any) => {
      return inputs.gramm / parseFloat(inputs.dichte || "1");
    },
    resultText: (result: number) => `${result.toFixed(2)} ml`,
    realTime: true
  },
  {
    slug: "schritte-in-km", 
    title: "Schritte in Kilometer Umrechner",
    category: "gesundheit",
    description: "Wandeln Sie Schritte in Kilometer um",
    inputs: [
      { name: "schritte", type: "number", label: "Anzahl Schritte", placeholder: "5000" },
      { name: "schrittlaenge", type: "number", label: "Schrittlänge (cm)", placeholder: "70" }
    ],
    formula: (inputs: any) => {
      const standardLaenge = inputs.schrittlaenge || 70;
      return (inputs.schritte * standardLaenge) / 100000;
    },
    resultText: (result: number) => `${result.toFixed(2)} Kilometer`,
    realTime: true
  },
  {
    slug: "brutto-netto",
    title: "Brutto zu Netto Rechner", 
    category: "finanzen",
    description: "Berechnen Sie Ihr Nettogehalt in Deutschland",
    inputs: [
      { name: "brutto", type: "number", label: "Bruttogehalt (€)", placeholder: "3000" },
      { name: "steuerklasse", type: "select", label: "Steuerklasse",
        options: [
          { value: "1", label: "I" },
          { value: "2", label: "II" }, 
          { value: "3", label: "III" },
          { value: "4", label: "IV" },
          { value: "5", label: "V" },
          { value: "6", label: "VI" }
        ]
      }
    ],
    formula: (inputs: any) => {
      const brutto = inputs.brutto || 0;
      const steuerklasse = inputs.steuerklasse || "1";

      const steuerFaktoren: Record<string, number> = {
        "1": 0.65, "2": 0.67, "3": 0.72,
        "4": 0.65, "5": 0.55, "6": 0.45
      };

      return brutto * (steuerFaktoren[steuerklasse] || 0.65);
    },
    resultText: (result: number) => `≈ ${result.toFixed(2)} € Netto`,
    realTime: true
  },
  {
    slug: "bmi-rechner",
    title: "BMI Rechner", 
    category: "gesundheit",
    description: "Berechnen Sie Ihren Body Mass Index",
    inputs: [
      { name: "gewicht", type: "number", label: "Gewicht (kg)", placeholder: "70" },
      { name: "groesse", type: "number", label: "Größe (cm)", placeholder: "180" }
    ],
    formula: (inputs: any) => {
      return (inputs.gewicht || 0) / (((inputs.groesse || 0) / 100) ** 2);
    },
    resultText: (result: number) => {
      let kategorie = "";
      if (result < 18.5) kategorie = "Untergewicht";
      else if (result < 25) kategorie = "Normalgewicht"; 
      else if (result < 30) kategorie = "Übergewicht";
      else kategorie = "Adipositas";
      
      return `BMI: ${result.toFixed(1)} (${kategorie})`;
    },
    realTime: true
  }
];