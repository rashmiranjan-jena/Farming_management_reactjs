import React from 'react'
import { NavLink } from 'react-router-dom'

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: '🏠' },
  { to: '/users', label: 'Users', icon: '👥' },
  { to: '/farms', label: 'Farms', icon: '🌾' },
  { to: '/goats', label: 'Goats', icon: '🐐' },
  { to: '/poultry', label: 'Poultry', icon: '🐔' },
  { to: '/cows', label: 'Cows', icon: '🐄' },
  { to: '/inventory', label: 'Inventory', icon: '📦' },
  { to: '/production', label: 'Production', icon: '⚙️' },
  { to: '/sales', label: 'Sales', icon: '💰' },
  { to: '/expenses', label: 'Expenses', icon: '🧾' },
  { to: '/reports', label: 'Reports', icon: '📊' },
  { to: '/staff', label: 'Staff', icon: '🧑‍🌾' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar({ collapsed }) {
  return (
    <aside className={`bg-white dark:bg-gray-900 border-r dark:border-gray-800 ${collapsed ? 'w-20' : 'w-64'} transition-all duration-200 shadow`}>
      <div className="p-4 flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl ${collapsed ? '' : 'bg-gradient-to-br from-emerald-400 to-green-600 text-white'}`}>
          🌾
        </div>
        {!collapsed && <div className="font-bold text-lg">Farming</div>}
      </div>

      <nav className="p-2 space-y-1">
        {items.map((it) => (
          <NavLink key={it.to} to={it.to} className={({ isActive }) => `flex items-center gap-3 p-2 rounded-lg mx-2 ${isActive ? 'bg-emerald-500 text-white' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`}>
            <div className="w-8 flex-shrink-0 text-center">{it.icon}</div>
            {!collapsed && <div className="truncate">{it.label}</div>}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto p-4">
        <div className="border-t dark:border-gray-800 pt-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <img src="/avatar-placeholder.png" alt="avatar" className="w-full h-full object-cover" onError={(e)=>{ e.target.style.display='none' }} />
            </div>
            {!collapsed && (
              <div>
                <div className="text-sm font-semibold">Admin</div>
                <div className="text-xs text-gray-500">Manage farms</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}
