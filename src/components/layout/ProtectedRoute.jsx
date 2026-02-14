import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

export default function ProtectedRoute({ children, roles = [] }) {
  const token = useSelector((s) => s.auth.token)
  const userRoles = useSelector((s) => s.auth.roles)

  if (!token) return <Navigate to="/login" replace />
  if (roles.length && !roles.some((r) => userRoles.includes(r))) return <Navigate to="/" replace />
  return children
}
