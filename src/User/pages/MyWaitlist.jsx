
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FaClipboardList,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaUsers,
  FaClock,
  FaTimesCircle,
  FaCheckCircle,
  FaHourglassHalf,
  FaTicketAlt
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function MyWaitlist() {
  const [waitlists, setWaitlists] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedItem, setSelectedItem] = useState(null)
  const [popup, setPopup] = useState(null)
  const [cancelling, setCancelling] = useState(false)

  // Get My Waitlist
  const getMyWaitlist = async () => {
    try {
      setLoading(true)

      const token = localStorage.getItem('token')

      const response = await commonAPI.get('/my-waitlist', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = response.data

      setWaitlists(
        Array.isArray(data)
          ? data
          : Array.isArray(data.waitlists)
            ? data.waitlists
            : Array.isArray(data.data)
              ? data.data
              : []
      )

    } catch (error) {
      console.log(error)
      setPopup({
        type: 'error',
        message: 'Unable to load your waitlist. Please try again.'
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getMyWaitlist()
  }, [])

  // Cancel Waitlist
  const handleCancel = async () => {
    if (!selectedItem) return

    try {
      setCancelling(true)

      const token = localStorage.getItem('token')

      const response = await commonAPI.put(
        `/waitlist/cancel/${selectedItem._id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setWaitlists((previous) =>
        previous.map((item) =>
          item._id === selectedItem._id
            ? { ...item, status: 'cancelled' }
            : item
        )
      )

      setSelectedItem(null)

      setPopup({
        type: 'success',
        message:
          typeof response.data === 'string'
            ? response.data
            : response.data?.message || 'Your waitlist has been cancelled successfully.'
      })

    } catch (error) {
      console.log(error)

      setSelectedItem(null)

      setPopup({
        type: 'error',
        message:
          error.response?.data?.message ||
          (typeof error.response?.data === 'string'
            ? error.response.data
            : 'Failed to cancel waitlist. Please try again.')
      })

    } finally {
      setCancelling(false)
    }
  }

  const formatDate = (date) => {
    if (!date) return 'Not Available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return 'Not Available'

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  }

  const getStatusStyle = (status) => {
    if (status === 'waiting') {
      return 'bg-orange-100 text-[#C76532]'
    }

    if (status === 'cancelled') {
      return 'bg-red-100 text-red-700'
    }

    if (status === 'confirmed') {
      return 'bg-[#A3AD87]/30 text-[#49352B]'
    }

    return 'bg-gray-100 text-gray-600'
  }

  const getStatusIcon = (status) => {
    if (status === 'waiting') return <FaHourglassHalf />
    if (status === 'cancelled') return <FaTimesCircle />
    if (status === 'confirmed') return <FaCheckCircle />
    return <FaClipboardList />
  }

  const activeCount = waitlists.filter(
    (item) => item.status === 'waiting'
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
                My Waitlist
              </h1>

              <p className="mt-2 text-sm text-[#F7F0E5]/70">
                Keep track of activities you're waiting to join.
              </p>
            </div>

            <div className="hidden h-16 w-16 items-center justify-center rounded-2xl bg-[#C76532] text-3xl text-white sm:flex">
              <FaClipboardList />
            </div>

          </div>
        </div>

        {/* Summary */}
        <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

          <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-xl text-[#66744F]">
              <FaTicketAlt />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#49352B]/60">
                Total Waitlist
              </p>
              <p className="text-2xl font-extrabold text-[#49352B]">
                {waitlists.length}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#C76532]/10 text-xl text-[#C76532]">
              <FaHourglassHalf />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#49352B]/60">
                Currently Waiting
              </p>
              <p className="text-2xl font-extrabold text-[#49352B]">
                {activeCount}
              </p>
            </div>
          </div>

        </div>

        {/* Loading */}
        {loading && (
          <div className="rounded-2xl bg-white py-16 text-center shadow-sm">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>

            <p className="font-semibold text-[#49352B]">
              Loading your waitlist...
            </p>
          </div>
        )}

        {/* Waitlist Cards */}
        {!loading && waitlists.length > 0 && (

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {waitlists.map((item) => (

              <div
                key={item._id}
                className="overflow-hidden rounded-[22px] border border-[#49352B]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="h-2 bg-[#C76532]"></div>

                <div className="p-6">

                  <div className="mb-4 flex items-start justify-between gap-3">

                    <div>
                      <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#C76532]">
                        Waitlisted Activity
                      </p>

                      <h2 className="text-xl font-extrabold text-[#49352B]">
                        {item.activityId?.title || 'Activity Details Unavailable'}
                      </h2>
                    </div>

                    <FaTicketAlt className="mt-1 shrink-0 text-xl text-[#A3AD87]" />

                  </div>

                  {/* Status */}
                  <div className="mb-5">
                    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(item.status)}`}>
                      {getStatusIcon(item.status)}
                      {item.status || 'waiting'}
                    </span>
                  </div>

                  <div className="space-y-4 rounded-xl bg-[#F7F0E5] p-4">

                    {item.activityId?.category && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaClipboardList className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {item.activityId.category}
                        </span>
                      </div>
                    )}

                    {item.activityId?.location && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaMapMarkerAlt className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {item.activityId.location}
                          {item.activityId.district
                            ? `, ${item.activityId.district}`
                            : ''}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 text-sm">
                      <FaCalendarAlt className="text-[#C76532]" />
                      <span className="text-[#49352B]/75">
                        {formatDate(item.activityId?.date)}
                      </span>
                    </div>

                    {item.activityId?.time && (
                      <div className="flex items-center gap-3 text-sm">
                        <FaClock className="text-[#C76532]" />
                        <span className="text-[#49352B]/75">
                          {item.activityId.time}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-3 text-sm">
                      <FaUsers className="text-[#C76532]" />
                      <span className="text-[#49352B]/75">
                        Number of People: {item.numberOfPeople}
                      </span>
                    </div>

                  </div>

                  {item.status === 'waiting' && (
                    <button
                      onClick={() => {
                        setSelectedItem(item)
                        setPopup({ type: 'confirm' })
                      }}
                      className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <FaTimesCircle />
                      Cancel Waitlist
                    </button>
                  )}

                  {item.status === 'cancelled' && (
                    <div className="mt-5 rounded-xl bg-gray-100 px-4 py-3 text-center text-sm font-semibold text-gray-500">
                      This waitlist has been cancelled.
                    </div>
                  )}

                </div>
              </div>

            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && waitlists.length === 0 && (
          <div className="rounded-[26px] border border-[#49352B]/10 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/20 text-3xl text-[#66744F]">
              <FaClipboardList />
            </div>

            <h2 className="mt-6 text-xl font-extrabold text-[#49352B]">
              No Waitlist Activities Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
              You haven't joined any activity waitlists yet. Explore activities and join a waitlist when your preferred activity is full.
            </p>

            <Link
              to="/activities"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#C76532] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#49352B]"
            >
              <FaTicketAlt />
              Explore Activities
            </Link>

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
                  Cancel Waitlist?
                </h2>

                <p className="mb-6 text-sm leading-6 text-[#49352B]/70">
                  Are you sure you want to cancel your waitlist for
                  <strong> {selectedItem?.activityId?.title || 'this activity'}</strong>?
                </p>

                <div className="flex justify-center gap-3">

                  <button
                    onClick={() => {
                      setPopup(null)
                      setSelectedItem(null)
                    }}
                    disabled={cancelling}
                    className="rounded-xl border border-[#49352B]/20 px-6 py-2.5 font-semibold text-[#49352B] hover:bg-white disabled:opacity-50"
                  >
                    Keep Waitlist
                  </button>

                  <button
                    onClick={handleCancel}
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

export default MyWaitlist
