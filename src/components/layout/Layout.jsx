import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout({ children }) {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={collapsed} />
      <div className="flex-1 flex flex-col">
        <Navbar onToggle={() => setCollapsed((s) => !s)} collapsed={collapsed} />
        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}
