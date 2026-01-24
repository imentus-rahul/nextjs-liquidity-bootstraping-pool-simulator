'use client'

import { useState, useMemo } from 'react'
import { runSimulation } from '@/lib/lbp-math'
import PriceWeightChart from '@/components/PriceWeightChart'
import { Check, X, TrendingDown, TrendingUp, AlertTriangle, Shield } from 'lucide-react'

export default function ComparisonPage() {
  const [showNoDemand, setShowNoDemand] = useState(false)

  const lbpWithDemand = useMemo(
    () =>
      runSimulation(
        {
          initialPriceAinB: 10,
          initialTVL: 100000,
          durationDays: 3,
          weightSchedule: [
            { time: 0, value: 90 },
            { time: 1, value: 50 },
          ],
          investmentSchedule: [
            { time: 0, value: 8000 },
            { time: 0.5, value: 12000 },
            { time: 1, value: 5000 },
          ],
        },
        200
      ),
    []
  )

  const lbpNoDemand = useMemo(
    () =>
      runSimulation(
        {
          initialPriceAinB: 10,
          initialTVL: 100000,
          durationDays: 3,
          weightSchedule: [
            { time: 0, value: 90 },
            { time: 1, value: 50 },
          ],
          investmentSchedule: [
            { time: 0, value: 0 },
            { time: 1, value: 0 },
          ],
        },
        200
      ),
    []
  )

  const comparisonData = [
    {
      feature: 'Initial Price Setting',
      lbp: 'Set high initial price, naturally decreases',
      amm: 'Fixed based on initial liquidity ratio',
      lbpGood: true,
    },
    {
      feature: 'Bot/Sniper Protection',
      lbp: 'Weight shift creates natural downward pressure',
      amm: 'Vulnerable to front-running and sniping',
      lbpGood: true,
    },
    {
      feature: 'Price Discovery',
      lbp: 'Market determines fair price organically',
      amm: 'Price set at listing, speculation-driven',
      lbpGood: true,
    },
    {
      feature: 'Capital Efficiency',
      lbp: 'Can start with low Token B, high Token A weight',
      amm: 'Requires 50/50 split typically',
      lbpGood: true,
    },
    {
      feature: 'Complexity',
      lbp: 'More complex to set up and understand',
      amm: 'Simple and well-understood',
      lbpGood: false,
    },
    {
      feature: 'Duration',
      lbp: 'Requires planned duration (hours to days)',
      amm: 'Instant listing',
      lbpGood: false,
    },
    {
      feature: 'Rug Pull Risk',
      lbp: 'Similar risk, but community has time to assess',
      amm: 'Can dump immediately after listing',
      lbpGood: true,
    },
    {
      feature: 'Early Buyer Advantage',
      lbp: 'Minimized - early buyers face declining price',
      amm: 'Significant - first buyers get best price',
      lbpGood: true,
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">LBP vs Traditional AMM</h1>
          <p className="text-gray-600 mt-2">
            Understanding when to use a Liquidity Bootstrapping Pool versus a standard AMM pool
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-purple-100 rounded-lg">
                <TrendingDown className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Liquidity Bootstrapping Pool</h2>
                <p className="text-sm text-gray-500">Dynamic weights, fair price discovery</p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Weights shift over time (e.g., 90/10 → 50/50)</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Natural downward price pressure discourages bots</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Fairer distribution to real community members</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Less initial capital required</span>
              </li>
            </ul>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Traditional AMM</h2>
                <p className="text-sm text-gray-500">Fixed weights, instant listing</p>
              </div>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Simple to understand and set up</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Instant liquidity available</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Vulnerable to sniping and front-running</span>
              </li>
              <li className="flex items-start gap-2">
                <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-700">Early buyers have significant advantage</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Feature Comparison</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Feature</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-purple-700">LBP</th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-blue-700">Traditional AMM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparisonData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">{row.feature}</td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        {row.lbpGood ? (
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                        {row.lbp}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-700">
                      <div className="flex items-start gap-2">
                        {!row.lbpGood ? (
                          <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                        )}
                        {row.amm}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-red-50 rounded-xl p-6 border border-red-200 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="w-8 h-8 text-red-500" />
            <div>
              <h2 className="text-xl font-bold text-red-800">What Happens With Weak Community?</h2>
              <p className="text-sm text-red-600">Visualizing the worst-case scenario</p>
            </div>
          </div>

          <div className="mb-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showNoDemand}
                onChange={(e) => setShowNoDemand(e.target.checked)}
                className="rounded border-gray-300 text-red-600 focus:ring-red-500"
              />
              <span className="text-sm text-red-800">Show &quot;No Demand&quot; scenario (price drops to near zero)</span>
            </label>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">With Community Demand</h3>
              <PriceWeightChart data={lbpWithDemand.steps} showWeight={false} />
              <p className="text-xs text-gray-600 mt-2">
                End price: {lbpWithDemand.endPrice.toFixed(4)} ({lbpWithDemand.priceChangePercent.toFixed(1)}% change)
              </p>
            </div>

            {showNoDemand && (
              <div>
                <h3 className="font-medium text-red-800 mb-2">Without Any Demand</h3>
                <PriceWeightChart data={lbpNoDemand.steps} showWeight={false} />
                <p className="text-xs text-red-600 mt-2">
                  End price: {lbpNoDemand.endPrice.toFixed(4)} ({lbpNoDemand.priceChangePercent.toFixed(1)}% change)
                </p>
              </div>
            )}
          </div>

          {showNoDemand && (
            <div className="mt-4 p-4 bg-red-100 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Key Insight:</strong> Without community investment, the price dropped by{' '}
                <strong>{Math.abs(lbpNoDemand.priceChangePercent).toFixed(1)}%</strong>. This is the &quot;punishment&quot;
                for launching a token with no real demand. LBPs are designed to expose this reality, making them fairer
                than traditional AMMs where manipulators can create artificial demand.
              </p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">When to Use LBP vs AMM</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-green-800 mb-2">Use LBP When:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  Launching a new token and want fair price discovery
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  You want to minimize bot/sniper advantages
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  You have limited initial capital for liquidity
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                  You want the community to determine the fair price
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-blue-800 mb-2">Use Traditional AMM When:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  Token already has established price from other markets
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  You need instant liquidity without a waiting period
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  Simple setup is more important than fairness
                </li>
                <li className="flex items-start gap-2 text-sm text-gray-700">
                  <Check className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                  You have sufficient capital for 50/50 pool
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
