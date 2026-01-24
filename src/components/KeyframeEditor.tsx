'use client'

import { Keyframe } from '@/types'
import { Plus, Trash2 } from 'lucide-react'

interface KeyframeEditorProps {
  title: string
  description: string
  keyframes: Keyframe[]
  onChange: (keyframes: Keyframe[]) => void
  timeLabel: string
  valueLabel: string
  valueUnit?: string
  minValue?: number
  maxValue?: number
  timeMin?: number
  timeMax?: number
  timeStep?: number
}

export default function KeyframeEditor({
  title,
  description,
  keyframes,
  onChange,
  timeLabel,
  valueLabel,
  valueUnit = '',
  minValue = 0,
  maxValue = 100,
  timeMin = 0,
  timeMax = 1,
  timeStep = 0.1,
}: KeyframeEditorProps) {
  const addKeyframe = () => {
    const lastTime = keyframes.length > 0 ? keyframes[keyframes.length - 1].time : 0
    const newTime = Math.min(lastTime + timeStep, timeMax)
    const lastValue = keyframes.length > 0 ? keyframes[keyframes.length - 1].value : minValue
    onChange([...keyframes, { time: newTime, value: lastValue }])
  }

  const removeKeyframe = (index: number) => {
    if (keyframes.length <= 2) return
    onChange(keyframes.filter((_, i) => i !== index))
  }

  const updateKeyframe = (index: number, field: 'time' | 'value', value: number) => {
    const updated = [...keyframes]
    updated[index] = { ...updated[index], [field]: value }
    onChange(updated.sort((a, b) => a.time - b.time))
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <button
          onClick={addKeyframe}
          className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700"
        >
          <Plus className="w-4 h-4" />
          Add
        </button>
      </div>
      <p className="text-xs text-gray-500 mb-4">{description}</p>

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {keyframes.map((kf, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="flex-1">
              <label className="text-xs text-gray-500">{timeLabel}</label>
              <input
                type="number"
                value={kf.time}
                onChange={(e) => updateKeyframe(index, 'time', parseFloat(e.target.value) || 0)}
                min={timeMin}
                max={timeMax}
                step={timeStep}
                className="input-field text-sm py-1"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs text-gray-500">
                {valueLabel} {valueUnit && `(${valueUnit})`}
              </label>
              <input
                type="number"
                value={kf.value}
                onChange={(e) => updateKeyframe(index, 'value', parseFloat(e.target.value) || 0)}
                min={minValue}
                max={maxValue}
                className="input-field text-sm py-1"
              />
            </div>
            <button
              onClick={() => removeKeyframe(index)}
              disabled={keyframes.length <= 2}
              className="mt-4 p-1 text-gray-400 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
