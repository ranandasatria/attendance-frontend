import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
      <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight">
            Modern Attendance
            <br />
            Management System
          </h1>

          <p className="text-lg text-indigo-100">
            Track employee attendance, manage workforce, and monitor activity
            in one centralized ERP-style platform.
          </p>

          <div className="flex gap-4">
            <button
              onClick={() => navigate('/login')}
              className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50"
            >
              Login
            </button>

            <button
              onClick={() => navigate('/register')}
              className="border border-white/40 px-6 py-3 rounded-lg hover:bg-white/10"
            >
              Register
            </button>
          </div>
        </div>

        <div className="bg-white/10 rounded-2xl p-8 backdrop-blur">
          <ul className="space-y-4 text-indigo-100">
            <li>✔ Secure role-based access</li>
            <li>✔ HR & Employee dashboard</li>
            <li>✔ Easy check-in</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
