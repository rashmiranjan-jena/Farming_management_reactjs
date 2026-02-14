import React, { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeNotification } from '../../features/notifications/notificationsSlice'

export default function ToastContainer(){
  const list = useSelector(s => s.notifications.list)
  const dispatch = useDispatch()
  const timersRef = useRef(new Set())

  useEffect(()=>{
    // for each notification, if not scheduled, schedule removal
    list.forEach(n=>{
      if (!timersRef.current.has(n.id)) {
        timersRef.current.add(n.id)
        const dur = n.duration ?? 4000
        const t = setTimeout(()=>{
          dispatch(removeNotification(n.id))
          timersRef.current.delete(n.id)
        }, dur)
        // clear timer if notification removed earlier
        return () => clearTimeout(t)
      }
      return undefined
    })
  }, [list, dispatch])

  if (!list || list.length === 0) return null

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      {list.map(n=> (
        <div key={n.id} className={`max-w-sm w-full p-3 rounded shadow-lg border ${n.type==='error'? 'bg-red-600 text-white' : n.type==='success'? 'bg-green-600 text-white' : 'bg-gray-800 text-white'}`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              {n.title && <div className="font-semibold">{n.title}</div>}
              <div className="text-sm">{n.message}</div>
            </div>
            <button onClick={()=>dispatch(removeNotification(n.id))} className="ml-2 text-white/80">✕</button>
          </div>
        </div>
      ))}
    </div>
  )
}
