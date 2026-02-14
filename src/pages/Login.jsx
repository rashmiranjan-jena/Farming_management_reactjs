import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { login } from '../features/auth/authSlice'
import Button from '../components/ui/Button'
import useToast from '../hooks/useToast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const toast = useToast()

  async function submit(e) {
    e.preventDefault()
    try {
      await dispatch(login({ email, password })).unwrap()
      toast.success('Signed in successfully')
      navigate('/dashboard')
    } catch (err) {
      toast.error('Login failed — check your credentials')
    }
  }

  function googleSignIn() {
    // Mock Google sign-in flow for frontend-only mode
    toast.success('Signed in with Google (mock)')
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-40 -top-24 w-96 h-96 rounded-full bg-green-200 opacity-40 blur-3xl transform rotate-12" />
        <div className="absolute -right-32 -bottom-24 w-80 h-80 rounded-full bg-yellow-200 opacity-30 blur-3xl" />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="hidden md:flex items-center p-8 rounded-2xl bg-white/60 dark:bg-gray-800/60 shadow-xl backdrop-blur-md">
            <div className="flex-1">
              <h1 className="text-4xl font-extrabold mb-3 text-green-700 dark:text-green-300 leading-tight">Farming Management</h1>
              <p className="text-gray-700 dark:text-gray-300 mb-6">One place to monitor animals, inventory, production and bookkeeping across all your farms. Beautiful dashboards, easy CRUD and fast insights.</p>
              <div className="flex gap-3 items-center">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow">🐐</div>
                  <div>
                    <div className="text-sm font-semibold">Multi-species</div>
                    <div className="text-xs text-gray-500">Goats, poultry, cows</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow">📈</div>
                  <div>
                    <div className="text-sm font-semibold">Insights</div>
                    <div className="text-xs text-gray-500">Production & sales</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block w-48 h-48 ml-6">
              <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="g1" x1="0" x2="1">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
                <rect rx="20" width="100%" height="100%" fill="url(#g1)" opacity="0.95" />
                <g fill="#fff" opacity="0.9">
                  <circle cx="60" cy="120" r="8" />
                  <rect x="90" y="90" width="60" height="30" rx="6" />
                </g>
              </svg>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold">Welcome back</h2>
              <p className="text-sm text-gray-500">Sign in to access your farms dashboard</p>
            </div>

            <form onSubmit={submit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">📧</span>
                  <input required value={email} onChange={(e)=>setEmail(e.target.value)} type="email" placeholder="you@farm.com" className="w-full pl-10 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 dark:bg-gray-700" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Password</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔒</span>
                  <input required value={password} onChange={(e)=>setPassword(e.target.value)} type="password" placeholder="••••••••" className="w-full pl-10 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-200 dark:bg-gray-700" />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={remember} onChange={(e)=>setRemember(e.target.checked)} className="h-4 w-4" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="text-green-600 hover:underline">Forgot password?</a>
              </div>

              <div className="pt-2">
                <Button type="submit" className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-400 transform hover:-translate-y-0.5 transition">Sign in</Button>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-200" />
                <div className="text-xs text-gray-400">or continue with</div>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              <div className="flex gap-3">
                <button onClick={googleSignIn} type="button" className="flex-1 p-2 border rounded-lg flex items-center justify-center gap-2 hover:shadow bg-white">
                  <svg width="18" height="18" viewBox="0 0 48 48" className="inline-block" xmlns="http://www.w3.org/2000/svg">
                    <path fill="#EA4335" d="M24 9.5c3.9 0 7.1 1.4 9.3 3.3l6.9-6.9C36.6 2.9 30.7 0 24 0 14.7 0 6.9 5 2.9 12.3l7.9 6.1C12.9 13 18 9.5 24 9.5z"/>
                    <path fill="#34A853" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.6c-.5 2.6-2 4.8-4.2 6.3l6.6 5.1C44.6 36.4 46.5 30.9 46.5 24.5z"/>
                    <path fill="#4A90E2" d="M10.8 29.4A14.8 14.8 0 0 1 9 24.5c0-1.5.2-2.9.7-4.2L2.9 14.2C1 17.6 0 21.9 0 26.5c0 4.6 1 8.9 2.9 12.3l7.9-9.4z"/>
                    <path fill="#FBBC05" d="M24 48c6.7 0 12.6-2.2 16.9-6l-8.2-6.4c-2.3 1.5-5.3 2.4-8.7 2.4-6 0-11.1-3.5-13.6-8.6L2.9 35.7C6.9 43 14.7 48 24 48z"/>
                    <path fill="none" d="M0 0h48v48H0z"/>
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </div>

              <div className="text-xs text-center text-gray-500">Don't have an account? <a href="#" className="text-green-600 hover:underline">Request access</a></div>
            </form>

            <div className="mt-6 text-center text-xs text-gray-400">v0.9 • Frontend mock mode</div>
          </div>
        </div>
      </div>
    </div>
  )
}
