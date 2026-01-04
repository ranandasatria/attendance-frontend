import { NavLink, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg transition font-medium ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-600 hover:bg-slate-100'
    }`

  return (
    <nav className="bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <span
          onClick={() => navigate('/dashboard')}
          className="font-bold text-indigo-600 cursor-pointer"
        >
          Attendance ERP
        </span>

        <div className="flex items-center gap-2 text-sm">
          {user?.role === 'EMPLOYEE' && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/check-in" className={linkClass}>
                Check In
              </NavLink>
              <NavLink to="/my-attendance" className={linkClass}>
                My Attendance
              </NavLink>
            </>
          )}

          {user?.role === 'HR' && (
            <>
              <NavLink to="/dashboard" className={linkClass}>
                Dashboard
              </NavLink>
              <NavLink to="/employees" className={linkClass}>
                Employees
              </NavLink>
              <NavLink to="/attendance" className={linkClass}>
                Attendance
              </NavLink>
            </>
          )}

          <button
            onClick={logout}
            className="ml-3 px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  )
}
