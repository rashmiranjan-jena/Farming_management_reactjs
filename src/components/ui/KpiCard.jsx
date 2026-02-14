import React from 'react'

function Sparkline({ data = [], color = '#34D399' }) {
  if (!data || data.length === 0) return null
  const max = Math.max(...data)
  const min = Math.min(...data)
  const w = 120
  const h = 28
  const pts = data.map((d, i) => {
    const x = (i / (data.length - 1 || 1)) * w
    const y = h - ((d - min) / (max - min || 1)) * h
    return `${x},${y}`
  }).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block">
      <polyline fill="none" stroke={color} strokeWidth="2" points={pts} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function KpiCard({ title, value, delta, icon, trend }) {
  const positive = typeof delta === 'string' ? delta.startsWith('+') : (delta > 0)
  return (
    <div className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 p-4 rounded-xl shadow-lg border border-gray-100 dark:border-gray-800">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center text-xl bg-white dark:bg-gray-700 shadow-sm">
            {icon || '📊'}
          </div>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
            <div className="text-2xl font-extrabold mt-1">{value}</div>
          </div>
        </div>

        {delta !== undefined && (
          <div className={`text-sm font-medium px-2 py-1 rounded-full ${positive ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {positive ? '▲' : '▼'} {delta}
          </div>
        )}
      </div>

      {trend && trend.length > 0 && (
        <div className="mt-3 opacity-90">
          <Sparkline data={trend} color={positive ? '#10B981' : '#EF4444'} />
        </div>
      )}
    </div>
  )
}
