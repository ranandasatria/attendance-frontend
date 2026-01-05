

# Attendance Management System – Frontend

A modern, responsive frontend built with **React + Vite + Tailwind CSS** for the Attendance Employee Management API. Features role-based UI with clean, product-grade design inspired by modern SaaS tools.

## Preview

![App Preview](src/preview/home.png)
![App Preview](src/preview/hrdashboard.png)
![App Preview](src/preview/checkin.png)
![App Preview](src/preview/myattendance.png)
![App Preview](src/preview/allattendance.png)

## Features

- JWT-based authentication (Login & Register)
- Role-based navigation and access control
- **Employee**: Check-in with photo, view attendance history
- **HR**: Manage employees (inline CRUD), view all attendance
- Toast notifications and protected routes

## Tech Stack

- React + Vite
- Tailwind CSS
- React Router DOM
- Axios

## Installation & Setup

#### 1. Clone and install
```bash
git clone https://github.com/ranandasatria/attendance-frontend.git
cd attendance-frontend
npm install
```

#### 2. Create `.env` file
```env
VITE_API_BASE_URL=http://localhost:3000
```

#### 3. Run
```bash
# Development
npm run dev

# Production build
npm run build
npm run preview
```

Application runs on **http://localhost:5173**

## Project Structure

```
src/
├── api/axios.js              # Axios config & interceptors
├── attendance/               # Check-in & attendance views
├── auth/                     # Login & Register
├── components/               # Layout, Navbar, Toast, ProtectedRoute
├── employees/                # Employee management (HR)
├── pages/                    # Dashboard & Home
└── App.jsx                   # Route configuration
```

## Application Routes

| Path | Access | Description |
|------|--------|-------------|
| `/home` | Public | Landing page |
| `/login` | Public | User login |
| `/register` | Public | User registration |
| `/dashboard` | Protected (EMPLOYEE/HR)| Role-based dashboard |
| `/check-in` | Protected (EMPLOYEE/HR) | Check-in with photo |
| `/my-attendance` | Protected (EMPLOYEE/HR) | View own attendance |
| `/attendance` | Protected (HR) | All attendance records |
| `/employees` | Protected (HR) | Employee management |

## API Integration

This frontend connects to the NestJS backend API:

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/login` | Login |
| POST | `/auth/register` | Register |
| POST | `/attendance/check-in` | Check-in with photo |
| GET | `/attendance` | Get all attendance records |
| GET | `/attendance/my-attendance` | Get own attendance records |
| GET | `/employees` | Get employees |
| POST | `/employees` | Create employee |
| PATCH | `/employees/:id` | Update employee |
| DELETE | `/employees/:id` | Delete employee |

JWT token is stored in `localStorage` and automatically attached to requests via Axios interceptor.

## User Roles & Access

**EMPLOYEE:**
- Dashboard
- Check-in (with photo upload)
- My Attendance (card-based view)

**HR:**
- Dashboard
- Employee Management (inline table editing)
- All Attendance (table view with photos)

## Key Design Decisions

**1. Inline CRUD** - Employees can be edited directly in table rows for better UX

**2. Card-Based Attendance** - Attendance history shown as cards instead of tables for better readability

**3. Simple State Management** - React hooks only, no Redux (keeps code simple)

**4. localStorage for JWT** - Simple implementation, suitable for internal tool

**5. No Pagination** - Simple MVP implementation
   - Trade-off: Performance issues with large datasets

## Future Improvements

- [ ] Search and filtering
- [ ] Pagination for large datasets
- [ ] Reusable component library
- [ ] Better mobile responsiveness

## License

MIT License.

---