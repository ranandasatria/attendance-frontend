import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function CheckIn() {
  const [photo, setPhoto] = useState(null)
  const [preview, setPreview] = useState(null)
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const onFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    setPhoto(file)
    setPreview(URL.createObjectURL(file))
  }

  const submit = async (e) => {
    e.preventDefault()

    if (!photo) {
      setToast({ type: 'error', message: 'Please upload a photo' })
      return
    }

    const formData = new FormData()
    formData.append('photo', photo)

    try {
      setLoading(true)

      await api.post('/attendance/check-in', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      setToast({
        type: 'success',
        message: 'Check-in success. Redirecting...',
      })

      setPhoto(null)
      setPreview(null)

      setTimeout(() => {
        navigate('/my-attendance')
      }, 1200)
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Check-in failed',
      })
    } finally {
      setLoading(false)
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

      <div className="w-full max-w-xl space-y-6">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
          <h1 className="text-2xl font-bold">Daily Check In</h1>
          <p className="text-indigo-100 mt-1">
            Upload your work proof photo to mark attendance
          </p>
        </div>

        <form
          onSubmit={submit}
          className="bg-white rounded-2xl shadow-xl p-6 space-y-5"
        >
          <div>
            <label className="block text-sm font-medium mb-2">
              Work Photo
            </label>

            <label className="inline-flex items-center gap-3 cursor-pointer">
              <span className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700">
                Choose File
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="hidden"
              />
              <span className="text-sm text-slate-500">
                JPG / PNG
              </span>
            </label>
          </div>

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="w-full h-56 object-cover rounded-xl border"
            />
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-500 text-white py-3 rounded-xl font-semibold hover:bg-emerald-600 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Check In'}
          </button>
        </form>
      </div>
    </div>
  )
}
