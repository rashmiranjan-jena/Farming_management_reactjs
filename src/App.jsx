import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Routes, Route, Navigate } from 'react-router-dom'
import routes from './routes'
import { fetchMyFarms } from './features/farms/farmsSlice'

export default function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(fetchMyFarms())
  }, [dispatch])

  return (
    <Routes>
      {routes.map((r) => (
        <Route key={r.path} {...r} />
      ))}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
