
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    FaUsers,
    FaUserTie,
    FaCalendarAlt,
    FaClipboardList,
    FaSignOutAlt,
    FaUserClock,
    FaArrowRight,
    FaLeaf,
    FaShieldAlt,
    FaHeart
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalOrganizers: 0,
        totalActivities: 0,
        totalBookings: 0
    })

    const [pendingCount, setPendingCount] = useState(0)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getDashboard()
        getPendingOrganizers()
    }, [])

    // Get Dashboard Details
    const getDashboard = async () => {
        try {
            const token = localStorage.getItem('token')

            const response = await commonAPI.get('/admin/dashboard', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setDashboard(response.data)

        } catch (error) {
            console.log('Dashboard Error:', error)
        } finally {
            setLoading(false)
        }
    }

    // Get Pending Organizer Count
    const getPendingOrganizers = async () => {
        try {
            const token = localStorage.getItem('token')

            const response = await commonAPI.get('/admin/organizers/pending', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setPendingCount(
                Array.isArray(response.data) ? response.data.length : 0
            )

        } catch (error) {
            console.log('Pending Organizers Error:', error)
        }
    }

    // Logout
    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/auth'
    }

    const statistics = [
        {
            title: 'Total Users',
            value: dashboard.totalUsers,
            icon: FaUsers,
            color: '#C76532',
            bg: '#F8E5D9'
        },
        {
            title: 'Total Organizers',
            value: dashboard.totalOrganizers,
            icon: FaUserTie,
            color: '#71805B',
            bg: '#E8EDDF'
        },
        {
            title: 'Total Activities',
            value: dashboard.totalActivities,
            icon: FaCalendarAlt,
            color: '#B77A36',
            bg: '#F5EBD9'
        },
        {
            title: 'Total Bookings',
            value: dashboard.totalBookings,
            icon: FaClipboardList,
            color: '#806B55',
            bg: '#EDE7DE'
        }
    ]

    const managementCards = [
        {
            title: 'Pending Organizers',
            description: 'Review organizer registration requests and approve eligible accounts.',
            path: '/admin/pending-organizers',
            icon: FaUserClock,
            color: '#C76532',
            bg: '#F8E5D9',
            label: 'APPROVALS',
            showCount: true
        },
        {
            title: 'Manage Users',
            description: 'View registered users and manage their platform accounts.',
            path: '/admin/users',
            icon: FaUsers,
            color: '#71805B',
            bg: '#E8EDDF',
            label: 'USER MANAGEMENT'
        },
        {
            title: 'Manage Organizers',
            description: 'View verified organizers and manage their accounts.',
            path: '/admin/organizers',
            icon: FaUserTie,
            color: '#806B55',
            bg: '#EDE7DE',
            label: 'ORGANIZER MANAGEMENT'
        },
        {
            title: 'Manage Activities',
            description: 'Monitor and manage all activities published on Mingleo.',
            path: '/admin/activities',
            icon: FaCalendarAlt,
            color: '#B77A36',
            bg: '#F5EBD9',
            label: 'ACTIVITY MANAGEMENT'
        }
    ]

    return (

        <div className="min-h-screen bg-[#F7F0E5]">

          
{/* Admin Dashboard Header */}
<header className="bg-[#F7F0E5] px-5 py-5 md:px-10">
  <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#C76532]"></span>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76532]">
          Administration
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#49352B] md:text-3xl">
        Admin Dashboard
      </h1>

      <p className="mt-1 text-sm text-[#49352B]/65">
        Manage and monitor your Mingleo platform with ease.
      </p>
    </div>

    <button
      onClick={handleLogout}
      className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-[#49352B] px-5 py-3 text-sm font-semibold text-[#F7F0E5] shadow-sm transition duration-300 hover:bg-[#C76532] sm:self-center"
    >
      <FaSignOutAlt />
      Logout
    </button>

  </div>
</header>



            <main className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">

                {/* Welcome Section */}
<section className="mb-2 rounded-2xl border border-[#A3AD87]/40 bg-[#A3AD87]/20 px-6 py-7 md:px-9 md:py-8">

    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>

            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#C76532]">
                <FaShieldAlt />
                Admin Control Center
            </div>

            <h2 className="text-3xl font-extrabold text-[#49352B]">
                Welcome, Admin!
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#49352B]/70">
                Manage users, organizers and activities. Monitor your Mingleo platform from one place.
            </p>

        </div>

        <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-[#C76532] sm:flex">
            <FaShieldAlt className="text-3xl" />
        </div>

    </div>

</section>


                {/* Statistics */}
                <section className="mt-14">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#C76532]">
                        PLATFORM INSIGHTS
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-[#49352B]">
                        Platform Overview
                    </h2>

                    <p className="mt-2 text-sm text-[#49352B]/65">
                        An overview of your Mingleo platform activity.
                    </p>

                    {loading ? (

                        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {[1, 2, 3, 4].map(item => (
                                <div
                                    key={item}
                                    className="h-40 animate-pulse rounded-2xl bg-white shadow-sm"
                                />
                            ))}
                        </div>

                    ) : (

                        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                            {statistics.map(stat => {

                                const Icon = stat.icon

                                return (

                                    <div
                                        key={stat.title}
                                        className="rounded-2xl border border-[#49352B]/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                    >

                                        <div
                                            className="inline-flex rounded-2xl p-4"
                                            style={{ backgroundColor: stat.bg }}
                                        >
                                            <Icon
                                                className="text-2xl"
                                                style={{ color: stat.color }}
                                            />
                                        </div>

                                        <p className="mt-5 text-sm font-semibold text-[#49352B]/60">
                                            {stat.title}
                                        </p>

                                        <h3 className="mt-2 text-4xl font-extrabold text-[#49352B]">
                                            {stat.value}
                                        </h3>

                                    </div>

                                )

                            })}

                        </div>

                    )}

                </section>


                {/* Management Cards */}
                <section className="mt-14">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#C76532]">
                        CONTROL YOUR PLATFORM
                    </p>

                    <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                        <div>
                            <h2 className="text-3xl font-extrabold text-[#49352B]">
                                Platform Management
                            </h2>

                            <p className="mt-2 text-sm text-[#49352B]/65">
                                Select a section to manage your Mingleo platform.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-[#71805B]">
                            Monitor · Manage · Maintain
                        </p>

                    </div>


                    <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {managementCards.map((card, index) => {

                            const Icon = card.icon

                            return (

                                <Link
                                    key={card.title}
                                    to={card.path}
                                    className="group rounded-2xl border border-[#49352B]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                                >

                                    <div className="flex items-start justify-between">

                                        <div
                                            className="rounded-2xl p-4 transition duration-300 group-hover:scale-110"
                                            style={{ backgroundColor: card.bg }}
                                        >
                                            <Icon
                                                className="text-2xl"
                                                style={{ color: card.color }}
                                            />
                                        </div>

                                        <span className="text-[10px] font-extrabold text-[#49352B]/40">
                                            0{index + 1}
                                        </span>

                                    </div>

                                    <p
                                        className="mt-7 text-[10px] font-extrabold tracking-[2px]"
                                        style={{ color: card.color }}
                                    >
                                        {card.label}
                                    </p>

                                    <h3 className="mt-2 text-xl font-extrabold text-[#49352B] transition group-hover:text-[#C76532]">
                                        {card.title}
                                    </h3>

                                    <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-500">
                                        {card.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-[#49352B]/10 pt-5">

                                        {card.showCount ? (

                                            <span className="rounded-full bg-[#F7F0E5] px-3 py-1 text-xs font-bold text-[#49352B]">
                                                {pendingCount} Pending
                                            </span>

                                        ) : (

                                            <span className="text-sm font-bold text-[#49352B]">
                                                Open section
                                            </span>

                                        )}

                                        <span className="rounded-full bg-[#F7F0E5] p-2.5 text-[#C76532] transition duration-300 group-hover:bg-[#C76532] group-hover:text-white">
                                            <FaArrowRight />
                                        </span>

                                    </div>

                                </Link>

                            )

                        })}

                    </div>

                </section>


                {/* Bottom Message */}
                <section className="mt-12 rounded-2xl border border-[#A3AD87]/40 bg-[#A3AD87]/25 px-6 py-7 text-center md:px-10">

                    <FaHeart className="mx-auto text-2xl text-[#C76532]" />

                    <h3 className="mt-3 text-xl font-extrabold text-[#49352B]">
                        Building a better Mingleo community.
                    </h3>

                    <p className="mt-2 text-sm text-[#49352B]/70">
                        Every well-managed experience helps our community grow.
                    </p>

                </section>

            </main>

        </div>

    )

}

export default AdminDashboard
