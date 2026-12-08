
import { useEffect, useState } from 'react'
import {
    FaCalendarCheck,
    FaUsers,
    FaMapMarkerAlt,
    FaEnvelope,
    FaRupeeSign,
    FaClipboardList
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function ViewBookings() {

    const [bookings, setBookings] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    const getBookings = async () => {
        try {
            setLoading(true)
            setError('')

            const token = localStorage.getItem('token')

            const response = await commonAPI.get('/organizer/bookings', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            const data = response.data

            // Handle different API response formats
            const bookingList = Array.isArray(data)
                ? data
                : Array.isArray(data.bookings)
                    ? data.bookings
                    : Array.isArray(data.organizerBookings)
                        ? data.organizerBookings
                        : Array.isArray(data.data)
                            ? data.data
                            : []

            setBookings(bookingList)

        } catch (error) {
            console.log('Booking Fetch Error:', error)
            setError(
                error.response?.data?.msg ||
                error.response?.data?.message ||
                'Unable to load bookings. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getBookings()
    }, [])

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="relative mb-8 overflow-hidden rounded-[26px] bg-[#49352B] px-7 py-9 shadow-lg">

                    <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                                Organizer Workspace
                            </p>

                            <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                                Activity Bookings
                            </h1>

                            <p className="mt-2 text-sm text-[#F7F0E5]/65">
                                View and monitor bookings made for your activities.
                            </p>
                        </div>

                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C76532] text-3xl text-white">
                            <FaCalendarCheck />
                        </div>

                    </div>

                </div>


                {/* Booking Count */}
                <div className="mb-6 flex items-center justify-between rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">

                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-xl text-[#66744F]">
                            <FaClipboardList />
                        </div>

                        <div>
                            <p className="text-sm font-semibold text-[#49352B]/60">
                                Total Bookings
                            </p>

                            <p className="text-2xl font-extrabold text-[#49352B]">
                                {bookings.length}
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={getBookings}
                        disabled={loading}
                        className="rounded-xl bg-[#49352B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C76532] disabled:opacity-50"
                    >
                        Refresh
                    </button>

                </div>


                {/* Loading */}
                {loading && (
                    <div className="rounded-2xl bg-white py-16 text-center shadow-sm">

                        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>

                        <p className="font-semibold text-[#49352B]">
                            Loading bookings...
                        </p>

                    </div>
                )}


                {/* Error */}
                {!loading && error && (
                    <div className="rounded-2xl bg-red-50 p-6 text-center text-sm font-semibold text-red-700">
                        {error}
                    </div>
                )}


                {/* Bookings Table */}
                {!loading && !error && bookings.length > 0 && (

                    <div className="overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white shadow-sm">

                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[850px] text-left">

                                <thead className="bg-[#49352B] text-[#F7F0E5]">

                                    <tr>
                                        <th className="px-5 py-4 text-sm font-bold">Activity</th>
                                        <th className="px-5 py-4 text-sm font-bold">User</th>
                                        <th className="px-5 py-4 text-sm font-bold">Email</th>
                                        <th className="px-5 py-4 text-sm font-bold">People</th>
                                        <th className="px-5 py-4 text-sm font-bold">Amount</th>
                                        <th className="px-5 py-4 text-sm font-bold">Status</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {bookings.map((booking, index) => (

                                        <tr
                                            key={booking._id}
                                            className={`border-b border-[#49352B]/10 transition hover:bg-[#A3AD87]/10 ${
                                                index % 2 === 0 ? 'bg-white' : 'bg-[#F7F0E5]/40'
                                            }`}
                                        >

                                            <td className="px-5 py-5">
                                                <p className="font-bold text-[#49352B]">
                                                    {booking.activityId?.title || 'Activity unavailable'}
                                                </p>
                                            </td>

                                            <td className="px-5 py-5">
                                                <p className="font-semibold text-[#49352B]">
                                                    {booking.userId?.username || 'User unavailable'}
                                                </p>
                                            </td>

                                            <td className="px-5 py-5 text-sm text-[#49352B]/65">
                                                {booking.userId?.email || 'Email unavailable'}
                                            </td>

                                            <td className="px-5 py-5">
                                                <span className="inline-flex items-center gap-2 font-semibold text-[#49352B]">
                                                    <FaUsers className="text-[#A3AD87]" />
                                                    {booking.numberOfPeople ?? 0}
                                                </span>
                                            </td>

                                            <td className="px-5 py-5 font-bold text-[#49352B]">
                                                ₹{booking.totalAmount ?? 0}
                                            </td>

                                            <td className="px-5 py-5">
                                                <span className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                                                    booking.status === 'confirmed'
                                                        ? 'bg-[#A3AD87]/30 text-[#49352B]'
                                                        : booking.status === 'cancelled'
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-orange-100 text-[#C76532]'
                                                }`}>
                                                    {booking.status || 'pending'}
                                                </span>
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}


                {/* Empty State */}
                {!loading && !error && bookings.length === 0 && (

                    <div className="rounded-[26px] border border-[#49352B]/10 bg-white px-6 py-16 text-center shadow-sm">

                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/20 text-3xl text-[#66744F]">
                            <FaCalendarCheck />
                        </div>

                        <h2 className="mt-6 text-xl font-extrabold text-[#49352B]">
                            No Bookings Found
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
                            Bookings made for your activities will appear here.
                        </p>

                    </div>

                )}

            </div>

        </div>
    )
}

export default ViewBookings
