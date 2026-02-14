import React from 'react'
import useTheme from '../../hooks/useTheme'
import NotificationBell from '../ui/NotificationBell'
import Button from '../ui/Button'

export default function Navbar({ onToggle, collapsed }) {
  const { theme, toggle } = useTheme()

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={onToggle} className="text-white p-1">{collapsed ? '☰' : '✕'}</Button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center shadow-sm">🌾</div>
          <div>
            <div className="font-bold">Farming Management</div>
            <div className="text-xs opacity-90">Multi‑farm dashboard</div>
          </div>
        </div>
      </div>

      <div className="flex-1 mx-6">
        <div className="max-w-2xl mx-auto">
          <div className="relative">
            <input placeholder="Search animals, farms, inventory..." className="w-full rounded-full py-2 px-4 text-sm bg-white/20 placeholder-white/80 focus:outline-none" />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button onClick={toggle} className="text-white/90 p-1 rounded-full hover:bg-white/10">{theme === 'dark' ? '🌞' : '🌙'}</button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative">
          <NotificationBell />
          <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-medium leading-none text-red-800 bg-white rounded-full">3</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-sm text-white/90">Admin</div>
          <div className="w-9 h-9 bg-white rounded-full overflow-hidden shadow-md">
            <img src="/avatar-placeholder.png" alt="avatar" className="w-full h-full object-cover" onError={(e)=>{ e.target.style.display='none' }} />
          </div>
        </div>
      </div>
    </header>
  )
}
