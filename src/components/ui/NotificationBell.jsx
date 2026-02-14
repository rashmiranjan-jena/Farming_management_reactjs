import React from 'react'
import { useSelector } from 'react-redux'
import Button from './Button'

export default function NotificationBell(){
  const list = useSelector(s => s.notifications.list)
  return (
    <div className="relative">
      <Button variant="ghost" size="sm" className="p-1">🔔</Button>
      {list.length>0 && <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full px-1">{list.length}</span>}
    </div>
  )
}
