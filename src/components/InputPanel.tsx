'use client'

import { LBPConfig, Keyframe } from '@/types'
import KeyframeEditor from './KeyframeEditor'
import { Settings, Coins, Clock, TrendingUp } from 'lucide-react'

interface InputPanelProps {
  config: LBPConfig
  onChange: (config: LBPConfig) => void
  onReset: () => void
}

export default function InputPanel({ config, onChange, onReset }: InputPanelProps) {
  const updateField = <K extends keyof LBPConfig>(field: K, value: LBPConfig[K]) => {
    onChange({ ...config, [field]: value })
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-2 bg-primary-100 rounded-lg">
            <Settings className="w-5 h-5 text-primary-600" />
          </div>
          <h3 className="font-semibold text-gray-900">Pool Configuration</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
              <Coins className="w-4 h-4" />
              Initial Price (Token A in Token B)
            </label>
            <input
              type="number"
              value={config.initialPriceAinB}
              onChange={(e) => updateField('initialPriceAinB', parseFloat(e.target.value) || 0)}
              min={0.0001}
              step={0.1}
              className="input-field"
            />
            <p className="text-xs text-gray-500 mt-1">
              How much Token B does 1 Token A cost at the start?
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
              <TrendingUp className="w-4 h-4" />
              Initial TVL (in Token B)
            </label>
            <input
              type="number"
              value={config.initialTVL}
              onChange={(e) => updateField('initialTVL', parseFloat(e.target.value) || 0)}
              min={1}
              step={1000}
              className="input-field"
            />
            <p className="text-xs text-gray-500 mt-1">
              Total value locked at the start, used to derive initial balances
            </p>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
              <Clock className="w-4 h-4" />
              Duration (days)
            </label>
            <input
              type="number"
              value={config.durationDays}
              onChange={(e) => updateField('durationDays', parseInt(e.target.value) || 1)}
              min={1}
              max={30}
              className="input-field"
            />
            <p className="text-xs text-gray-500 mt-1">
              How long will the LBP run?
            </p>
          </div>
        </div>
      </div>

      <KeyframeEditor
        title="Weight Schedule"
        description="Token A weight (%) at different times. Token B = 100 - Token A"
        keyframes={config.weightSchedule}
        onChange={(keyframes: Keyframe[]) => updateField('weightSchedule', keyframes)}
        timeLabel="Time (0-1)"
        valueLabel="Token A %"
        valueUnit="%"
        minValue={1}
        maxValue={99}
        timeMin={0}
        timeMax={1}
        timeStep={0.1}
      />

      <KeyframeEditor
        title="Investment Schedule"
        description="Token B invested per day by the community"
        keyframes={config.investmentSchedule}
        onChange={(keyframes: Keyframe[]) => updateField('investmentSchedule', keyframes)}
        timeLabel="Time (0-1)"
        valueLabel="Token B/day"
        minValue={0}
        maxValue={1000000}
        timeMin={0}
        timeMax={1}
        timeStep={0.1}
      />

      <div className="flex gap-2">
        <button onClick={onReset} className="flex-1 btn-secondary">
          Reset to Defaults
        </button>
      </div>

      <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
        <p className="text-xs text-amber-800">
          <strong>Tip:</strong> Set investment to 0 to see what happens when there&apos;s no community demand — 
          the price will drop dramatically!
        </p>
      </div>
    </div>
  )
}
