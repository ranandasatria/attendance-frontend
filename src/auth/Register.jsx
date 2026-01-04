import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function Register() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('EMPLOYEE')
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()

    try {
      await api.post('/auth/register', {
        email,
        password,
        role,
      })

      setToast({
        type: 'success',
        message: 'Register success. Please login.',
      })

      setTimeout(() => {
        navigate('/login')
      }, 1500)
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Register failed',
      })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-indigo-600">
          Create Account
        </h1>

        <input
          className="border rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          className="border rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select
          className="border rounded-xl p-3 w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="EMPLOYEE">Employee</option>
          <option value="HR">HR</option>
        </select>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700"
        >
          Register
        </button>

        <p className="text-sm text-center text-slate-600">
          Already have an account?{' '}
          <span
            className="text-indigo-600 font-medium cursor-pointer"
            onClick={() => navigate('/login')}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  )
}
