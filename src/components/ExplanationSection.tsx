'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, Info, TrendingDown, TrendingUp, Scale } from 'lucide-react'

interface ExplanationItem {
  id: string
  title: string
  icon: React.ReactNode
  content: React.ReactNode
}

export default function ExplanationSection() {
  const [expanded, setExpanded] = useState<string | null>('what-is-lbp')

  const items: ExplanationItem[] = [
    {
      id: 'what-is-lbp',
      title: 'What is an LBP?',
      icon: <Info className="w-5 h-5" />,
      content: (
        <div className="space-y-3">
          <p>
            A <strong>Liquidity Bootstrapping Pool (LBP)</strong> is a special type of Automated Market Maker (AMM) 
            designed for fair token launches. Unlike traditional AMMs with fixed weights (like 50/50), 
            LBPs use <strong>dynamic weights</strong> that change over time.
          </p>
          <p>
            Typically, an LBP starts with a high weight for the project token (e.g., 90% Token A, 10% Token B) 
            and gradually shifts to a lower weight (e.g., 50/50 or even 10/90).
          </p>
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Key benefit:</strong> This mechanism creates natural downward price pressure, 
              discouraging bots and early speculation while enabling true price discovery.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'why-weights-shift',
      title: 'Why Do Weights Shift?',
      icon: <Scale className="w-5 h-5" />,
      content: (
        <div className="space-y-3">
          <p>
            The weight shift is the core mechanism that makes LBPs fair. Here&apos;s the math behind it:
          </p>
          <div className="bg-gray-100 p-3 rounded-lg font-mono text-sm">
            Price(A in B) = (balanceB / weightB) / (balanceA / weightA)
          </div>
          <p>
            When <strong>weightA decreases</strong> (say from 90% to 50%), even if balances stay the same, 
            the price naturally drops because weightA appears in the denominator.
          </p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>High Token A weight = High initial price</li>
            <li>Decreasing weight = Downward price pressure</li>
            <li>This counteracts FOMO-driven buying</li>
            <li>Late buyers aren&apos;t disadvantaged by early speculation</li>
          </ul>
        </div>
      ),
    },
    {
      id: 'no-demand',
      title: 'What Happens Without Demand?',
      icon: <TrendingDown className="w-5 h-5" />,
      content: (
        <div className="space-y-3">
          <p>
            If <strong>no one buys</strong> during the LBP, the price will continuously drop 
            as weights shift. This is by design!
          </p>
          <div className="bg-red-50 p-3 rounded-lg">
            <p className="text-sm text-red-800">
              <strong>Warning:</strong> With zero community investment, the price can theoretically 
              approach zero. This visualizes the worst-case scenario for a token launch with no interest.
            </p>
          </div>
          <p>
            Try setting the investment schedule to 0 in the simulator to see this effect. 
            The price chart will show a steep decline following the weight curve.
          </p>
          <p className="text-sm text-gray-600">
            This is why LBPs are &quot;fair&quot; — they punish projects that have no real demand 
            and reward projects with genuine community interest.
          </p>
        </div>
      ),
    },
    {
      id: 'strong-demand',
      title: 'What If Demand Is Strong?',
      icon: <TrendingUp className="w-5 h-5" />,
      content: (
        <div className="space-y-3">
          <p>
            When the community <strong>actively invests Token B</strong> to buy Token A, 
            the swaps counteract the weight-based price decline.
          </p>
          <div className="bg-gray-100 p-3 rounded-lg font-mono text-sm">
            amountOut = balanceOut × (1 - (balanceIn/(balanceIn+amountIn))^(wIn/wOut))
          </div>
          <p>Each swap:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li><strong>Increases</strong> Token B balance in the pool</li>
            <li><strong>Decreases</strong> Token A balance in the pool</li>
            <li>Both effects push the price <strong>up</strong></li>
          </ul>
          <div className="bg-green-50 p-3 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Result:</strong> With strong demand, the price can stay stable or even increase 
              despite the weight shift. This represents organic price discovery where the market 
              determines the true value.
            </p>
          </div>
        </div>
      ),
    },
  ]

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 bg-gradient-to-r from-primary-50 to-blue-50 border-b border-gray-100">
        <h2 className="font-bold text-lg text-gray-900">Understanding LBPs</h2>
        <p className="text-sm text-gray-600">Click each section to learn more</p>
      </div>

      <div className="divide-y divide-gray-100">
        {items.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => setExpanded(expanded === item.id ? null : item.id)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                  {item.icon}
                </div>
                <span className="font-medium text-gray-900">{item.title}</span>
              </div>
              {expanded === item.id ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </button>
            {expanded === item.id && (
              <div className="px-4 pb-4 text-gray-700 text-sm leading-relaxed">
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
