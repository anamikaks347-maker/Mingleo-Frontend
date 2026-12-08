
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
    FaPlusCircle,
    FaTasks,
    FaCalendarCheck,
    FaUser,
    FaSignOutAlt,
    FaUsers,
    FaChair,
    FaArrowRight,
    FaLeaf,
    FaHeart
} from 'react-icons/fa'
import commonAPI from '../services/api'

function OrganizerDashboard() {

    const navigate = useNavigate()

    let user = {}

    try {
        user = JSON.parse(localStorage.getItem('user') || '{}')
    } catch (error) {
        user = {}
    }

    const token = localStorage.getItem('token')

    const [activities, setActivities] = useState([])
    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)

    const reqHeader = {
        Authorization: `Bearer ${token}`
    }

    // Get Organizer Dashboard Data
    const getDashboardData = async () => {
        try {
            const [activityResult, bookingResult] = await Promise.all([
                commonAPI.get('/organizer/activities', {
                    headers: reqHeader
                }),
                commonAPI.get('/organizer/bookings', {
                    headers: reqHeader
                })
            ])

            setActivities(
                Array.isArray(activityResult.data) ? activityResult.data : []
            )

            setBookings(
                Array.isArray(bookingResult.data) ? bookingResult.data : []
            )

        } catch (error) {
            console.log('Dashboard Error:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getDashboardData()
    }, [])

    // Statistics
    const totalActivities = activities.length

    const totalBookings = bookings.length

    const totalParticipants = bookings
        .filter(booking => booking.status !== 'cancelled')
        .reduce((total, booking) => {
            return total + Number(booking.numberOfPeople || 0)
        }, 0)

    const availableSlots = activities.reduce((total, activity) => {
        return total + Number(activity.capacity || 0)
    }, 0)

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/auth')
    }

    const statistics = [
        {
            title: 'Total Activities',
            value: totalActivities,
            icon: FaTasks,
            color: '#C76532',
            bg: '#F8E5D9'
        },
        {
            title: 'Total Bookings',
            value: totalBookings,
            icon: FaCalendarCheck,
            color: '#71805B',
            bg: '#E8EDDF'
        },
        {
            title: 'Total Participants',
            value: totalParticipants,
            icon: FaUsers,
            color: '#806B55',
            bg: '#EDE7DE'
        },
        {
            title: 'Available Slots',
            value: availableSlots,
            icon: FaChair,
            color: '#B77A36',
            bg: '#F5EBD9'
        }
    ]

    const managementCards = [
        {
            title: 'Add Activity',
            description: 'Create and publish exciting new activities for the Mingleo community.',
            path: '/organizer/add-activity',
            icon: FaPlusCircle,
            color: '#C76532',
            bg: '#F8E5D9',
            label: 'CREATE EXPERIENCE'
        },
        {
            title: 'Manage Activities',
            description: 'View, edit and manage all the activities you have published.',
            path: '/organizer/manage-activities',
            icon: FaTasks,
            color: '#71805B',
            bg: '#E8EDDF',
            label: 'YOUR ACTIVITIES'
        },
        {
            title: 'View Bookings',
            description: 'Check participant details and keep track of your bookings.',
            path: '/organizer/bookings',
            icon: FaCalendarCheck,
            color: '#806B55',
            bg: '#EDE7DE',
            label: 'PARTICIPANTS'
        },
        {
            title: 'My Profile',
            description: 'View and update your organizer information and specialization.',
            path: '/organizer/profile',
            icon: FaUser,
            color: '#B77A36',
            bg: '#F5EBD9',
            label: 'YOUR ACCOUNT'
        }
    ]

    return (

        <div className="min-h-screen bg-[#F7F0E5]">

            
{/* Organizer Dashboard Header */}
<header className="bg-[#F7F0E5] px-5 py-5 md:px-10">
  <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#C76532]"></span>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76532]">
          Organizer Workspace
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#49352B] md:text-3xl">
        Organizer Dashboard
      </h1>

      <p className="mt-1 text-sm text-[#49352B]/65">
        Manage your activities, bookings and participants in one place.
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

                {/* Welcome Banner */}
                <section className="relative overflow-hidden rounded-[28px] bg-[#49352B] px-7 py-10 shadow-xl md:px-12 md:py-14">

                    <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-[#C76532]/20 blur-3xl"></div>

                    <div className="pointer-events-none absolute -bottom-28 right-1/3 h-64 w-64 rounded-full bg-[#A3AD87]/15 blur-3xl"></div>

                    <div className="relative z-10 max-w-2xl">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#A3AD87]/30 bg-[#A3AD87]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#C8D1B3]">
                            <FaLeaf />
                            Organizer workspace
                        </div>

                        <h2 className="text-3xl font-extrabold leading-tight text-[#F7F0E5] md:text-5xl">
                            Welcome, {user?.username || 'Organizer'}!
                            <span className="mt-2 block text-[#E28B5C]">
                                Let's create something memorable.
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-[#F7F0E5]/70 md:text-base">
                            Manage your activities, connect with participants and grow your experiences with the Mingleo community.
                        </p>

                        <Link
                            to="/organizer/add-activity"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C76532] px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#A94E27]"
                        >
                            <FaPlusCircle />
                            Create New Activity
                            <FaArrowRight />
                        </Link>

                    </div>

                    <div className="pointer-events-none absolute bottom-8 right-10 hidden text-8xl text-[#A3AD87]/20 lg:block">
                        <FaHeart />
                    </div>

                </section>


                {/* Business Overview */}
                <section className="mt-14">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#C76532]">
                        YOUR PERFORMANCE
                    </p>

                    <h2 className="mt-3 text-3xl font-extrabold text-[#49352B]">
                        Business Overview
                    </h2>

                    <p className="mt-2 text-sm text-[#49352B]/65">
                        A quick look at your activities and participants.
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
                        MANAGE YOUR BUSINESS
                    </p>

                    <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                        <div>
                            <h2 className="text-3xl font-extrabold text-[#49352B]">
                                Your Workspace
                            </h2>

                            <p className="mt-2 text-sm text-[#49352B]/65">
                                Everything you need to manage your activities.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-[#71805B]">
                            Create · Manage · Grow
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

                                        <span className="text-sm font-bold text-[#49352B]">
                                            Open section
                                        </span>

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
                        Great experiences begin with you.
                    </h3>

                    <p className="mt-2 text-sm text-[#49352B]/70">
                        Keep creating opportunities for people to connect, relax and enjoy.
                    </p>

                </section>

            </main>

        </div>

    )

}

export default OrganizerDashboard
