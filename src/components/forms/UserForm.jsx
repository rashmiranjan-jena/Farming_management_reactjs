import React, { useState, useEffect } from 'react'
import Button from '../ui/Button'

export default function UserForm({ initial = {}, onCancel, onSubmit }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [roles, setRoles] = useState('')

  useEffect(() => {
    if (initial) {
      setName(initial.name || '')
      setEmail(initial.email || '')
      setRoles((initial.roles && initial.roles.join(', ')) || '')
    }
  }, [initial])

  function submit(e) {
    e.preventDefault()
    const user = {
      id: initial.id || `u_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      roles: roles.split(',').map((r) => r.trim()).filter(Boolean),
    }
    onSubmit(user)
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div>
        <label className="block text-sm">Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} className="w-full p-2 border rounded" />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full p-2 border rounded" />
      </div>
      <div>
        <label className="block text-sm">Roles (comma separated)</label>
        <input value={roles} onChange={(e)=>setRoles(e.target.value)} className="w-full p-2 border rounded" />
      </div>
      <div className="flex gap-2 justify-end">
        <Button variant="secondary" type="button" onClick={onCancel}>Cancel</Button>
        <Button type="submit">Save</Button>
      </div>
    </form>
  )
}
