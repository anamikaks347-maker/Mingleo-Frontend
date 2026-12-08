
import { Link, useNavigate } from 'react-router-dom'
import {
    FaCompass,
    FaCalendarCheck,
    FaUser,
    FaSignOutAlt,
    FaClipboardList,
    FaCalendarAlt,
    FaUsers,
    FaArrowRight,
    FaLeaf,
    FaHeart
} from 'react-icons/fa'

function UserDashboard() {

    const navigate = useNavigate()

    let user = {}

    try {
        user = JSON.parse(localStorage.getItem('user') || 'null') || {}
    } catch (error) {
        user = {}
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/auth')
    }

    const dashboardCards = [
        {
            title: 'Explore Activities',
            description: 'Discover exciting experiences and find activities that match your interests.',
            icon: FaCompass,
            path: '/activities',
            color: '#C76532',
            bg: '#F8E5D9',
            label: 'DISCOVER'
        },
        {
            title: 'My Bookings',
            description: 'View your bookings and keep track of your upcoming experiences.',
            icon: FaCalendarCheck,
            path: '/my-bookings',
            color: '#71805B',
            bg: '#E8EDDF',
            label: 'YOUR EXPERIENCES'
        },
        {
            title: 'My Waitlist',
            description: 'Check the activities you have joined through the waitlist.',
            icon: FaClipboardList,
            path: '/my-waitlist',
            color: '#B77A36',
            bg: '#F5EBD9',
            label: 'WAITLIST'
        },
        {
            title: 'Activity Calendar',
            description: 'Explore upcoming activities and plan your time.',
            icon: FaCalendarAlt,
            path: '/activity-calendar',
            color: '#657B70',
            bg: '#E3ECE7',
            label: 'PLAN AHEAD'
        },
        {
            title: 'Mingleo Community',
            description: 'Share your experiences, connect and interact with others.',
            icon: FaUsers,
            path: '/community',
            color: '#B56D56',
            bg: '#F4E5DF',
            label: 'CONNECT'
        },
        {
            title: 'My Profile',
            description: 'View your personal information and manage your profile.',
            icon: FaUser,
            path: '/profile',
            color: '#806B55',
            bg: '#EDE7DE',
            label: 'YOUR ACCOUNT'
        }
    ]

    return (

        <div className="min-h-screen bg-[#F7F0E5]">

          
{/* User Dashboard Header */}
<header className="bg-[#F7F0E5] px-5 py-5 md:px-10">
  <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-[#C76532]"></span>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C76532]">
          Your Activity Space
        </p>
      </div>

      <h1 className="text-2xl font-extrabold tracking-tight text-[#49352B] md:text-3xl">
        User Dashboard
      </h1>

      <p className="mt-1 text-sm text-[#49352B]/65">
        Discover activities, manage your bookings and enjoy new experiences.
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
                            Welcome to your space
                        </div>

                        <h2 className="text-3xl font-extrabold leading-tight text-[#F7F0E5] md:text-5xl">
                            Hello, {user?.username || 'Explorer'}!
                            <span className="mt-2 block text-[#E28B5C]">
                                Ready for something new?
                            </span>
                        </h2>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-[#F7F0E5]/70 md:text-base">
                            Discover exciting activities, explore your interests and create beautiful memories. Your next experience starts here.
                        </p>

                        <Link
                            to="/activities"
                            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#C76532] px-7 py-3.5 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#A94E27]"
                        >
                            Explore Activities
                            <FaArrowRight />
                        </Link>

                    </div>

                    <div className="pointer-events-none absolute bottom-8 right-10 hidden text-8xl text-[#A3AD87]/20 lg:block">
                        <FaHeart />
                    </div>

                </section>


                {/* Section Heading */}
                <section className="mb-8 mt-14">

                    <p className="text-xs font-extrabold uppercase tracking-[3px] text-[#C76532]">
                        YOUR MINGLEO SPACE
                    </p>

                    <div className="mt-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                        <div>
                            <h2 className="text-3xl font-extrabold text-[#49352B] md:text-4xl">
                                Your Dashboard
                            </h2>

                            <p className="mt-2 text-sm text-[#49352B]/65 md:text-base">
                                Everything you need, all in one place.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-[#71805B]">
                            Explore · Experience · Enjoy
                        </p>

                    </div>

                </section>


                {/* Dashboard Cards */}
                <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                    {dashboardCards.map((card, index) => {

                        const Icon = card.icon

                        return (

                            <Link
                                key={card.title}
                                to={card.path}
                                className="group relative overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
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

                                    <span className="text-[10px] font-extrabold tracking-wider text-[#49352B]/40">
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

                                <p className="mt-3 min-h-[48px] text-sm leading-6 text-gray-500">
                                    {card.description}
                                </p>

                                <div className="mt-6 flex items-center justify-between border-t border-[#49352B]/10 pt-5">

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

                </section>


                {/* Bottom Message */}
                <section className="mt-12 rounded-2xl border border-[#A3AD87]/40 bg-[#A3AD87]/25 px-6 py-7 text-center md:px-10">

                    <FaHeart className="mx-auto text-2xl text-[#C76532]" />

                    <h3 className="mt-3 text-xl font-extrabold text-[#49352B]">
                        Make time for what makes you happy.
                    </h3>

                    <p className="mt-2 text-sm text-[#49352B]/70">
                        Every new activity is a chance to discover something wonderful.
                    </p>

                </section>

            </main>

        </div>

    )

}

export default UserDashboard
