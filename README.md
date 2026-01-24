# LBP Simulator - Liquidity Bootstrapping Pool Visualizer

An interactive educational tool for understanding how Liquidity Bootstrapping Pools (LBPs) work. Built with Next.js and TypeScript, deployable to Vercel.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploy to Vercel

### Option 1: One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/lbp-simulator)

### Option 2: Manual Deploy

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Click "Deploy"

No environment variables or special configuration required.

## Explain It to a Client in 20 Seconds

> "An LBP is like a Dutch auction for tokens. We start with a high price that naturally decreases over time due to shifting weights. If nobody buys, the price keeps falling. If people buy, their purchases push the price up, counteracting the decline. This creates **fair price discovery** — the market decides the true value instead of bots sniping at launch. It protects both the project (raises at fair value) and buyers (no FOMO-driven overpaying)."

## Features

### Simulator (Main Page)
- Configure initial price, TVL, and duration
- Edit weight schedule with keyframes (e.g., 90% → 50%)
- Edit community investment schedule
- Real-time charts showing price and weight changes
- KPI cards with start/end price, total invested, price change

### LBP vs AMM Comparison
- Side-by-side comparison of features
- Visual demonstration of "no demand" scenario
- See how price can drop to near-zero without buyers

### Launch Guide
- Step-by-step guide to launching with Balancer
- Platform recommendations (Copper, Fjord, Balancer direct)
- Parameter recommendations and best practices

### Solidity Guide
- Architecture overview for building custom LBP
- Core math implementation in Solidity
- Security considerations and audit requirements
- Reference implementations

## Math Model

### Spot Price (Balancer-style weighted pool)

```
Price(A in B) = (balanceB / weightB) / (balanceA / weightA)
```

### Swap Exact-In (Weighted AMM)

```
amountOut = balanceOut × (1 - (balanceIn / (balanceIn + amountIn))^(weightIn / weightOut))
```

### Weight Interpolation

Weights are linearly interpolated between keyframes:

```
currentWeight = startWeight + (endWeight - startWeight) × (elapsed / duration)
```

## What the Model Ignores

This simulator is educational and ignores several real-world factors:

- **Swap Fees**: Real pools charge 0.1-3% fees per swap
- **Arbitrage**: Arbitrageurs maintain price parity across markets
- **MEV/Sandwich Attacks**: Front-running and back-running transactions
- **Gas Costs**: Transaction costs on Ethereum/L2s
- **Slippage**: Large trades move the price significantly
- **Multiple Participants**: Model assumes aggregate community behavior
- **Exit Liquidity**: What happens to price after LBP ends
- **Token Distribution**: Who holds the tokens matters
- **Market Conditions**: External factors like market sentiment

## Project Structure

```
src/
├── app/
│   ├── layout.tsx         # Root layout with navigation
│   ├── page.tsx           # Main simulator page
│   ├── comparison/        # LBP vs AMM comparison
│   ├── balancer-guide/    # Launch guide
│   └── solidity/          # Build your own guide
├── components/
│   ├── Navigation.tsx     # Top navigation bar
│   ├── KPICards.tsx       # Metric display cards
│   ├── PriceWeightChart.tsx # Main price/weight chart
│   ├── BalanceChart.tsx   # Pool balances chart
│   ├── InputPanel.tsx     # Configuration inputs
│   ├── KeyframeEditor.tsx # Editable keyframe schedules
│   └── ExplanationSection.tsx # Educational content
├── lib/
│   └── lbp-math.ts        # Core math functions
└── types/
    └── index.ts           # TypeScript types
```

## Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Recharts** - Charts and visualizations
- **Lucide React** - Icons

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

## License

MIT
