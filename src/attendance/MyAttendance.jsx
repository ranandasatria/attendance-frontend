import { useEffect, useState } from 'react'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function MyAttendance() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  const fetchAttendance = async () => {
    try {
      const res = await api.get('/attendance/my-attendance')
      setData(res.data)
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Failed to load attendance',
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchAttendance()
  }, [])

  return (
    <div className="space-y-6">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* HEADER */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">My Attendance</h1>
        <p className="text-emerald-100 mt-1">
          Your personal attendance history
        </p>
      </div>

      {/* CONTENT */}
      {loading && (
        <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-400">
          Loading attendance...
        </div>
      )}

      {!loading && data.length === 0 && (
        <div className="bg-white rounded-2xl shadow p-10 text-center text-slate-400">
          No attendance records yet
        </div>
      )}

      {!loading && data.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => {
            const date = new Date(item.checkInTime)

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
              >
                <img
                  src={`http://localhost:3000/uploads/${item.photoPath}`}
                  alt="attendance"
                  className="w-full h-40 object-cover"
                />

                <div className="p-5 space-y-2">
                  <p className="text-sm text-slate-500">
                    {date.toLocaleDateString(undefined, {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </p>

                  <p className="text-lg font-semibold">
                    {date.toLocaleTimeString()}
                  </p>

                  <a
                    href={`http://localhost:3000/uploads/${item.photoPath}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-sm text-emerald-600 font-medium mt-2"
                  >
                    View Photo →
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
