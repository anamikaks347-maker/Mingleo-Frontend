
import { useState } from 'react'
import {
  FaLeaf,
  FaDumbbell,
  FaPalette,
  FaMountain,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaRupeeSign,
  FaUsers,
  FaImage,
  FaCheckCircle,
  FaTimesCircle
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function AddActivity() {

  const initialActivity = {
    title: '',
    description: '',
    category: '',
    location: '',
    district: '',
    date: '',
    time: '',
    price: '',
    capacity: ''
  }

  const [activity, setActivity] = useState(initialActivity)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  const categories = [
    {
      name: 'Mind Relaxation',
      description: 'Relax your mind and find inner peace.',
      icon: <FaLeaf />
    },
    {
      name: 'Physical Wellness',
      description: 'Stay active and improve your fitness.',
      icon: <FaDumbbell />
    },
    {
      name: 'Creative Activities',
      description: 'Explore hobbies and creative skills.',
      icon: <FaPalette />
    },
    {
      name: 'Group Adventures',
      description: 'Enjoy exciting experiences together.',
      icon: <FaMountain />
    }
  ]

  const handleChange = (e) => {
    setActivity({
      ...activity,
      [e.target.name]: e.target.value
    })
  }

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0]

    if (!selectedImage) return

    if (!selectedImage.type.startsWith('image/')) {
      setMessage({
        type: 'error',
        text: 'Please select a valid image.'
      })
      e.target.value = ''
      return
    }

    if (selectedImage.size > 5 * 1024 * 1024) {
      setMessage({
        type: 'error',
        text: 'Image size should be less than 5MB.'
      })
      e.target.value = ''
      return
    }

    setImage(selectedImage)
    setPreview(URL.createObjectURL(selectedImage))
    setMessage(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!image) {
      setMessage({
        type: 'error',
        text: 'Please upload an activity image.'
      })
      return
    }

    try {
      setLoading(true)
      setMessage(null)

      const token = localStorage.getItem('token')
      const formData = new FormData()

      Object.keys(activity).forEach((key) => {
        formData.append(key, activity[key])
      })

      formData.append('image', image)

      const response = await commonAPI.post(
        '/activity/add',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setActivity(initialActivity)
      setImage(null)
      setPreview('')

      const fileInput = document.getElementById('activityImage')
      if (fileInput) fileInput.value = ''

      setMessage({
        type: 'success',
        text: response.data?.message || 'Activity Created Successfully!'
      })

    } catch (error) {
      console.log(error.response?.data)

      setMessage({
        type: 'error',
        text:
          error.response?.data?.message ||
          (typeof error.response?.data === 'string'
            ? error.response.data
            : 'Activity Creation Failed. Please try again.')
      })

    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-[#49352B]/15 bg-white px-4 py-3.5 text-sm text-[#49352B] outline-none transition placeholder:text-[#49352B]/40 focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/15'

  const labelClass =
    'mb-2 block text-sm font-bold text-[#49352B]'

  return (
    <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="relative mb-8 overflow-hidden rounded-[26px] bg-[#49352B] px-7 py-9 shadow-lg">

          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>

          <div className="relative z-10 flex items-center justify-between gap-5">

            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                Organizer Workspace
              </p>

              <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                Add New Activity
              </h1>

              <p className="mt-2 max-w-lg text-sm leading-6 text-[#F7F0E5]/70">
                Create memorable experiences and invite people to discover something new.
              </p>
            </div>

            <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#C76532] text-3xl text-white sm:flex">
              <FaLeaf />
            </div>

          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-[26px] border border-[#49352B]/10 bg-white p-6 shadow-sm sm:p-9"
        >

          {/* Category */}
          <section>

            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#C76532]">
                Step 01
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-[#49352B]">
                Choose Activity Category
              </h2>

              <p className="mt-1 text-sm text-[#49352B]/60">
                Select the category that best describes your activity.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              {categories.map((category) => (

                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    setActivity({
                      ...activity,
                      category: category.name
                    })
                  }
                  className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition duration-200 ${
                    activity.category === category.name
                      ? 'border-[#C76532] bg-[#C76532]/10 ring-2 ring-[#C76532]/20'
                      : 'border-[#49352B]/10 bg-[#F7F0E5]/50 hover:border-[#A3AD87] hover:bg-[#A3AD87]/10'
                  }`}
                >

                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${
                    activity.category === category.name
                      ? 'bg-[#C76532] text-white'
                      : 'bg-[#A3AD87]/30 text-[#49352B]'
                  }`}>
                    {category.icon}
                  </span>

                  <span className="flex-1">
                    <span className="block font-bold text-[#49352B]">
                      {category.name}
                    </span>

                    <span className="mt-1 block text-xs leading-5 text-[#49352B]/60">
                      {category.description}
                    </span>
                  </span>

                  {activity.category === category.name && (
                    <FaCheckCircle className="mt-1 shrink-0 text-[#C76532]" />
                  )}

                </button>

              ))}

            </div>

            <input
              type="text"
              value={activity.category}
              required
              readOnly
              tabIndex={-1}
              aria-label="Selected category"
              className="pointer-events-none absolute h-px w-px opacity-0"
            />

          </section>

          <div className="border-t border-[#49352B]/10"></div>

          {/* Basic Details */}
          <section>

            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#C76532]">
                Step 02
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-[#49352B]">
                Activity Information
              </h2>

              <p className="mt-1 text-sm text-[#49352B]/60">
                Enter the basic details of your activity.
              </p>
            </div>

            <div className="space-y-5">

              <div>
                <label className={labelClass}>Activity Title</label>
                <input
                  name="title"
                  value={activity.title}
                  onChange={handleChange}
                  placeholder="e.g. Zumba Fitness Session"
                  required
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Activity Description</label>
                <textarea
                  name="description"
                  value={activity.description}
                  onChange={handleChange}
                  placeholder="Describe your activity and what participants can expect..."
                  rows="4"
                  required
                  className={inputClass + ' resize-y'}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>
                    <FaMapMarkerAlt className="mr-2 inline text-[#C76532]" />
                    Location
                  </label>
                  <input
                    name="location"
                    value={activity.location}
                    onChange={handleChange}
                    placeholder="e.g. Kalpetta"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>District</label>
                  <input
                    name="district"
                    value={activity.district}
                    onChange={handleChange}
                    placeholder="e.g. Wayanad"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <FaCalendarAlt className="mr-2 inline text-[#C76532]" />
                    Activity Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={activity.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <FaClock className="mr-2 inline text-[#C76532]" />
                    Activity Time
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={activity.time}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <FaRupeeSign className="mr-2 inline text-[#C76532]" />
                    Price (₹)
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={activity.price}
                    onChange={handleChange}
                    placeholder="e.g. 250"
                    min="0"
                    required
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    <FaUsers className="mr-2 inline text-[#C76532]" />
                    Available Seats
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={activity.capacity}
                    onChange={handleChange}
                    placeholder="e.g. 20"
                    min="1"
                    step="1"
                    required
                    className={inputClass}
                  />
                </div>

              </div>

            </div>

          </section>

          <div className="border-t border-[#49352B]/10"></div>

          {/* Image Upload */}
          <section>

            <div className="mb-5">
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#C76532]">
                Step 03
              </p>

              <h2 className="mt-1 text-xl font-extrabold text-[#49352B]">
                Upload Activity Image
              </h2>

              <p className="mt-1 text-sm text-[#49352B]/60">
                Choose a clear image that represents your activity.
              </p>
            </div>

            <label
              htmlFor="activityImage"
              className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#A3AD87] bg-[#F7F0E5]/60 px-5 py-9 text-center transition hover:border-[#C76532] hover:bg-[#C76532]/5"
            >

              <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A3AD87]/25 text-2xl text-[#49352B]">
                <FaImage />
              </span>

              <span className="font-bold text-[#49352B]">
                Click to upload activity image
              </span>

              <span className="mt-2 text-xs text-[#49352B]/55">
                JPG, PNG or other image formats · Maximum 5MB
              </span>

              <input
                id="activityImage"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                required
                className="hidden"
              />

            </label>

            {preview && (
              <div className="mt-5 overflow-hidden rounded-2xl border border-[#49352B]/10 bg-[#F7F0E5] p-3">

                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#49352B]">
                    Image Preview
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setImage(null)
                      setPreview('')
                      const fileInput = document.getElementById('activityImage')
                      if (fileInput) fileInput.value = ''
                    }}
                    className="text-xs font-bold text-red-600 hover:underline"
                  >
                    Remove Image
                  </button>
                </div>

                <img
                  src={preview}
                  alt="Activity Preview"
                  className="h-56 w-full rounded-xl object-cover"
                />

              </div>
            )}

          </section>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#C76532] py-4 font-bold text-white shadow-md transition duration-300 hover:bg-[#49352B] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating Activity...' : 'Add Activity'}
          </button>

        </form>

      </div>

      {/* Message Popup */}
      {message && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-[24px] bg-[#F7F0E5] p-7 text-center shadow-2xl">

            <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-3xl ${
              message.type === 'success'
                ? 'bg-[#A3AD87]/30 text-[#52633D]'
                : 'bg-red-100 text-red-600'
            }`}>
              {message.type === 'success'
                ? <FaCheckCircle />
                : <FaTimesCircle />}
            </div>

            <h2 className="mb-3 text-2xl font-extrabold text-[#49352B]">
              {message.type === 'success' ? 'Success!' : 'Something Went Wrong'}
            </h2>

            <p className="mb-6 text-sm leading-6 text-[#49352B]/70">
              {message.text}
            </p>

            <button
              type="button"
              onClick={() => setMessage(null)}
              className="rounded-xl bg-[#49352B] px-8 py-2.5 font-semibold text-white transition hover:bg-[#C76532]"
            >
              OK
            </button>

          </div>
        </div>
      )}

    </div>
  )
}

export default AddActivity
