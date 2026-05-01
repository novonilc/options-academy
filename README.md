# Options Trading Academy

A full-stack interactive options trading education app — 8 modules covering everything from Greeks and IV rank to butterflies, ratio spreads, and portfolio-level risk management. Built with Next.js 14 and deployable to Vercel in minutes.

![Options Trading Academy](https://img.shields.io/badge/Next.js-14-black?logo=next.js) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript) ![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

---

## What's inside

### Curriculum — 8 modules, 30 lessons

| Module | Title | Key concepts |
|--------|-------|-------------|
| 0 | Foundation | Delta, gamma, theta, vega · IV rank & percentile · P&L diagram fluency |
| 1 | Vertical spreads | Bull put spread · Bear call spread · Width & credit selection · Live trade walkthrough |
| 2 | Iron condors | Anatomy · 16-delta strike selection · Adjustment tactics · Live condor trade |
| 3 | Straddles & strangles | Short strangle mechanics · Long straddle · IV crush · Management rules |
| 4 | Calendars & diagonals | Calendar spread · Poor man's covered call · Vega term structure · Low-IVR entry |
| 5 | Ratio & back spreads | 1×2 ratio spread · Back spread · Payoff diagram fluency · When to use each |
| 6 | Butterflies | Long call butterfly · Broken wing butterfly · Iron butterfly · Butterfly vs condor |
| 7 | Portfolio & risk management | Portfolio Greeks · Hedging with puts & collars · Trade journal · Applying to equity holdings |

### Features

- **Interactive P&L diagrams** — hover over any chart to see exact P&L at each stock price
- **Quiz engine** — every lesson has a quiz with immediate feedback and explanations
- **Progress tracking** — persisted in localStorage, survives page refreshes
- **Quick reference cheat sheet** — entry rules at a glance on the home screen
- **Responsive design** — works on desktop and mobile
- **Dark mode** — respects system preference via CSS variables
- **Zero external dependencies** — no charting libraries, no UI frameworks beyond React

---

## Getting started

### Prerequisites

- Node.js 18.17+ 
- npm or yarn

### Local development

```bash
# Clone the repository
git clone https://github.com/your-username/options-trading-academy.git
cd options-trading-academy

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy from the project root
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (select your account)
# - Link to existing project? N
# - Project name: options-trading-academy
# - In which directory is your code? ./
# - Want to modify settings? N

# Production deploy
vercel --prod
```

### Option 2 — GitHub + Vercel dashboard

1. Push this repository to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel auto-detects Next.js — click **Deploy**
5. Done. Every `git push` to `main` triggers an automatic redeploy.

### Option 3 — One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/options-trading-academy)

---

## Project structure

```
options-trading-academy/
├── app/
│   ├── globals.css          # Global styles, CSS variables, dark mode
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main app — home screen + module screen
│   └── page.module.css      # Scoped styles for the main page
├── components/
│   ├── PnLChart.tsx         # Canvas-based P&L diagram with hover
│   ├── QuizEngine.tsx       # Quiz component with scoring and explanations
│   └── ModuleContent.tsx    # Module renderer — lessons, theory cards, quiz
├── lib/
│   ├── colors.ts            # Design token color system
│   ├── curriculum.ts        # All 8 modules, 30 lessons, 60+ quiz questions
│   └── pnl.ts               # P&L math for 10 strategy types
├── public/                  # Static assets
├── next.config.mjs
├── tsconfig.json
└── package.json
```

---

## Architecture decisions

### Canvas-based charts
P&L diagrams are drawn on HTML5 `<canvas>` — no Chart.js, no D3, no external dependencies. This keeps the bundle small and gives pixel-level control over the rendering. The `PnLChart` component recalculates and redraws on every prop change using `useEffect`.

### Pure math P&L engine
The `lib/pnl.ts` module contains analytical formulas for all 10 strategy types. No Black-Scholes approximation is used for the diagrams — these are expiration P&L curves (intrinsic value only), which is the correct way to teach options structure. Greeks-based live pricing would require a backend.

### Curriculum as data
All 8 modules, 30 lessons, and 60+ quiz questions live in `lib/curriculum.ts` as a typed TypeScript data structure. This makes it easy to add modules, edit questions, or swap out theory cards without touching component code.

### localStorage progress
Progress is persisted in `localStorage` — no authentication, no database required. This keeps the app fully static and deployable to Vercel's edge network without a backend.

---

## Customisation

### Adding a new lesson

In `lib/curriculum.ts`, find the module you want to extend and add a new object to its `lessons` array:

```typescript
{
  title: 'My new lesson',
  pnlType: 'bps',          // optional — renders a P&L chart
  pnlParams: { stock: 540, shortStrike: 525, longStrike: 510, premium: 3.2 },
  lineColor: '#1D9E75',
  theory: [
    {
      label: 'Concept name',
      tag: COLORS.teal,
      def: 'One-line definition.',
      practical: 'How it applies to real trades.',
      formula: 'Formula or rule of thumb',
    }
  ],
  quiz: [
    {
      q: 'Question text?',
      opts: ['Option A', 'Option B', 'Option C', 'Option D'],
      ans: 1,    // 0-indexed correct answer
      explain: 'Explanation shown after the user answers.',
    }
  ]
}
```

### Adding a new strategy type

In `lib/pnl.ts`, add a new case to the `calcPnL` switch statement:

```typescript
case 'myStrategy': {
  const { strike, premium } = p
  // Your P&L calculation here
  return S > strike ? (S - strike) * 100 - premium * 100 : -premium * 100
}
```

Then add `'myStrategy'` to the `StrategyType` union type.

### Changing the color scheme

All colors are CSS variables in `app/globals.css`. The component-level color system is in `lib/colors.ts`. Both support automatic dark mode via `prefers-color-scheme`.

---

## Strategy types supported

| Code | Strategy | Description |
|------|----------|-------------|
| `cc` | Covered call | Long stock + short call |
| `csp` | Cash-secured put | Short put, cash collateral |
| `bps` | Bull put spread | Short higher put + long lower put |
| `bcs` | Bear call spread | Short lower call + long higher call |
| `ic` | Iron condor | BPS + BCS on same expiry |
| `strangle` | Short strangle | Short OTM put + short OTM call |
| `straddle` | Long straddle | Long ATM call + long ATM put |
| `butterfly` | Long butterfly | Long lower + short 2× middle + long upper |
| `bwb` | Broken wing butterfly | Asymmetric butterfly, often for credit |
| `calendar` | Calendar spread | Short near-term + long far-term same strike |

---

## Tech stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | Next.js 14 (App Router) | Static generation, fast deploys, React 18 |
| Language | TypeScript 5 | Type-safe curriculum data, component props |
| Styling | CSS Modules + CSS Variables | Scoped, no runtime overhead, dark mode |
| Charts | HTML5 Canvas (vanilla) | Zero dependencies, full control |
| State | React useState + localStorage | No backend needed for progress tracking |
| Deploy | Vercel | Zero-config Next.js hosting |

---

## Roadmap

- [ ] Live options data integration (Tradier / Polygon API)
- [ ] SPY/QQQ real-time IV rank display
- [ ] Trade journal with CSV export
- [ ] Paper trading simulator (track hypothetical trades)
- [ ] Mobile app (React Native)
- [ ] User accounts + cloud progress sync

---

## Disclaimer

This application is for **educational purposes only**. Nothing in this app constitutes financial or investment advice. Options trading involves significant risk of loss. Always do your own research and consider consulting a qualified financial advisor before trading options.

Past performance of strategies illustrated is not indicative of future results. The P&L diagrams show expiration payoffs only and do not account for commissions, early assignment risk, or real-world bid-ask spreads.

---

## License

MIT — use freely, modify as you wish.

---

*Built for systematic options traders who want to go beyond covered calls and CSPs.*
