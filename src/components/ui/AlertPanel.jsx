import React from 'react'

export default function AlertPanel({ alerts = [] }) {
  if (!alerts.length) return null
  return (
    <div className="space-y-2">
      {alerts.map((a, i) => (
        <div key={i} className={`p-3 rounded ${a.type==='error'? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
          <div className="font-semibold">{a.title}</div>
          <div className="text-sm">{a.message}</div>
        </div>
      ))}
    </div>
  )
}
