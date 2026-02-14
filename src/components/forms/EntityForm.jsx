import React, { useState, useEffect } from 'react'
import Button from '../ui/Button'

// fields: [{ key, label, type='text' }]
export default function EntityForm({ initial = {}, fields = [], onCancel, onSubmit }) {
  const [state, setState] = useState({})

  useEffect(() => {
    const s = {}
    fields.forEach(f => { s[f.key] = initial[f.key] ?? '' })
    setState(s)
  }, [initial, fields])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    const val = type === 'checkbox' ? checked : value
    setState(s => ({ ...s, [name]: val }))
  }

  function submit(e) {
    e.preventDefault()
    onSubmit({ ...initial, ...state })
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      {fields.map(f => (
        <div key={f.key}>
          <label className="block text-sm">{f.label}</label>
          {f.type === 'textarea' ? (
            <textarea name={f.key} value={state[f.key] || ''} onChange={handleChange} className="w-full p-2 border rounded" />
          ) : f.type === 'select' ? (
            <select name={f.key} value={state[f.key] || ''} onChange={handleChange} className="w-full p-2 border rounded">
              {(f.options || []).map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
            </select>
          ) : (
            <input name={f.key} type={f.type || 'text'} value={state[f.key] || ''} onChange={handleChange} className="w-full p-2 border rounded" />
          )}
        </div>
      ))}
      <div className="flex gap-2 justify-end">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}
