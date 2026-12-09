
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  FaArrowLeft,
  FaCalendarAlt,
  FaClock,
  FaMapMarkerAlt,
  FaRupeeSign,
  FaUsers,
  FaEdit,
  FaAlignLeft,
  FaTags
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function EditActivity() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [activity, setActivity] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    district: '',
    date: '',
    time: '',
    price: '',
    capacity: ''
  })

  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const getActivity = async () => {
    try {
      setLoading(true)

      const response = await commonAPI.get(`/activity/${id}`)
      const data = response.data

      setActivity({
        title: data.title || '',
        description: data.description || '',
        category: data.category || '',
        location: data.location || '',
        district: data.district || '',
        date: data.date?.split('T')[0] || '',
        time: data.time || '',
        price: data.price ?? '',
        capacity: data.capacity ?? ''
      })

    } catch (error) {
      console.log(error)
      setErrorMessage('Unable to load activity details.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getActivity()
  }, [id])

  const handleChange = (e) => {
    const { name, value } = e.target

    setActivity(prev => ({
      ...prev,
      [name]: value
    }))

    setErrorMessage('')
    setSuccessMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setUpdating(true)
    setErrorMessage('')
    setSuccessMessage('')

    try {
      const token = localStorage.getItem('token')

      if (!token) {
        setErrorMessage('Please login again to update the activity.')
        return
      }

      const response = await commonAPI.put(
        `/activity/update/${id}`,
        {
          ...activity,
          price: Number(activity.price),
          capacity: Number(activity.capacity)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setSuccessMessage(
        typeof response.data === 'string'
          ? response.data
          : response.data?.message || 'Activity updated successfully!'
      )

      setTimeout(() => {
        navigate('/organizer/manage-activities')
      }, 1200)

    } catch (error) {
      console.log(error.response?.data || error)

      const data = error.response?.data

      setErrorMessage(
        typeof data === 'string'
          ? data
          : data?.message ||
            data?.msg ||
            'Activity update failed. Please try again.'
      )
    } finally {
      setUpdating(false)
    }
  }

  const inputStyle =
    "w-full rounded-xl border border-[#E5DCCF] bg-[#FFFEFC] px-4 py-3 text-[#49352B] outline-none transition focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10"

  const labelStyle =
    "mb-2 flex items-center gap-2 text-sm font-semibold text-[#49352B]"

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F0E5]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#E8D8C8] border-t-[#C76532]"></div>
          <p className="mt-4 font-medium text-[#49352B]">
            Loading activity details...
          </p>
        </div>
      </div>
    )
  }

  if (errorMessage && !activity.title) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F0E5] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <p className="mb-5 text-red-600">{errorMessage}</p>
          <button
            onClick={() => navigate('/organizer/manage-activities')}
            className="rounded-xl bg-[#C76532] px-6 py-3 font-semibold text-white"
          >
            Back to Manage Activities
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F7F0E5] px-4 py-10 sm:px-6 lg:px-8">

      <div className="mx-auto max-w-4xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate('/organizer/manage-activities')}
          className="mb-6 flex items-center gap-2 font-semibold text-[#49352B] transition hover:text-[#C76532]"
        >
          <FaArrowLeft />
          Back to Manage Activities
        </button>

        {/* Page Heading */}
        <div className="mb-8">
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C76532]/10 text-2xl text-[#C76532]">
            <FaEdit />
          </div>

          <p className="mb-2 text-sm font-bold uppercase tracking-[3px] text-[#C76532]">
            Organizer Workspace
          </p>

          <h1 className="text-3xl font-bold text-[#49352B] sm:text-4xl">
            Edit Activity
          </h1>

          <p className="mt-2 text-sm text-[#79685B] sm:text-base">
            Update your activity information and keep your details accurate.
          </p>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-3xl border border-[#E9DFD1] bg-white shadow-[0_12px_40px_rgba(73,53,43,0.08)]"
        >

          {/* Card Header */}
          <div className="bg-[#A3AD87]/20 px-6 py-6 sm:px-9">
            <h2 className="text-xl font-bold text-[#49352B]">
              Activity Information
            </h2>

            <p className="mt-1 text-sm text-[#79685B]">
              Make changes to your existing activity.
            </p>
          </div>

          <div className="space-y-8 p-6 sm:p-9">

            {/* Basic Information */}
            <section>
              <h3 className="mb-5 flex items-center gap-2 border-b border-[#EEE6DC] pb-3 font-bold text-[#49352B]">
                <FaEdit className="text-[#C76532]" />
                Basic Details
              </h3>

              <div className="space-y-5">

                <div>
                  <label className={labelStyle}>
                    Activity Title
                  </label>

                  <input
                    name="title"
                    value={activity.title}
                    onChange={handleChange}
                    placeholder="Enter activity title"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    <FaAlignLeft className="text-[#C76532]" />
                    Activity Description
                  </label>

                  <textarea
                    name="description"
                    value={activity.description}
                    onChange={handleChange}
                    placeholder="Describe your activity..."
                    rows="5"
                    required
                    className={`${inputStyle} resize-y`}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    <FaTags className="text-[#C76532]" />
                    Select Category
                  </label>

                  <select
                    name="category"
                    value={activity.category}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  >
                    <option value="">Select Category</option>
                    <option value="Mind Relaxation">Mind Relaxation</option>
                    <option value="Physical Wellness">Physical Wellness</option>
                    <option value="Creative Activities">Creative Activities</option>
                    <option value="Group Adventures">Group Adventures</option>
                  </select>
                </div>

              </div>
            </section>

            {/* Location Details */}
            <section>
              <h3 className="mb-5 flex items-center gap-2 border-b border-[#EEE6DC] pb-3 font-bold text-[#49352B]">
                <FaMapMarkerAlt className="text-[#C76532]" />
                Location Details
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelStyle}>
                    Location
                  </label>

                  <input
                    name="location"
                    value={activity.location}
                    onChange={handleChange}
                    placeholder="Enter location"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    District
                  </label>

                  <input
                    name="district"
                    value={activity.district}
                    onChange={handleChange}
                    placeholder="Enter district"
                    required
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* Schedule Details */}
            <section>
              <h3 className="mb-5 flex items-center gap-2 border-b border-[#EEE6DC] pb-3 font-bold text-[#49352B]">
                <FaCalendarAlt className="text-[#C76532]" />
                Schedule & Availability
              </h3>

              <div className="grid gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelStyle}>
                    <FaCalendarAlt className="text-[#C76532]" />
                    Activity Date
                  </label>

                  <input
                    type="date"
                    name="date"
                    value={activity.date}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    <FaClock className="text-[#C76532]" />
                    Activity Time
                  </label>

                  <input
                    type="time"
                    name="time"
                    value={activity.time}
                    onChange={handleChange}
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    <FaRupeeSign className="text-[#C76532]" />
                    Price Per Person (₹)
                  </label>

                  <input
                    type="number"
                    name="price"
                    value={activity.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    min="0"
                    required
                    className={inputStyle}
                  />
                </div>

                <div>
                  <label className={labelStyle}>
                    <FaUsers className="text-[#C76532]" />
                    Available Seats
                  </label>

                  <input
                    type="number"
                    name="capacity"
                    value={activity.capacity}
                    onChange={handleChange}
                    placeholder="Enter available seats"
                    min="0"
                    step="1"
                    required
                    className={inputStyle}
                  />
                </div>

              </div>
            </section>

            {/* Messages */}
            {errorMessage && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {errorMessage}
              </div>
            )}

            {successMessage && (
              <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
                {successMessage}
              </div>
            )}

            {/* Buttons */}
            <div className="flex flex-col-reverse gap-3 border-t border-[#EEE6DC] pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => navigate('/organizer/manage-activities')}
                disabled={updating}
                className="rounded-xl border border-[#D9CFC1] px-7 py-3 font-semibold text-[#49352B] transition hover:bg-[#F7F0E5] disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={updating}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#C76532] px-8 py-3 font-bold text-white shadow-md transition hover:bg-[#AD5429] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {updating ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span>
                    Updating...
                  </>
                ) : (
                  <>
                    <FaEdit />
                    Update Activity
                  </>
                )}
              </button>

            </div>

          </div>
        </form>

        <p className="mt-6 text-center text-sm text-[#79685B]">
          Mingleo · Explore · Experience · Enjoy
        </p>

      </div>
    </div>
  )
}

export default EditActivity
