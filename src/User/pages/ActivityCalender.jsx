
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    FaCalendarAlt,
    FaChevronLeft,
    FaChevronRight,
    FaMapMarkerAlt,
    FaClock,
    FaTicketAlt,
    FaLeaf,
    FaRegCalendarCheck,
    FaArrowRight
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function ActivityCalendar() {

    const [activities, setActivities] = useState([])
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())
    const [loading, setLoading] = useState(true)

    // Get All Activities
    const getActivities = async () => {
        try {
            const response = await commonAPI.get('/activities')

            const data = Array.isArray(response.data)
                ? response.data
                : response.data.activities || []

            setActivities(data)

        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getActivities()
    }, [])

    // Date Format
    const getDateKey = (date) => {
        const d = new Date(date)

        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    }

    const selectedDateKey = getDateKey(selectedDate)
    const todayKey = getDateKey(new Date())

    // Month Navigation
    const changeMonth = (value) => {
        setCurrentDate(new Date(
            currentDate.getFullYear(),
            currentDate.getMonth() + value,
            1
        ))
    }

    // Calendar Dates
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()

    const firstDay = new Date(year, month, 1).getDay()
    const daysInMonth = new Date(year, month + 1, 0).getDate()

    const calendarDays = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
    ]

    // Activities on Selected Date
    const selectedActivities = activities.filter(
        activity => getDateKey(activity.date) === selectedDateKey
    )

    // Activity count for selected date
    const getActivityCount = (dateKey) => {
        return activities.filter(
            activity => getDateKey(activity.date) === dateKey
        ).length
    }

    const monthName = currentDate.toLocaleString('en-US', {
        month: 'long',
        year: 'numeric'
    })

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <section className="mb-8 overflow-hidden rounded-[28px] bg-[#49352B] px-7 py-9 shadow-lg md:px-10 md:py-11">

                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">

                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A3AD87]/30 bg-[#A3AD87]/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#D1D9C2]">
                                <FaLeaf />
                                Discover Kerala Experiences
                            </div>

                            <h1 className="text-3xl font-extrabold text-[#F7F0E5] md:text-4xl">
                                Kerala Activity Calendar
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-[#F7F0E5]/70 md:text-base">
                                Find something exciting to do. Explore activities and plan your experiences around your preferred date.
                            </p>
                        </div>

                        <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#C76532] text-4xl text-white sm:flex">
                            <FaCalendarAlt />
                        </div>

                    </div>

                </section>


                {/* Calendar Section */}
                <section className="rounded-[26px] border border-[#49352B]/10 bg-white p-5 shadow-sm sm:p-8">

                    {/* Calendar Header */}
                    <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#C76532]">
                                Plan Your Experience
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold text-[#49352B]">
                                {monthName}
                            </h2>
                        </div>

                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => changeMonth(-1)}
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#49352B]/10 bg-[#F7F0E5] text-[#49352B] transition hover:bg-[#49352B] hover:text-white"
                                aria-label="Previous month"
                            >
                                <FaChevronLeft />
                            </button>

                            <button
                                onClick={() => {
                                    const today = new Date()
                                    setCurrentDate(today)
                                    setSelectedDate(today)
                                }}
                                className="rounded-xl bg-[#A3AD87]/30 px-4 py-3 text-sm font-bold text-[#49352B] transition hover:bg-[#A3AD87]/50"
                            >
                                Today
                            </button>

                            <button
                                onClick={() => changeMonth(1)}
                                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#49352B]/10 bg-[#F7F0E5] text-[#49352B] transition hover:bg-[#49352B] hover:text-white"
                                aria-label="Next month"
                            >
                                <FaChevronRight />
                            </button>

                        </div>

                    </div>


                    {/* Week Days */}
                    <div className="grid grid-cols-7 gap-2 text-center">

                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div
                                key={day}
                                className="py-3 text-xs font-extrabold uppercase tracking-wide text-[#49352B]/55 sm:text-sm"
                            >
                                {day}
                            </div>
                        ))}


                        {/* Calendar Dates */}
                        {calendarDays.map((day, index) => {

                            const date = day
                                ? new Date(year, month, day)
                                : null

                            const dateKey = date ? getDateKey(date) : ''

                            const activityCount = date
                                ? getActivityCount(dateKey)
                                : 0

                            const isSelected = dateKey === selectedDateKey
                            const isToday = dateKey === todayKey

                            return (
                                <button
                                    key={index}
                                    disabled={!day}
                                    onClick={() => setSelectedDate(date)}
                                    className={`
                                        relative flex min-h-[65px] flex-col items-center justify-center rounded-xl p-2 text-sm font-bold transition duration-200 sm:min-h-[85px]
                                        ${!day ? 'invisible' : ''}
                                        ${isSelected
                                            ? 'bg-[#C76532] text-white shadow-md'
                                            : isToday
                                                ? 'border-2 border-[#A3AD87] bg-[#A3AD87]/20 text-[#49352B]'
                                                : 'bg-[#F7F0E5] text-[#49352B] hover:bg-[#A3AD87]/30'
                                        }
                                    `}
                                >

                                    <span>{day}</span>

                                    {activityCount > 0 && (
                                        <div className="mt-1 flex items-center gap-1">
                                            <span className={`h-2 w-2 rounded-full ${isSelected ? 'bg-white' : 'bg-[#C76532]'}`}></span>

                                            <span className={`hidden text-[10px] sm:inline ${isSelected ? 'text-white' : 'text-[#C76532]'}`}>
                                                {activityCount}
                                            </span>
                                        </div>
                                    )}

                                </button>
                            )
                        })}

                    </div>


                    {/* Calendar Legend */}
                    <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-[#49352B]/10 pt-5">

                        <div className="flex items-center gap-2 text-xs font-medium text-[#49352B]/70">
                            <span className="h-3 w-3 rounded-full bg-[#C76532]"></span>
                            Activity Available
                        </div>

                        <div className="flex items-center gap-2 text-xs font-medium text-[#49352B]/70">
                            <span className="h-3 w-3 rounded-full border-2 border-[#A3AD87] bg-[#A3AD87]/30"></span>
                            Today
                        </div>

                        <div className="flex items-center gap-2 text-xs font-medium text-[#49352B]/70">
                            <span className="h-3 w-3 rounded-full bg-[#C76532]"></span>
                            <span className="rounded bg-[#C76532] px-2 py-1 text-white">
                                Selected
                            </span>
                        </div>

                    </div>

                </section>


                {/* Selected Date Activities */}
                <section className="mt-10">

                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <p className="text-xs font-extrabold uppercase tracking-[2px] text-[#C76532]">
                                Your Selected Date
                            </p>

                            <h2 className="mt-2 text-2xl font-extrabold text-[#49352B] md:text-3xl">
                                Activities on {selectedDate.toLocaleDateString('en-IN', {
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric'
                                })}
                            </h2>

                            <p className="mt-2 text-sm text-[#49352B]/60">
                                {selectedActivities.length} activities available on this date.
                            </p>
                        </div>

                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A3AD87]/30 text-xl text-[#49352B]">
                            <FaRegCalendarCheck />
                        </div>

                    </div>


                    {loading ? (

                        <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
                            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>
                            <p className="font-semibold text-[#49352B]">
                                Loading activities...
                            </p>
                        </div>

                    ) : selectedActivities.length > 0 ? (

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

                            {selectedActivities.map(activity => (

                                <div
                                    key={activity._id}
                                    className="group rounded-2xl border border-[#49352B]/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="mb-5 flex items-start justify-between gap-3">

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8E5D9] text-xl text-[#C76532]">
                                            <FaTicketAlt />
                                        </div>

                                        <span className="rounded-full bg-[#A3AD87]/25 px-3 py-1.5 text-[11px] font-bold text-[#49352B]">
                                            {activity.category || 'Activity'}
                                        </span>

                                    </div>

                                    <h3 className="text-xl font-extrabold text-[#49352B] transition group-hover:text-[#C76532]">
                                        {activity.title}
                                    </h3>

                                    <div className="mt-5 space-y-3">

                                        <p className="flex items-start gap-3 text-sm text-[#49352B]/70">
                                            <FaMapMarkerAlt className="mt-1 shrink-0 text-[#C76532]" />
                                            {activity.location}{activity.district ? `, ${activity.district}` : ''}
                                        </p>

                                        <p className="flex items-center gap-3 text-sm text-[#49352B]/70">
                                            <FaClock className="text-[#C76532]" />
                                            {activity.time}
                                        </p>

                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-[#49352B]/10 pt-5">

                                        <div>
                                            <p className="text-xs text-[#49352B]/50">
                                                Activity Price
                                            </p>

                                            <p className="mt-1 text-xl font-extrabold text-[#C76532]">
                                                ₹{activity.price}
                                            </p>
                                        </div>

                                        <Link
                                            to={`/activities?activityId=${activity._id}`}
                                            className="inline-flex items-center gap-2 rounded-xl bg-[#49352B] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#C76532]"
                                        >
                                            View Details
                                            <FaArrowRight />
                                        </Link>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-[26px] border border-[#49352B]/10 bg-white px-6 py-14 text-center shadow-sm">

                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/25 text-3xl text-[#71805B]">
                                <FaCalendarAlt />
                            </div>

                            <h3 className="mt-6 text-xl font-extrabold text-[#49352B]">
                                No Activities Scheduled
                            </h3>

                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
                                There are no activities scheduled for this date. Try selecting another date or explore all available experiences.
                            </p>

                            <Link
                                to="/activities"
                                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C76532] px-6 py-3 font-bold text-white transition hover:bg-[#49352B]"
                            >
                                Explore Activities
                                <FaArrowRight />
                            </Link>

                        </div>

                    )}

                </section>

            </div>

        </div>
    )
}

export default ActivityCalendar
