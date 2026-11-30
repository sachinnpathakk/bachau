# bachau (बचाउ) — Zen Personal Finance & Productivity OS

A tactile, local-first personal finance and daily focus application built for high-performance students and makers. Designed with **Monkeytype-inspired aesthetics**, mechanical audio feedback, strict budget discipline, and a dual **Bikram Sambat (BS) & Gregorian (AD)** calendar engine.

---

## ✨ Features

- **Strict Daily Budget Cap**: Default Rs. 1,000 NPR daily limit with visual warning states when exceeded.
- **Configurable Monthly Savings Vault**: Live calculation of trailing month savings towards custom targets (e.g., Rs. 45,000 NPR).
- **Dual Nepali (BS) & English (AD) Calendar**: Bidirectional algorithmic converter with past-date expense logging.
- **Monkeytype 12-Month Heatmap**: 52-week activity grid logging real daily transaction velocity.
- **12 Master Color Themes**: Complete curated palette system with high-contrast light and dark modes (Dusk Blue, Oxford Red, Soft Ivory & Neon Green, etc.).
- **Built-in Productivity Suite**:
  - Focus & Deep Work Stopwatch (with CSIT study tags)
  - Daily Focused To-Do with confetti celebration
  - Weekly & Monthly Commitments
  - Anti-Distraction Shield
  - The Genius Vault (Ideas bank)
  - Daily Victory Log & Weekly Discipline Scorecard
  - Zen Markdown Scratchpad
- **Local-First & Private**: 100% of data stays in your browser's `localStorage` with one-click JSON backup export/import.
- **Zero-Dependency Standalone Mode**: Includes `bachau.html`, allowing the entire app to run offline by double-clicking.

---

## 🚀 Quick Start

### Option 1: Double-Click (Zero Setup)
Simply open **`bachau.html`** in any browser, or double-click **`bachau.command`** on macOS.

### Option 2: Run with Node.js
```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Option 3: Production Build
```bash
npm run build
```
Builds the production bundle into `dist/` and updates the standalone `bachau.html`.

---

## 🛠 Tech Stack

- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Audio Engine**: Pure Web Audio API Synthesizer
- **Storage**: Local-First `localStorage` with JSON serialization

---

## 📄 License

MIT License. Built by [Sachin Pathak](https://github.com/sachinnpathakk).
