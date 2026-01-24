'use client'

import { KPIData } from '@/types'
import { formatPrice, formatNumber } from '@/lib/lbp-math'
import { TrendingUp, TrendingDown, DollarSign, BarChart2, ArrowDown, ArrowUp } from 'lucide-react'

interface KPICardsProps {
  data: KPIData
}

export default function KPICards({ data }: KPICardsProps) {
  const isPositiveChange = data.priceChangePercent >= 0

  const cards = [
    {
      label: 'Start Price',
      value: formatPrice(data.startPrice),
      subLabel: 'Token A in Token B',
      icon: DollarSign,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      label: 'End Price',
      value: formatPrice(data.endPrice),
      subLabel: 'Token A in Token B',
      icon: DollarSign,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      label: 'Price Change',
      value: `${isPositiveChange ? '+' : ''}${data.priceChangePercent.toFixed(2)}%`,
      subLabel: isPositiveChange ? 'Price increased' : 'Price decreased',
      icon: isPositiveChange ? TrendingUp : TrendingDown,
      color: isPositiveChange ? 'text-green-600' : 'text-red-600',
      bgColor: isPositiveChange ? 'bg-green-50' : 'bg-red-50',
    },
    {
      label: 'Total Invested',
      value: formatNumber(data.totalInvested),
      subLabel: 'Token B from community',
      icon: BarChart2,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
    {
      label: 'Lowest Price',
      value: formatPrice(data.lowestPrice),
      subLabel: 'During LBP',
      icon: ArrowDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
    },
    {
      label: 'Highest Price',
      value: formatPrice(data.highestPrice),
      subLabel: 'During LBP',
      icon: ArrowUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className={`p-2 rounded-lg ${card.bgColor}`}>
              <card.icon className={`w-4 h-4 ${card.color}`} />
            </div>
          </div>
          <p className="text-xs text-gray-500 uppercase tracking-wide">{card.label}</p>
          <p className={`text-xl font-bold ${card.color} mt-1`}>{card.value}</p>
          <p className="text-xs text-gray-400 mt-1">{card.subLabel}</p>
        </div>
      ))}
    </div>
  )
}
