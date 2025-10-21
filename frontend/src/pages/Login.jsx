import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await login({ email, password })
      nav('/chat')
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-sky-auth">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center justify-center rounded-full w-14 h-14 bg-sky-200">
            {/* chat logo */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16h6" />
            </svg>
          </div>
        </div>
        <h2 className="mb-4 text-xl font-semibold text-center">Login</h2>
        {error && <div className="mb-2 text-sm text-red-500">{error}</div>}
        <form onSubmit={submit} className="space-y-4">
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 border rounded" />
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full px-3 py-2 border rounded" />
          <button disabled={loading} className="w-full py-2 text-white rounded bg-sky-500">{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <p className="mt-4 text-sm text-center">No account? <Link to="/register" className="text-sky-600">Register</Link></p>
      </div>
    </div>
  )
}
