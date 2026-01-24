'use client'

import { SimulationStep } from '@/types'
import { formatPrice } from '@/lib/lbp-math'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'

interface PriceWeightChartProps {
  data: SimulationStep[]
  showWeight?: boolean
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    name: string
    value: number
    color: string
    dataKey: string
  }>
  label?: number
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || !payload.length) return null

  return (
    <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
      <p className="font-medium text-gray-900 mb-2">Day {label?.toFixed(2)}</p>
      {payload.map((entry, index) => (
        <div key={index} className="flex items-center gap-2 text-sm">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-gray-600">{entry.name}:</span>
          <span className="font-medium" style={{ color: entry.color }}>
            {entry.dataKey === 'spotPrice'
              ? formatPrice(entry.value)
              : `${(entry.value * 100).toFixed(1)}%`}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function PriceWeightChart({ data, showWeight = true }: PriceWeightChartProps) {
  const chartData = data.map((step) => ({
    day: parseFloat(step.day.toFixed(2)),
    spotPrice: step.spotPrice,
    weightA: step.weightA,
    weightB: step.weightB,
  }))

  const minPrice = Math.min(...data.map((d) => d.spotPrice).filter((p) => p > 0 && isFinite(p)))
  const maxPrice = Math.max(...data.map((d) => d.spotPrice).filter((p) => isFinite(p)))
  const priceRange = maxPrice - minPrice
  const yMin = Math.max(0, minPrice - priceRange * 0.1)
  const yMax = maxPrice + priceRange * 0.1

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <h3 className="font-semibold text-gray-900 mb-4">Price & Weight Over Time</h3>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="day"
              label={{ value: 'Days', position: 'insideBottom', offset: -5 }}
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis
              yAxisId="price"
              domain={[yMin, yMax]}
              label={{ value: 'Price (Token B)', angle: -90, position: 'insideLeft' }}
              stroke="#2563eb"
              fontSize={12}
              tickFormatter={(value) => formatPrice(value)}
            />
            {showWeight && (
              <YAxis
                yAxisId="weight"
                orientation="right"
                domain={[0, 1]}
                label={{ value: 'Weight', angle: 90, position: 'insideRight' }}
                stroke="#10b981"
                fontSize={12}
                tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
              />
            )}
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <ReferenceLine
              yAxisId="price"
              y={data[0]?.spotPrice || 0}
              stroke="#94a3b8"
              strokeDasharray="5 5"
              label={{ value: 'Start', position: 'right', fill: '#94a3b8', fontSize: 10 }}
            />
            <Line
              yAxisId="price"
              type="monotone"
              dataKey="spotPrice"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
              name="Spot Price"
              activeDot={{ r: 6 }}
            />
            {showWeight && (
              <>
                <Line
                  yAxisId="weight"
                  type="monotone"
                  dataKey="weightA"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={false}
                  name="Weight A"
                  strokeDasharray="5 5"
                />
                <Line
                  yAxisId="weight"
                  type="monotone"
                  dataKey="weightB"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  name="Weight B"
                  strokeDasharray="3 3"
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-4 h-0.5 bg-blue-600" />
          <span>Spot Price (Token A in Token B)</span>
        </div>
        {showWeight && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-green-500 border-dashed" style={{ borderStyle: 'dashed' }} />
              <span>Token A Weight</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-amber-500" style={{ borderStyle: 'dotted' }} />
              <span>Token B Weight</span>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
