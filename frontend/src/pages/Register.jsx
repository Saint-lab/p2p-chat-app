import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await register({ name, email, mobile, password })
      nav('/chat')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-sky-auth">
      <div className="w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
        <div className="flex items-center justify-center mb-4">
          <div className="flex items-center justify-center rounded-full w-14 h-14 bg-sky-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-sky-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16h6" />
            </svg>
          </div>
        </div>
        <h2 className="mb-4 text-xl font-semibold text-center">Register</h2>
        {error && <div className="mb-2 text-sm text-red-500">{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" className="w-full px-3 py-2 border rounded" />
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full px-3 py-2 border rounded" />
          <input value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile number" className="w-full px-3 py-2 border rounded" />
          <input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" className="w-full px-3 py-2 border rounded" />
          <button disabled={loading} className="w-full py-2 text-white rounded bg-sky-500">{loading ? 'Creating...' : 'Create account'}</button>
        </form>
      </div>
    </div>
  )
}
