import { useEffect } from 'react'

export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose()
    }, 3000)

    return () => clearTimeout(timer)
  }, [onClose])

  const bgColor =
    type === 'success'
      ? 'bg-green-600'
      : type === 'error'
      ? 'bg-red-600'
      : 'bg-gray-800'

  return (
    <div className={`fixed top-5 right-5 ${bgColor} text-white px-4 py-2 rounded shadow`}>
      {message}
    </div>
  )
}
