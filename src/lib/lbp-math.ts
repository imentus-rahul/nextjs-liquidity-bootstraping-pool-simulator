import { Keyframe, LBPConfig, SimulationResult, SimulationStep } from '@/types'

export function interpolateValue(keyframes: Keyframe[], time: number): number {
  if (keyframes.length === 0) return 0
  if (keyframes.length === 1) return keyframes[0].value

  const sorted = [...keyframes].sort((a, b) => a.time - b.time)

  if (time <= sorted[0].time) return sorted[0].value
  if (time >= sorted[sorted.length - 1].time) return sorted[sorted.length - 1].value

  for (let i = 0; i < sorted.length - 1; i++) {
    if (time >= sorted[i].time && time <= sorted[i + 1].time) {
      const t = (time - sorted[i].time) / (sorted[i + 1].time - sorted[i].time)
      return sorted[i].value + t * (sorted[i + 1].value - sorted[i].value)
    }
  }

  return sorted[sorted.length - 1].value
}

export function calculateSpotPrice(
  balanceA: number,
  balanceB: number,
  weightA: number,
  weightB: number
): number {
  if (balanceA <= 0 || weightA <= 0) return Infinity
  return (balanceB / weightB) / (balanceA / weightA)
}

export function calculateSwapExactIn(
  amountIn: number,
  balanceIn: number,
  balanceOut: number,
  weightIn: number,
  weightOut: number
): number {
  if (amountIn <= 0 || balanceIn <= 0 || balanceOut <= 0) return 0
  if (weightIn <= 0 || weightOut <= 0) return 0

  const ratio = balanceIn / (balanceIn + amountIn)
  const exponent = weightIn / weightOut
  const amountOut = balanceOut * (1 - Math.pow(ratio, exponent))

  return Math.max(0, amountOut)
}

export function deriveInitialBalances(
  initialPriceAinB: number,
  initialTVL: number,
  initialWeightA: number
): { balanceA: number; balanceB: number } {
  const initialWeightB = 1 - initialWeightA

  const balanceB = initialTVL * initialWeightB
  const balanceA = (balanceB / initialWeightB) / (initialPriceAinB / initialWeightA)

  return { balanceA, balanceB }
}

export function runSimulation(config: LBPConfig, numSteps: number = 200): SimulationResult {
  const { initialPriceAinB, initialTVL, durationDays, weightSchedule, investmentSchedule } = config

  const initialWeightA = interpolateValue(weightSchedule, 0) / 100
  const { balanceA: initialBalanceA, balanceB: initialBalanceB } = deriveInitialBalances(
    initialPriceAinB,
    initialTVL,
    initialWeightA
  )

  const steps: SimulationStep[] = []
  let balanceA = initialBalanceA
  let balanceB = initialBalanceB
  let totalInvested = 0

  const timeStep = durationDays / numSteps

  for (let i = 0; i <= numSteps; i++) {
    const time = (i / numSteps) * durationDays
    const day = time

    const weightA = interpolateValue(weightSchedule, time / durationDays) / 100
    const weightB = 1 - weightA

    const dailyInvestment = interpolateValue(investmentSchedule, time / durationDays)
    const investedThisStep = i === 0 ? 0 : dailyInvestment * timeStep

    if (investedThisStep > 0 && balanceA > 0) {
      const tokenABought = calculateSwapExactIn(
        investedThisStep,
        balanceB,
        balanceA,
        weightB,
        weightA
      )

      balanceB += investedThisStep
      balanceA -= tokenABought
      totalInvested += investedThisStep
    }

    const spotPrice = calculateSpotPrice(balanceA, balanceB, weightA, weightB)

    steps.push({
      time,
      day,
      balanceA,
      balanceB,
      weightA,
      weightB,
      spotPrice: isFinite(spotPrice) ? spotPrice : 0,
      investedThisStep,
      totalInvested,
    })
  }

  const startPrice = steps[0]?.spotPrice || 0
  const endPrice = steps[steps.length - 1]?.spotPrice || 0
  const priceChange = endPrice - startPrice
  const priceChangePercent = startPrice > 0 ? ((endPrice - startPrice) / startPrice) * 100 : 0

  return {
    steps,
    startPrice,
    endPrice,
    totalInvested,
    priceChange,
    priceChangePercent,
  }
}

export function formatNumber(num: number, decimals: number = 2): string {
  if (!isFinite(num)) return '∞'
  if (Math.abs(num) >= 1e9) return (num / 1e9).toFixed(decimals) + 'B'
  if (Math.abs(num) >= 1e6) return (num / 1e6).toFixed(decimals) + 'M'
  if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(decimals) + 'K'
  return num.toFixed(decimals)
}

export function formatPrice(price: number): string {
  if (!isFinite(price)) return '∞'
  if (price < 0.0001) return price.toExponential(2)
  if (price < 1) return price.toFixed(6)
  if (price < 100) return price.toFixed(4)
  return price.toFixed(2)
}
