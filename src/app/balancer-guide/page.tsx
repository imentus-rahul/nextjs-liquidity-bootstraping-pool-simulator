'use client'

import { ExternalLink, Check, AlertTriangle, Clock, DollarSign, Settings, Rocket, Shield } from 'lucide-react'

export default function BalancerGuidePage() {
  const steps = [
    {
      number: 1,
      title: 'Prepare Your Token',
      description: 'Ensure your token contract is deployed and you have the tokens ready',
      details: [
        'Deploy your ERC-20 token contract',
        'Mint the tokens you want to sell via LBP',
        'Ensure you have sufficient collateral token (e.g., USDC, ETH, DAI)',
        'Audit your token contract for security',
      ],
    },
    {
      number: 2,
      title: 'Choose Your Platform',
      description: 'Select where to launch your LBP',
      details: [
        'Balancer (Ethereum, Polygon, Arbitrum) - Original LBP implementation',
        'Copper Launch - User-friendly LBP launchpad',
        'Fjord Foundry - Specialized LBP platform',
        'Consider chain gas costs and community presence',
      ],
    },
    {
      number: 3,
      title: 'Configure Pool Parameters',
      description: 'Set up the key parameters for your LBP',
      details: [
        'Starting weights (typically 90-96% project token, 4-10% collateral)',
        'Ending weights (typically 50/50 or weighted toward collateral)',
        'Duration (usually 24-72 hours)',
        'Swap fees (typically 1-3%)',
      ],
    },
    {
      number: 4,
      title: 'Fund the Pool',
      description: 'Deposit your tokens into the LBP',
      details: [
        'Transfer project tokens to the pool',
        'Add initial collateral tokens',
        'The ratio determines starting price based on weights',
        'Double-check all amounts before confirming',
      ],
    },
    {
      number: 5,
      title: 'Launch and Monitor',
      description: 'Start the LBP and track progress',
      details: [
        'Announce the launch to your community',
        'Monitor participation and price action',
        'Be prepared to answer community questions',
        'Do NOT buy your own tokens (this defeats the purpose)',
      ],
    },
    {
      number: 6,
      title: 'Post-LBP Actions',
      description: 'What to do after the LBP ends',
      details: [
        'Withdraw remaining tokens and raised capital',
        'Set up permanent liquidity pool (Uniswap, Sushiswap, etc.)',
        'Lock liquidity for community confidence',
        'Communicate results to your community',
      ],
    },
  ]

  const platforms = [
    {
      name: 'Copper Launch',
      url: 'https://copperlaunch.com',
      description: 'User-friendly interface for launching LBPs on Balancer',
      pros: ['No-code interface', 'Built-in analytics', 'Multi-chain support'],
      chains: ['Ethereum', 'Arbitrum', 'Polygon', 'Optimism'],
    },
    {
      name: 'Fjord Foundry',
      url: 'https://fjordfoundry.com',
      description: 'Specialized platform for fair token launches',
      pros: ['Curated launches', 'Community features', 'KYC options'],
      chains: ['Ethereum', 'Arbitrum', 'Base'],
    },
    {
      name: 'Balancer Direct',
      url: 'https://balancer.fi',
      description: 'Create LBP directly on Balancer protocol',
      pros: ['No platform fees', 'Full control', 'Most flexible'],
      chains: ['Ethereum', 'Polygon', 'Arbitrum', 'Gnosis', 'Avalanche'],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Launch Your Token with an LBP</h1>
          <p className="text-gray-600 mt-2">
            Step-by-step guide to launching your token using Balancer&apos;s Liquidity Bootstrapping Pool
          </p>
        </div>

        <div className="bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl p-6 text-white mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Rocket className="w-8 h-8" />
            <h2 className="text-xl font-bold">Quick Start Checklist</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Token contract deployed and audited</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Collateral tokens ready (USDC, ETH, etc.)</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Weight schedule planned</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Community notified of launch date</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Step-by-Step Guide</h2>
          {steps.map((step) => (
            <div key={step.number} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-primary-700 font-bold">{step.number}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-gray-600 mt-1">{step.description}</p>
                  <ul className="mt-4 space-y-2">
                    {step.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                        <Check className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended Platforms</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {platforms.map((platform) => (
              <div key={platform.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900">{platform.name}</h3>
                <p className="text-sm text-gray-600 mt-2">{platform.description}</p>
                <div className="mt-4">
                  <h4 className="text-xs font-medium text-gray-500 uppercase">Advantages</h4>
                  <ul className="mt-2 space-y-1">
                    {platform.pros.map((pro, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                        <Check className="w-3 h-3 text-green-500" />
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-4">
                  <h4 className="text-xs font-medium text-gray-500 uppercase">Chains</h4>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {platform.chains.map((chain) => (
                      <span
                        key={chain}
                        className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-600"
                      >
                        {chain}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex items-center gap-1 text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  Visit {platform.name}
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Recommended Parameters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Starting Weights</h3>
              <div className="space-y-2">
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Conservative</span>
                  <span className="text-sm font-medium">80% Token / 20% Collateral</span>
                </div>
                <div className="flex justify-between p-3 bg-primary-50 rounded-lg border border-primary-200">
                  <span className="text-sm text-primary-700">Recommended</span>
                  <span className="text-sm font-medium text-primary-700">90% Token / 10% Collateral</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Aggressive</span>
                  <span className="text-sm font-medium">96% Token / 4% Collateral</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-medium text-gray-900 mb-3">Duration</h3>
              <div className="space-y-2">
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Short</span>
                  <span className="text-sm font-medium">24 hours</span>
                </div>
                <div className="flex justify-between p-3 bg-primary-50 rounded-lg border border-primary-200">
                  <span className="text-sm text-primary-700">Recommended</span>
                  <span className="text-sm font-medium text-primary-700">48-72 hours</span>
                </div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-600">Extended</span>
                  <span className="text-sm font-medium">5-7 days</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
              <h2 className="text-lg font-bold text-amber-800">Common Mistakes</h2>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-600 font-bold">×</span>
                Setting starting price too high (scares away buyers)
              </li>
              <li className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-600 font-bold">×</span>
                Duration too short (not enough time for price discovery)
              </li>
              <li className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-600 font-bold">×</span>
                Buying your own tokens during LBP
              </li>
              <li className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-600 font-bold">×</span>
                Poor communication with community about mechanics
              </li>
              <li className="flex items-start gap-2 text-sm text-amber-800">
                <span className="text-amber-600 font-bold">×</span>
                Not having post-LBP liquidity plan
              </li>
            </ul>
          </div>

          <div className="bg-green-50 rounded-xl p-6 border border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-green-600" />
              <h2 className="text-lg font-bold text-green-800">Best Practices</h2>
            </div>
            <ul className="space-y-2">
              <li className="flex items-start gap-2 text-sm text-green-800">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                Use simulator to test different parameters first
              </li>
              <li className="flex items-start gap-2 text-sm text-green-800">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                Communicate clearly what LBP means for buyers
              </li>
              <li className="flex items-start gap-2 text-sm text-green-800">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                Have liquidity ready for post-LBP pool
              </li>
              <li className="flex items-start gap-2 text-sm text-green-800">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                Lock liquidity to build trust
              </li>
              <li className="flex items-start gap-2 text-sm text-green-800">
                <Check className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                Be transparent about token allocation and vesting
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <DollarSign className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-bold text-gray-900">Cost Breakdown</h2>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Platform fee (Copper/Fjord)</span>
              <span className="font-medium">1-2% of raised amount</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Pool creation gas (Ethereum)</span>
              <span className="font-medium">~$50-200</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Pool creation gas (L2s)</span>
              <span className="font-medium">~$1-10</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Swap fees (collected by you)</span>
              <span className="font-medium">1-3% per swap</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            * Costs are estimates and vary based on network conditions
          </p>
        </div>
      </div>
    </div>
  )
}
