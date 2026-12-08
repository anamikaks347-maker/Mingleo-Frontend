
import { Route, Routes, Link, useLocation } from 'react-router-dom'
import './App.css'

import Home from './Pages/Home'
import Pnf from './Pages/Pnf'
import Header from './components/Header'
import Footer from './components/Footer'
import Auth from './Pages/Auth'

import UserDashboard from './User/pages/UserDashboard'
import OrganizerDashboard from './Pages/OrganizerDashboard'
import AdminDashboard from './Admin/pages/AdminDashboard'

import ExploreActivities from './User/pages/ExploreActivities'
import MyBookings from './User/pages/MyBookings'
import AddActivity from './User/pages/AddActivity'
import ManageActivities from './Organizer/pages/ManageActivities'
import EditActivity from './Organizer/pages/EditActivity'
import ViewBookings from './Organizer/pages/ViewBookings'
import OrganizerProfile from './Organizer/pages/OrganizerProfile'
import UserProfile from './User/pages/UserProfile'
import MyWaitlist from './User/pages/MyWaitlist'
import ActivityCalendar from './User/pages/ActivityCalender'
import Community from './User/pages/Community'

import PaymentFailed from './Pages/PaymentFailed'
import PaymentSuccess from './Pages/PaymentSuccess'

import PendingOrganizers from './Admin/pages/PendingOrganizers'
import ManageUsers from './Admin/pages/ManageUsers'
import ManageOrganizers from './Admin/pages/ManageOrganizers'
import ManageAdminActivities from './Admin/pages/ManageAdminActivities'




// Get Dashboard Path According to Role
function getDashboardPath() {
  let user = {}

  try {
    user = JSON.parse(localStorage.getItem('user')) || {}
  } catch (error) {
    user = {}
  }

  if (user.role === 'organizer') {
    return '/organizer'
  }

  if (user.role === 'admin') {
    return '/admin'
  }

  return '/dashboard'
}

// Back To Dashboard Link
function DashboardNavigation() {
  const location = useLocation()
  const token = localStorage.getItem('token')

  const dashboardPath = getDashboardPath()

const hiddenPaths = [
    '/',
    '/auth',
    '/dashboard',
    '/organizer',
    '/admin',
    '/activities',
    '/payment-success',
    '/payment-failed'
]

  if (!token || hiddenPaths.includes(location.pathname)) {
    return null
  }

return (
    <div className="px-6 pt-4">
        <Link
            to={dashboardPath}
            className="inline-flex items-center gap-2 rounded-lg bg-[#49352B] px-5 py-2.5 font-semibold text-[#F7F0E5] shadow-sm transition hover:bg-[#C76532]"
        >
            ← Back to Dashboard
        </Link>
    </div>
)
}

function App() {

  return (
    <>
      <Header />

      <DashboardNavigation />

      <Routes>

        <Route
          path="/"
          element={
            localStorage.getItem('token')
              ? <Home />
              : <Auth />
          }
        />

        <Route path="/auth" element={<Auth />} />

        {/* Dashboards */}
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/organizer" element={<OrganizerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />

        {/* User Pages */}
        <Route path="/activities" element={<ExploreActivities />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-waitlist" element={<MyWaitlist />} />
        <Route path="/activity-calendar" element={<ActivityCalendar />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/community" element={<Community />} />

        {/* Organizer Pages */}
        <Route path="/organizer/add-activity" element={<AddActivity />} />
        <Route path="/organizer/manage-activities" element={<ManageActivities />} />
        <Route path="/organizer/edit-activity/:id" element={<EditActivity />} />
        <Route path="/organizer/bookings" element={<ViewBookings />} />
        <Route path="/organizer/profile" element={<OrganizerProfile />} />

        {/* Payment Pages */}
        <Route path="/payment-success" element={<PaymentSuccess />} />
        <Route path="/payment-failed" element={<PaymentFailed />} />

        {/* Page Not Found */}
        <Route path="*" element={<Pnf />} />


        {/* Admin Management Pages */}
<Route path="/admin/pending-organizers" element={<PendingOrganizers />} />
<Route path="/admin/users" element={<ManageUsers />} />
<Route path="/admin/organizers" element={<ManageOrganizers />} />
<Route path="/admin/activities" element={<ManageAdminActivities />} />

      </Routes>

      <Footer />
    </>
  )
}

export default App
