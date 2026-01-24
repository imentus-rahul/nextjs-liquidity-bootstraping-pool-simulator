You are a senior frontend engineer + educator. Build a complete Next.js project (App Router) that visually explains how a Liquidity Bootstrapping Pool (LBP) works. No separate backend; everything must run client-side and be deployable to Vercel.

Hard requirements:
- Next.js + TypeScript
- No backend (no Express, no API routes required)
- Allow user to set:
  1) initial Token A price in Token B terms
  2) initial TVL (in Token B terms) to derive starting pool balances
  3) duration of the LBP (days)
  4) community investment schedule over time (Token B invested per day) using editable keyframes
  5) weight schedule over time using editable keyframes:
     - Token A % at different times
     - Token B % implicitly = 100 - Token A %
- Show a graph:
  - Spot price of Token A in Token B over time
  - Weight of Token A over time
- Provide a “visual explanation” section in the UI:
  - what LBP is
  - why weights shift
  - what happens without community demand
  - what changes when demand is strong

Math model:
- Use a Balancer-style weighted pool spot price (ignore fees by default):
  Price(A in B) = (balanceB/weightB) / (balanceA/weightA)
- Model “community investing Token B to buy Token A” as a weighted swap exact-in:
  amountOut = balanceOut * (1 - (balanceIn/(balanceIn+amountIn))^(wIn/wOut))
- Apply trades in discrete steps over the duration (e.g. 100–300 steps).
- Weight schedule is interpolated linearly between keyframes.
- Investment schedule is interpolated linearly between keyframes.

UX requirements:
- Use a clean single-page dashboard layout:
  - left: chart + explanation + KPI cards (start price, end price, total invested, % change)
  - right: inputs + schedule editors
- Must include tooltips in chart.
- Must include a README with:
  - how to run locally
  - how to deploy to Vercel
  - how to explain it to a client in 20 seconds
  - what the model ignores (arbitrage, routing, MEV, etc.)

Output:
- Provide the full file tree
- Provide all code files
- Provide README
- Ensure it runs with `npm install && npm run dev` and deploys cleanly to Vercel.

- on different pages explain how we need to develop this in solidity
- how to use exiting solutions like balancer LBPs for my upcoming token launch
- clear pros and cons of using liquidity bootstrapping pools vs normal liquidity pools
  - if community is not strong, I want to visualize how the price can literally drop to 0