<div align="center">

# bachau (बचाउ)
### The Zen Personal Finance & Daily Focus OS for Builders

Most expense trackers suck. 

They demand your bank credentials, spam you with upsells, and make logging a Rs. 180 plate of momo feel like filing corporate taxes. 

So I built **bachau** (बचाउ). 

It is what happens when you cross **Monkeytype's tactile minimalism** with **Notion's local-first privacy** and an ironclad **Rs. 1,000 daily budget discipline**.

[Explore the Code](#-quick-start) • [12 Master Themes](#-12-curated-themes) • [Zero-Install Standalone](#-zero-install-standalone-mode)

</div>

---

## Why I Built This

I am a B.Sc. CSIT student and frontend designer in Nepal. 

Every personal finance app I tried suffered from the same disease: bloat. Endless forms, clunky menus, zero offline support, and zero understanding of the Nepali calendar (Bikram Sambat). 

I did not want a banking dashboard. 

I wanted a screen I could leave pinned on my second monitor all day. Something tactile. Fast. Clean. An app that clicks when I type, keeps my daily burn strictly under **Rs. 1,000 NPR**, and tracks my focus hours without selling my data.

No servers. No tracking. Just raw discipline packaged in great design.

---

## The Philosophy: 4 Core Pillars

### 1. The Rs. 1,000 Daily Cap (Zero Excuses)
Your daily budget is locked at Rs. 1,000 NPR. 
- Spend under Rs. 750? The gauge glows calm and green.
- Creep past Rs. 1,000? The UI shifts into a high-visibility alert warning.
- Need a custom monthly goal? Dial in your exact target (default Rs. 45,000 NPR) and watch your live savings velocity update in real time.

### 2. Dual Nepali (BS) & English (AD) Engine
Built from scratch with an algorithmic Bikram Sambat converter (2079–2086 BS). Type in English or pick the Nepali date, toggle between calendars instantly, and backfill expenses for any past day in one click.

### 3. Monkeytype 12-Month Activity Heatmap
52 weeks of clean, live tracking. Every single square represents your real financial discipline over the past year. Hover to audit past spend, or click any square on the grid to backfill yesterday's missed transactions.

### 4. Tactile Audio & Local-First Freedom
Every keystroke has physical weight. Synthesized using the native Web Audio API (zero audio file bloat). Your data lives 100% inside your browser's `localStorage`—complete with one-click JSON backup export and import.

---

## 🎨 12 Curated Themes (Zero AI Slop)

Toggle through 12 hand-crafted colorways inspired by mechanical keyboards and editorial print:

| # | Theme | Palette Vibe |
|---|---|---|
| **01** | **Dusk Blue & Sunset Orange** *(Default)* | Midnight navy depth with fiery terracotta accents |
| **02** | **Oxford Red & Electric Cyan** | Dark blood wine with hyper-vivid cyan highlights |
| **03** | **Chalk, Ink & Acid Green** | Editorial light paper with high-voltage acid accents |
| **04** | **Midnight & Golden Yellow** | Deep stealth black with classic industrial yellow |
| **05** | **Soft Ivory & Neon Green** | High-contrast warm ivory with razor-sharp typography |
| **06** | **Deep Teal & Coral Orange** | Submerged dark teal paired with warm coral |
| **07** | **Burgundy & Amber Yellow** | Luxury wine leather with warm amber glow |
| **08** | **Sapphire & Lipstick Pink** | Deep ocean navy with punchy neon magenta |
| **09** | **Indigo, Moss & Ultra Pink** | Midnight indigo balanced with natural moss green |
| **10** | **Bottle Green & Vermilion** | Vintage apothecary bottle green with bold vermilion |
| **11** | **Terracotta & Cobalt** | Warm clay earth tones struck by electric cobalt blue |
| **12** | **Indigo, Celadon & Gold** | Ancient ceramic glaze meets celestial gold |

---

## ⚡ Zero-Install Standalone Mode

Don't want to run Node or Terminal? You don't have to.

Double-click **`bachau.html`** in your project folder. 

The entire React application, Tailwind stylesheets, Web Audio sound synthesizer, and Bikram Sambat date engine are compiled into a **single 290KB HTML file**. It runs offline on any Mac, Windows, or Linux machine straight out of the box.

---

## 🚀 Developer Quick Start

If you want to hack on the codebase or run the local Vite server:

```bash
# 1. Clone the repository
git clone https://github.com/sachinnpathakk/bachau.git
cd bachau

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Available Scripts
- `npm run dev` — Starts local development server with instant Hot Module Replacement.
- `npm run build` — Type-checks TypeScript, compiles the Vite production bundle, and regenerates `bachau.html`.
- `./bachau.command` — Double-clickable macOS launcher script.

---

## ⌨️ Tactical Hotkeys

- Press <kbd>/</kbd> anywhere on the screen to instantly focus the Quick Expense bar.
- Hit <kbd>Enter</kbd> to log your expense and play the mechanical confirmation click.
- Switch between **Dashboard**, **Ledger**, **Focus**, and **Vault** tabs in the top navigation.

---

## 📦 What's Inside

- **Expense Ledger**: Filterable, searchable transaction registry with category breakdown pills.
- **Daily Focused To-Do**: 3-tier prioritized task checklist with reward confetti on completion.
- **Deep Work Stopwatch**: Built-in timer tailored for CSIT coursework and focused coding sessions.
- **The Genius Vault**: Clean idea repository for capturing weekly breakthroughs before they slip away.
- **Anti-Distraction Shield**: Habit-replacement trigger list to kill unconscious dopamine scrolling.
- **Daily Victory Log**: Reflection journal to lock in your mindset daily wins.

---

## 🛠 Tech Stack

- **Core**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS (JIT mode with custom dynamic CSS variables)
- **Icons**: Lucide React
- **Audio Engine**: Pure Web Audio API (zero external `.mp3` dependencies)
- **Storage**: Local-First `localStorage` with automated migration safety

---

## 📄 License & Author

MIT License. Designed and engineered by **[Sachin Pathak](https://github.com/sachinnpathakk)**.

---

<div align="center">

**P.S.** Financial discipline isn't about complex pivot tables or syncing six bank accounts. It is about knowing where your rupees went before the sun sets today. Keep your burn under a thousand, do the work, and protect your focus.

</div>
