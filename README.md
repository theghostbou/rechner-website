# Kostenlose Online Rechner

Dies ist eine Website mit über 50 speziellen Rechnern für den deutschen Markt, ähnlich wie fixrechner.de.

## Technologien

- Next.js 14 mit App Router
- TypeScript
- Tailwind CSS
- React

## Installation

1. Repository klonen
2. Abhängigkeiten installieren: `npm install`
3. Entwicklungsserver starten: `npm run dev`

## Funktionen

- Echtzeit-Berechnungen
- Responsives Design
- SEO-freundliche URLs
- Typsichere Implementierung mit TypeScript
- Einfache Erweiterung um neue Rechner

## Verfügbare Rechner

- Gramm in ML Umrechner
- Schritte in Kilometer Umrechner
- Brutto zu Netto Rechner
- BMI Rechner

## Projektstruktur

```
rechner-website/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── rechner/
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── Calculator.tsx
│   ├── InputField.tsx
│   └── ResultDisplay.tsx
├── data/
│   └── calculators.ts
├── lib/
│   └── formulas.ts
└── public/
```

## Deployment

Empfohlenes Deployment über Vercel:

1. Code in GitHub-Repository pushen
2. Auf vercel.com anmelden
3. GitHub-Repository importieren
4. Automatisches Deployment

## Entwicklung

Neue Rechner können einfach in `/data/calculators.ts` hinzugefügt werden.