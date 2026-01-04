import { useEffect, useState } from 'react'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function AllAttendance() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  const fetchAttendance = async () => {
    try {
      const res = await api.get('/attendance')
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
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold">Attendance Records</h1>
        <p className="text-indigo-100 mt-1">
          All employee check-in history
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 text-left w-12">#</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Check-in Time</th>
              <th className="px-4 py-3 text-left">Photo</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {loading && (
              <tr>
                <td colSpan="4" className="py-10 text-center text-slate-400">
                  Loading attendance...
                </td>
              </tr>
            )}

            {!loading && data.length === 0 && (
              <tr>
                <td colSpan="4" className="py-10 text-center text-slate-400">
                  No attendance data
                </td>
              </tr>
            )}

            {data.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-slate-50 transition"
              >
                <td className="px-4 py-3 text-slate-400">
                  {index + 1}
                </td>
                <td className="px-4 py-3 font-medium">
                  {item.email}
                </td>
                <td className="px-4 py-3">
                  {new Date(item.checkInTime).toLocaleString()}
                </td>
                <td className="px-4 py-3">
                  <img
                    src={`http://localhost:3000/uploads/${item.photoPath}`}
                    alt="attendance"
                    className="w-14 h-14 object-cover rounded-xl border"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
