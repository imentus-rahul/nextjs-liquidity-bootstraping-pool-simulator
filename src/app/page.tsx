'use client'

import { useState, useMemo } from 'react'
import { LBPConfig, KPIData } from '@/types'
import { runSimulation } from '@/lib/lbp-math'
import KPICards from '@/components/KPICards'
import PriceWeightChart from '@/components/PriceWeightChart'
import BalanceChart from '@/components/BalanceChart'
import InputPanel from '@/components/InputPanel'
import ExplanationSection from '@/components/ExplanationSection'

const defaultConfig: LBPConfig = {
  initialPriceAinB: 10,
  initialTVL: 100000,
  durationDays: 3,
  weightSchedule: [
    { time: 0, value: 90 },
    { time: 1, value: 50 },
  ],
  investmentSchedule: [
    { time: 0, value: 5000 },
    { time: 0.5, value: 10000 },
    { time: 1, value: 3000 },
  ],
}

export default function HomePage() {
  const [config, setConfig] = useState<LBPConfig>(defaultConfig)

  const simulation = useMemo(() => {
    return runSimulation(config, 200)
  }, [config])

  const kpiData: KPIData = useMemo(() => {
    const prices = simulation.steps.map((s) => s.spotPrice).filter((p) => p > 0 && isFinite(p))
    return {
      startPrice: simulation.startPrice,
      endPrice: simulation.endPrice,
      totalInvested: simulation.totalInvested,
      priceChangePercent: simulation.priceChangePercent,
      lowestPrice: Math.min(...prices),
      highestPrice: Math.max(...prices),
    }
  }, [simulation])

  const handleReset = () => {
    setConfig(defaultConfig)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">LBP Simulator</h1>
          <p className="text-gray-600 mt-2">
            Visualize how a Liquidity Bootstrapping Pool behaves over time based on weight schedules and community investment
          </p>
        </div>

        <div className="mb-6">
          <KPICards data={kpiData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <PriceWeightChart data={simulation.steps} />
            <BalanceChart data={simulation.steps} />
            <ExplanationSection />
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <InputPanel config={config} onChange={setConfig} onReset={handleReset} />
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Scenarios to Try</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() =>
                setConfig({
                  ...defaultConfig,
                  investmentSchedule: [
                    { time: 0, value: 0 },
                    { time: 1, value: 0 },
                  ],
                })
              }
              className="p-4 rounded-lg border-2 border-red-200 bg-red-50 hover:border-red-400 transition-colors text-left"
            >
              <h3 className="font-medium text-red-800">No Demand</h3>
              <p className="text-sm text-red-600 mt-1">
                See how price drops to near-zero without any community investment
              </p>
            </button>

            <button
              onClick={() =>
                setConfig({
                  ...defaultConfig,
                  investmentSchedule: [
                    { time: 0, value: 20000 },
                    { time: 0.5, value: 30000 },
                    { time: 1, value: 15000 },
                  ],
                })
              }
              className="p-4 rounded-lg border-2 border-green-200 bg-green-50 hover:border-green-400 transition-colors text-left"
            >
              <h3 className="font-medium text-green-800">Strong Demand</h3>
              <p className="text-sm text-green-600 mt-1">
                Watch how strong investment can counteract weight-based price decline
              </p>
            </button>

            <button
              onClick={() =>
                setConfig({
                  ...defaultConfig,
                  weightSchedule: [
                    { time: 0, value: 95 },
                    { time: 1, value: 20 },
                  ],
                  investmentSchedule: [
                    { time: 0, value: 2000 },
                    { time: 1, value: 2000 },
                  ],
                })
              }
              className="p-4 rounded-lg border-2 border-blue-200 bg-blue-50 hover:border-blue-400 transition-colors text-left"
            >
              <h3 className="font-medium text-blue-800">Aggressive Weight Shift</h3>
              <p className="text-sm text-blue-600 mt-1">
                95% to 20% weight shift with moderate demand
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
