
import { useState, useEffect } from 'react'
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaRupeeSign,
  FaUsers,
  FaEdit,
  FaTrash,
  FaClipboardList
} from 'react-icons/fa'
import commonAPI from '../../services/api'
import { useNavigate } from 'react-router-dom'

function ManageActivities() {
  const navigate = useNavigate()

  const [activities, setActivities] = useState([])
  const [selectedActivity, setSelectedActivity] = useState(null)
  const [popup, setPopup] = useState(null)
  const [deleting, setDeleting] = useState(false)
  const [loading, setLoading] = useState(true)

  const getActivities = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')

      const response = await commonAPI.get('/organizer/activities', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = response.data

      setActivities(
        Array.isArray(data)
          ? data
          : Array.isArray(data.activities)
            ? data.activities
            : Array.isArray(data.data)
              ? data.data
              : []
      )
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getActivities()
  }, [])

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return date

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    })
  }

  const handleDeleteClick = (activity) => {
    setSelectedActivity(activity)
    setPopup({ type: 'confirm' })
  }

  const confirmDelete = async () => {
    if (!selectedActivity) return

    try {
      setDeleting(true)

      const token = localStorage.getItem('token')

      const response = await commonAPI.delete(
        `/activity/delete/${selectedActivity._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setActivities((previousActivities) =>
        previousActivities.filter(
          (activity) => activity._id !== selectedActivity._id
        )
      )

      setSelectedActivity(null)

      setPopup({
        type: 'success',
        message:
          typeof response.data === 'string'
            ? response.data
            : response.data?.message || 'Activity Deleted Successfully'
      })

    } catch (error) {
      console.log(error)

      setSelectedActivity(null)

      setPopup({
        type: 'error',
        message:
          error.response?.data?.message ||
          (typeof error.response?.data === 'string'
            ? error.response.data
            : 'Activity Delete Failed')
      })

    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

      <div className="mx-auto max-w-7xl">

        {/* Page Heading */}
        <div className="relative mb-8 overflow-hidden rounded-[26px] bg-[#49352B] px-7 py-9 shadow-lg">

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>

          <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                Organizer Workspace
              </p>

              <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                Manage Activities
              </h1>

              <p className="mt-2 text-sm text-[#F7F0E5]/70">
                View, edit and manage all your activities in one place.
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C76532] text-3xl text-white">
              <FaClipboardList />
            </div>

          </div>
        </div>

        {/* Activity Count */}
        <div className="mb-7 flex items-center justify-between rounded-2xl border border-[#49352B]/10 bg-white p-5 shadow-sm">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-xl text-[#66744F]">
              <FaClipboardList />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#49352B]/60">
                Total Activities
              </p>

              <p className="text-2xl font-extrabold text-[#49352B]">
                {activities.length}
              </p>
            </div>

          </div>

          <button
            onClick={getActivities}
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
              Loading activities...
            </p>
          </div>
        )}

        {/* Activities */}
        {!loading && activities.length > 0 && (

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

            {activities.map((activity) => (

              <div
                key={activity._id}
                className="group overflow-hidden rounded-[22px] border border-[#49352B]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="h-2 bg-[#C76532]"></div>

                <div className="p-6">

                  <div className="mb-4 flex items-start justify-between gap-3">

                    <h2 className="text-xl font-extrabold leading-snug text-[#49352B]">
                      {activity.title}
                    </h2>

                    <span className="shrink-0 rounded-full bg-[#A3AD87]/25 px-3 py-1 text-xs font-bold text-[#49352B]">
                      Activity
                    </span>

                  </div>

                  <p className="mb-5 line-clamp-3 text-sm leading-6 text-[#49352B]/65">
                    {activity.description}
                  </p>

                  <div className="mb-5 rounded-xl bg-[#F7F0E5] p-4">

                    <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#C76532]">
                      Activity Details
                    </p>

                    <div className="space-y-3 text-sm">

                      <div className="flex items-start gap-3">
                        <FaClipboardList className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Category</span>
                          <p className="text-[#49352B]/70">{activity.category}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <FaMapMarkerAlt className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Location</span>
                          <p className="text-[#49352B]/70">
                            {activity.location}, {activity.district}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <FaCalendarAlt className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Date</span>
                          <p className="text-[#49352B]/70">
                            {formatDate(activity.date)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <FaClock className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Time</span>
                          <p className="text-[#49352B]/70">{activity.time}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <FaRupeeSign className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Price</span>
                          <p className="text-[#49352B]/70">₹{activity.price}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <FaUsers className="mt-0.5 text-[#C76532]" />
                        <div>
                          <span className="font-semibold text-[#49352B]">Available Seats</span>
                          <p className="text-[#49352B]/70">{activity.capacity}</p>
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        navigate(`/organizer/edit-activity/${activity._id}`)
                      }
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#49352B] px-3 py-3 text-sm font-bold text-white transition hover:bg-[#C76532]"
                    >
                      <FaEdit />
                      Edit Activity
                    </button>

                    <button
                      onClick={() => handleDeleteClick(activity)}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </div>
              </div>

            ))}

          </div>
        )}

        {/* Empty State */}
        {!loading && activities.length === 0 && (
          <div className="rounded-[26px] border border-[#49352B]/10 bg-white px-6 py-16 text-center shadow-sm">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#A3AD87]/20 text-3xl text-[#66744F]">
              <FaClipboardList />
            </div>

            <h2 className="mt-6 text-xl font-extrabold text-[#49352B]">
              No Activities Found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#49352B]/60">
              You haven't added any activities yet. Your activities will appear here.
            </p>

            <button
              onClick={() => navigate('/organizer/add-activity')}
              className="mt-6 rounded-xl bg-[#C76532] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#49352B]"
            >
              Add New Activity
            </button>

          </div>
        )}

      </div>

      {/* Custom Popup */}
      {popup && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-[24px] bg-[#F7F0E5] p-7 text-center shadow-2xl">

            {popup.type === 'confirm' && (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-3xl">
                  ⚠️
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Delete Activity?
                </h2>

                <p className="mb-6 text-sm leading-6 text-[#49352B]/70">
                  Are you sure you want to delete
                  <strong> {selectedActivity?.title}</strong>?
                  This action cannot be undone.
                </p>

                <div className="flex justify-center gap-3">

                  <button
                    onClick={() => {
                      setPopup(null)
                      setSelectedActivity(null)
                    }}
                    disabled={deleting}
                    className="rounded-xl border border-[#49352B]/20 px-6 py-2.5 font-semibold text-[#49352B] hover:bg-white disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={confirmDelete}
                    disabled={deleting}
                    className="rounded-xl bg-red-600 px-6 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                  >
                    {deleting ? 'Deleting...' : 'Yes, Delete'}
                  </button>

                </div>
              </>
            )}

            {popup.type === 'success' && (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#A3AD87]/30 text-3xl text-[#52633D]">
                  ✓
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Success!
                </h2>

                <p className="mb-6 text-[#49352B]/70">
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
                  ✕
                </div>

                <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
                  Error!
                </h2>

                <p className="mb-6 text-[#49352B]/70">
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

export default ManageActivities
