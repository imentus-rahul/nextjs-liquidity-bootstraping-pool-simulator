export interface Keyframe {
  time: number
  value: number
}

export interface LBPConfig {
  initialPriceAinB: number
  initialTVL: number
  durationDays: number
  weightSchedule: Keyframe[]
  investmentSchedule: Keyframe[]
}

export interface SimulationStep {
  time: number
  day: number
  balanceA: number
  balanceB: number
  weightA: number
  weightB: number
  spotPrice: number
  investedThisStep: number
  totalInvested: number
}

export interface SimulationResult {
  steps: SimulationStep[]
  startPrice: number
  endPrice: number
  totalInvested: number
  priceChange: number
  priceChangePercent: number
}

export interface KPIData {
  startPrice: number
  endPrice: number
  totalInvested: number
  priceChangePercent: number
  lowestPrice: number
  highestPrice: number
}
