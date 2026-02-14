import React from 'react'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import NotFound from '../pages/NotFound'
import ProtectedRoute from '../components/layout/ProtectedRoute'
import FarmManagement from '../pages/FarmManagement'
import GoatManagement from '../pages/GoatManagement'
import PoultryManagement from '../pages/PoultryManagement'
import CowManagement from '../pages/CowManagement'
import Inventory from '../pages/Inventory'
import Health from '../pages/Health'
import Production from '../pages/Production'
import Sales from '../pages/Sales'
import Expenses from '../pages/Expenses'
import Reports from '../pages/Reports'
import Staff from '../pages/Staff'
import Settings from '../pages/Settings'
import UserManagement from '../pages/UserManagement'

const routes = [
  { path: '/login', element: <Login /> },
  { path: '/dashboard', element: <ProtectedRoute><Dashboard /></ProtectedRoute> },
  { path: '/farms', element: <ProtectedRoute><FarmManagement /></ProtectedRoute> },
  { path: '/users', element: <ProtectedRoute><UserManagement /></ProtectedRoute> },
  { path: '/goats', element: <ProtectedRoute><GoatManagement /></ProtectedRoute> },
  { path: '/poultry', element: <ProtectedRoute><PoultryManagement /></ProtectedRoute> },
  { path: '/cows', element: <ProtectedRoute><CowManagement /></ProtectedRoute> },
  { path: '/inventory', element: <ProtectedRoute><Inventory /></ProtectedRoute> },
  { path: '/health', element: <ProtectedRoute><Health /></ProtectedRoute> },
  { path: '/production', element: <ProtectedRoute><Production /></ProtectedRoute> },
  { path: '/sales', element: <ProtectedRoute><Sales /></ProtectedRoute> },
  { path: '/expenses', element: <ProtectedRoute><Expenses /></ProtectedRoute> },
  { path: '/reports', element: <ProtectedRoute><Reports /></ProtectedRoute> },
  { path: '/staff', element: <ProtectedRoute><Staff /></ProtectedRoute> },
  { path: '/settings', element: <ProtectedRoute><Settings /></ProtectedRoute> },
  { path: '*', element: <NotFound /> },
]

export default routes
