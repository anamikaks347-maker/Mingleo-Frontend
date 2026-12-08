
import { useEffect, useState } from 'react'
import {
  FaCalendarCheck,
  FaUsers,
  FaRupeeSign,
  FaMapMarkerAlt,
  FaClock,
  FaTicketAlt,
  FaTimesCircle,
  FaCheckCircle,
  FaHourglassHalf
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function MyBookings() {
  const [myBookings, setMyBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState(null)
  const [popup, setPopup] = useState(null)
  const [cancelling, setCancelling] = useState(false)

  const getMyBookings = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')

      const response = await commonAPI.get('/my-bookings', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = response.data

      setMyBookings(
        Array.isArray(data)
          ? data
          : Array.isArray(data.bookings)
            ? data.bookings
            : Array.isArray(data.data)
              ? data.data
              : []
      )
    } catch (error) {
      console.log(error)
      setPopup({
        type: 'error',
        message: 'Unable to load your bookings. Please try again.'
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getMyBookings()
  }, [])

  const handleCancelClick = (booking) => {
    setSelectedBooking(booking)
    setPopup({ type: 'confirm' })
  }

  const handleCancelBooking = async () => {
    if (!selectedBooking) return

    try {
      setCancelling(true)

      const token = localStorage.getItem('token')

      const response = await commonAPI.put(
        `/booking/cancel/${selectedBooking._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMyBookings((previous) =>
        previous.map((booking) =>
          booking._id === selectedBooking._id
            ? { ...booking, status: 'cancelled' }
            : booking
        )
      )

      setSelectedBooking(null)

      setPopup({
        type: 'success',
        message:
          typeof response.data === 'string'
            ? response.data
            : response.data?.message || 'Your booking has been cancelled successfully.'
      })

    } catch (error) {
      console.log(error)

      setSelectedBooking(null)

      setPopup({
        type: 'error',
        message:
          error.response?.data?.message ||
          (typeof error.response?.data === 'string'
            ? error.response.data
            : 'Cancellation Failed. Please try again.')
      })

    } finally {
      setCancelling(false)
    }
  }

  const formatDate = (date) => {
    if (!date) return null

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return null

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'confirmed':
        return 'bg-[#A3AD87]/30 text-[#49352B]'
      case 'cancelled':
        return 'bg-red-100 text-red-700'
      case 'pending':
        return 'bg-orange-100 text-[#C76532]'
      default:
        return 'bg-gray-100 text-gray-600'
    }
  }

  const getStatusIcon = (status) => {
    if (status === 'confirmed') return <FaCheckCircle />
    if (status === 'cancelled') return <FaTimesCircle />
    return <FaHourglassHalf />
  }

const activeBookings = myBookings.filter(
  (booking) =>
    booking.status !== 'cancelled' &&
    booking.activityId?.title
).length

  return (
    <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Hero */}
        <div className="relative mb-8 overflow-hidden rounded-[26px] bg-[#49352B] px-7 py-9 shadow-lg">

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>

          <div className="relative z-10 flex items-center justify-between gap-5">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                Your Activity Space
              </p>

              <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                My Bookings
              </h1>

              <p className="mt-2 text-sm text-[#F7F0E5]/70">
                Keep track of your activities and upcoming experiences.
              </p>
            </div>

            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-[#C76532] text-3xl text-white sm:flex">
              <FaTicketAlt />
            </div>

          </div>
        </div>

        {/* Booking Summary */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-xl text-[#66744F]">
              <FaCalendarCheck />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#49352B]/60">
                Total Bookings
              </p>
              <p className="text-2xl font-extrabold text-[#49352B]">
                {myBookings.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C76532]/10 text-xl text-[#C76532]">
              <FaTicketAlt />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#49352B]/60">
                Active Bookings
              </p>
              <p className="text-2xl font-extrabold text-[#49352B]">
                {activeBookings}
              </p>
            </div>
          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>
            <p className="font-semibold text-[#49352B]">
              Loading your bookings...
            </p>
          </div>
        )}

        {/* Booking Cards */}
        {!loading && myBookings.length > 0 && (

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {myBookings
  .filter((booking) => booking.activityId?.title)
  .map((booking) => (

              <div
                key={booking._id}
                className="overflow-hidden rounded-[22px] border border-[#49352B]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="h-2 bg-[#C76532]"></div>

                <div className="p-6">

                  <div className="mb-4 flex items-start justify-between gap-3">

                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#C76532]">
                        Booked Activity
                      </p>

                      <h2 className="text-xl font-extrabold text-[#49352B]">
                        {booking.activityId?.title || 'Activity Details Unavailable'}
                      </h2>
                    </div>

                    <FaTicketAlt className="mt-1 shrink-0 text-xl text-[#A3AD87]" />

                  </div>

                  {/* Status */}
                  <div className="mb-5">
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      {booking.status || 'pending'}
                    </span>
                  </div>

                  <div className="space-y-4 rounded-xl bg-[#F7F0E5] p-4">

                    {booking.activityId?.location && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaMapMarkerAlt className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {booking.activityId.location}
                          {booking.activityId.district
                            ? `, ${booking.activityId.district}`
                            : ''}
                        </span>
                      </div>
                    )}

                    {booking.activityId?.date && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaCalendarCheck className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {formatDate(booking.activityId.date) || 'Date unavailable'}
                        </span>
                      </div>
                    )}

                    {booking.activityId?.time && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaClock className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {booking.activityId.time}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 text-sm">
                      <FaUsers className="text-[#C76532]" />
                      <span className="text-[#49352B]/75">
                        Number of People: {booking.numberOfPeople}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-sm">
                      <FaRupeeSign className="text-[#C76532]" />
                      <span className="font-bold text-[#49352B]">
                        Total Amount: ₹{booking.totalAmount}
                      </span>
                    </div>

                  </div>

                  {booking.status !== 'cancelled' && (
                    <button
                      onClick={() => handleCancelClick(booking)}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <FaTimesCircle />
                      Cancel Booking
                    </button>
                  )}

                  {booking.status === 'cancelled' && (
                    <div className="mt-5 rounded-xl bg-gray-100 px-4 py-3 text-center text-sm font-semibold text-gray-500">
                      This booking has been cancelled.
                    </div>
                  )}

                </div>
              </div>

            ))}

          </div>
        )}

        {/* Empty State */}
      {!loading && myBookings.filter(
  (booking) => booking.activityId?.title
).length > 0 && (
          <div className="rounded-[26px] border border-[#49352B]/10 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/20 text-3xl text-[#66744F]">
              <FaTicketAlt />
            </div>

            <h2 className="mt-6 text-xl font-extrabold text-[#49352B]">
              No Bookings Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
              You haven't booked any activities yet. Explore exciting experiences and make your first booking!
            </p>

          </div>
        )}

      </div>

      {/* Popup */}
      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-[24px] bg-[#F7F0E5] p-7 text-center shadow-2xl">

            {popup.type === 'confirm' && (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">
                  <FaTimesCircle />
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Cancel Booking?
                </h2>

                <p className="mb-6 text-sm leading-6 text-[#49352B]/70">
                  Are you sure you want to cancel your booking for
                  <strong> {selectedBooking?.activityId?.title || 'this activity'}</strong>?
                </p>

                <div className="flex justify-center gap-3">

                  <button
                    onClick={() => {
                      setPopup(null)
                      setSelectedBooking(null)
                    }}
                    disabled={cancelling}
                    className="rounded-xl border border-[#49352B]/20 px-6 py-2.5 font-semibold text-[#49352B] hover:bg-white disabled:opacity-50"
                  >
                    Keep Booking
                  </button>

                  <button
                    onClick={handleCancelBooking}
                    disabled={cancelling}
                    className="rounded-xl bg-red-600 px-6 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
                  </button>

                </div>
              </>
            )}

            {popup.type === 'success' && (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#A3AD87]/30 text-3xl text-[#52633D]">
                  <FaCheckCircle />
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Success!
                </h2>

                <p className="mb-6 text-sm text-[#49352B]/70">
                  {popup.message}
                </p>

                <button
                  onClick={() => setPopup(null)}
                  className="rounded-xl bg-[#49352B] px-8 py-2.5 font-semibold text-white hover:bg-[#C76532]"
                >
                  OK
                </button>
              </>
            )}

            {popup.type === 'error' && (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl text-red-600">
                  <FaTimesCircle />
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Error!
                </h2>

                <p className="mb-6 text-sm text-[#49352B]/70">
                  {popup.message}
                </p>

                <button
                  onClick={() => setPopup(null)}
                  className="rounded-xl bg-[#49352B] px-8 py-2.5 font-semibold text-white hover:bg-[#C76532]"
                >
                  OK
                </button>
              </>
            )}

          </div>
        </div>
      )}

    </div>
  )
}

export default MyBookings
