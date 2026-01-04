import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [toast, setToast] = useState(null)
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()

    try {
      const res = await api.post('/auth/login', {
        email,
        password,
      })

      const { access_token, user } = res.data

      localStorage.setItem('token', access_token)
      localStorage.setItem('user', JSON.stringify(user))

      setToast({
        type: 'success',
        message: 'Login success',
      })

      setTimeout(() => {
        navigate('/dashboard')
      }, 1200)
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Login failed',
      })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center px-4">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <form
        onSubmit={submit}
        className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 space-y-5"
      >
        <h1 className="text-2xl font-bold text-center text-indigo-600">
          Welcome Back
        </h1>

        <p className="text-sm text-center text-slate-500">
          Login to continue
        </p>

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

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700"
        >
          Login
        </button>

        <p className="text-sm text-center text-slate-600">
          Don’t have an account?{' '}
          <span
            className="text-indigo-600 font-medium cursor-pointer"
            onClick={() => navigate('/register')}
          >
            Register
          </span>
        </p>
      </form>
    </div>
  )
}
