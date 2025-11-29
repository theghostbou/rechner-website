# Kostenlose Online Rechner - Project Summary

## 🎯 PROJECT OVERVIEW
This is a German calculator website similar to fixrechner.de with 4 specialized calculators for the German market, built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 TECHNOLOGY STACK
- Next.js 14 with App Router
- TypeScript
- Tailwind CSS
- React

## 📁 PROJECT STRUCTURE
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
│   └── Calculator.tsx
├── data/
│   └── calculators.ts
├── lib/
├── public/
└── package.json
```

## 🧮 IMPLEMENTED CALCULATORS
1. **Gramm in ML Umrechner** - Converts grams to milliliters for different substances
2. **Schritte in Kilometer Umrechner** - Converts steps to kilometers
3. **Brutto zu Netto Rechner** - Calculates net salary from gross salary in Germany
4. **BMI Rechner** - Calculates Body Mass Index

## ✅ FEATURES IMPLEMENTED
- Real-time calculations
- Responsive design
- SEO-friendly URLs
- TypeScript for type safety
- Easy to extend with new calculators
- Dynamic routing for calculator pages
- Server-side rendering with static generation

## 🛠 DEPLOYMENT
- Run `npm run build` to build the project
- Run `npm start` to start the production server
- Recommended deployment on Vercel

## 🔧 HOW TO EXTEND
To add new calculators:
1. Add a new entry to `/data/calculators.ts`
2. Include the calculator in the `calculators` array with:
   - slug: URL identifier
   - title: Display title
   - description: Calculator description
   - inputs: Array of input fields
   - formula: Calculation function
   - resultText: Result formatting function
   - realTime: Whether to calculate in real-time

## 📊 DEPLOYMENT COMMANDS
```bash
# Install dependencies
npm install

# Development
npm run dev

# Build
npm run build

# Start production server
npm start
```

## 🌐 LIVE FEATURES
- Homepage at `/` showing all calculators
- Individual calculator pages at `/rechner/[calculator-slug]`
- Dynamic metadata generation for SEO
- Client-side interactivity for the calculator UI