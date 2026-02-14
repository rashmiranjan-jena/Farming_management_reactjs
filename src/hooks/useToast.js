import { useCallback } from 'react'
import { useDispatch } from 'react-redux'
import { pushNotification } from '../features/notifications/notificationsSlice'

export default function useToast(){
  const dispatch = useDispatch()

  const show = useCallback((type, message, title = '', duration = 4000) => {
    const id = `${Date.now()}_${Math.floor(Math.random()*10000)}`
    dispatch(pushNotification({ id, type, title, message, duration }))
    return id
  }, [dispatch])

  return {
    success: (msg, title='', dur) => show('success', msg, title, dur),
    error: (msg, title='', dur) => show('error', msg, title, dur),
    info: (msg, title='', dur) => show('info', msg, title, dur),
    raw: show
  }
}
