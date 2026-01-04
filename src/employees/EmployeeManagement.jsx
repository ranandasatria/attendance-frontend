import { useEffect, useState } from 'react'
import api from '../api/axios'
import Toast from '../components/Toast'

export default function EmployeeManagement() {
  const [employees, setEmployees] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [name, setName] = useState('')
  const [position, setPosition] = useState('')
  const [toast, setToast] = useState(null)

  const fetchEmployees = async () => {
    const res = await api.get('/employees')
    setEmployees(res.data)
  }

  useEffect(() => {
    fetchEmployees()
  }, [])

  const startEdit = (emp) => {
    setEditingId(emp.id)
    setName(emp.name)
    setPosition(emp.position)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setName('')
    setPosition('')
  }

  const saveEdit = async (id) => {
    try {
      await api.patch(`/employees/${id}`, { name, position })
      setToast({ type: 'success', message: 'Employee updated' })
      cancelEdit()
      fetchEmployees()
    } catch {
      setToast({ type: 'error', message: 'Update failed' })
    }
  }

  const addEmployee = async () => {
    if (!name || !position) return
    await api.post('/employees', { name, position })
    setName('')
    setPosition('')
    fetchEmployees()
  }

  const remove = async (id) => {
    if (!confirm('Delete employee?')) return
    await api.delete(`/employees/${id}`)
    fetchEmployees()
  }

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
        <h1 className="text-2xl font-bold">Employee Management</h1>
        <p className="text-indigo-100 mt-1">
          Manage employee master data
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-3 w-12">#</th>
              <th className="px-4 py-3 text-left">Name</th>
              <th className="px-4 py-3 text-left">Position</th>
              <th className="px-4 py-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {employees.map((emp, index) => (
              <tr key={emp.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 text-slate-400">
                  {index + 1}
                </td>

                <td className="px-4 py-3">
                  {editingId === emp.id ? (
                    <input
                      className="border rounded-lg p-2 w-full"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  ) : (
                    emp.name
                  )}
                </td>

                <td className="px-4 py-3">
                  {editingId === emp.id ? (
                    <input
                      className="border rounded-lg p-2 w-full"
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                    />
                  ) : (
                    emp.position
                  )}
                </td>

                <td className="px-4 py-3">
                  {editingId === emp.id ? (
                    <div className="flex gap-3">
                      <button
                        onClick={() => saveEdit(emp.id)}
                        className="text-emerald-600 font-medium"
                      >
                        Save
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="text-slate-500"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-4">
                      <button
                        onClick={() => startEdit(emp)}
                        className="text-indigo-600 font-medium"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => remove(emp.id)}
                        className="text-rose-600 font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {editingId === null && (
              <tr className="bg-slate-50">
                <td className="px-4 py-3 text-slate-400">+</td>
                <td className="px-4 py-3">
                  <input
                    className="border rounded-lg p-2 w-full"
                    placeholder="New employee name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </td>
                <td className="px-4 py-3">
                  <input
                    className="border rounded-lg p-2 w-full"
                    placeholder="Position"
                    value={position}
                    onChange={(e) => setPosition(e.target.value)}
                  />
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={addEmployee}
                    className="text-emerald-600 font-medium"
                  >
                    Add
                  </button>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
