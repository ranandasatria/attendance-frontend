import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'))
  const navigate = useNavigate()

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-2xl font-bold">
          Welcome, {user.email} 🙌
        </h1>
        {/* <p className="text-indigo-100 mt-1">
          Here’s what you can do today
        </p> */}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {user.role === 'EMPLOYEE' && (
          <>
            <ActionCard
              title="Check In"
              desc="Submit today attendance"
              color="indigo"
              onClick={() => navigate('/check-in')}
            />
            <ActionCard
              title="My Attendance"
              desc="View your history"
              color="emerald"
              onClick={() => navigate('/my-attendance')}
            />
          </>
        )}

        {user.role === 'HR' && (
          <>
            <ActionCard
              title="Employees"
              desc="Manage workforce"
              color="indigo"
              onClick={() => navigate('/employees')}
            />
            <ActionCard
              title="Attendance"
              desc="View all attendance"
              color="emerald"
              onClick={() => navigate('/attendance')}
            />
          </>
        )}
      </div>
    </div>
  )
}

function ActionCard({ title, desc, color, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer bg-${color}-50 border border-${color}-200 rounded-2xl p-6 hover:shadow-lg transition`}
    >
      <h2 className={`text-${color}-700 font-semibold text-lg`}>
        {title}
      </h2>
      <p className="text-slate-500 mt-1">{desc}</p>
    </div>
  )
}
