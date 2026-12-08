
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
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

  const getActivity = async () => {
    try {
      const response = await commonAPI.get(`/activity/${id}`)

      setActivity({
        title: response.data.title || '',
        description: response.data.description || '',
        category: response.data.category || '',
        location: response.data.location || '',
        district: response.data.district || '',
        date: response.data.date?.split('T')[0] || '',
        time: response.data.time || '',
        price: response.data.price ?? '',
        capacity: response.data.capacity ?? ''
      })

    } catch (error) {
      console.log(error)
      alert('Activity Not Found')
    }
  }

  useEffect(() => {
    getActivity()
  }, [id])

  const handleChange = (e) => {
    setActivity({ ...activity, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const token = localStorage.getItem('token')

      const response = await commonAPI.put(`/activity/update/${id}`, {
        ...activity,
        price: Number(activity.price),
        capacity: Number(activity.capacity)
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      alert(
        typeof response.data === 'string'
          ? response.data
          : response.data?.message || 'Activity Updated Successfully'
      )

      navigate('/organizer/manage-activities')

    } catch (error) {
      console.log(error.response?.data)

      alert(
        error.response?.data?.message ||
        error.response?.data?.msg ||
        (typeof error.response?.data === 'string'
          ? error.response.data
          : 'Activity Update Failed')
      )
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 shadow-md">

        <h1 className="mb-6 text-3xl font-bold text-gray-900">
          Edit Activity
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            name="title"
            value={activity.title}
            onChange={handleChange}
            placeholder="Activity Title"
            required
            className="w-full rounded-lg border p-3"
          />

          <textarea
            name="description"
            value={activity.description}
            onChange={handleChange}
            placeholder="Activity Description"
            required
            className="w-full rounded-lg border p-3"
          />

          <select
            name="category"
            value={activity.category}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          >
            <option value="">Select Category</option>
            <option value="Mind Relaxation">Mind Relaxation</option>
            <option value="Physical Wellness">Physical Wellness</option>
            <option value="Creative Activities">Creative Activities</option>
            <option value="Group Adventures">Group Adventures</option>
          </select>

          <input
            name="location"
            value={activity.location}
            onChange={handleChange}
            placeholder="Location"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            name="district"
            value={activity.district}
            onChange={handleChange}
            placeholder="District"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="date"
            name="date"
            value={activity.date}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="time"
            name="time"
            value={activity.time}
            onChange={handleChange}
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="price"
            value={activity.price}
            onChange={handleChange}
            placeholder="Price"
            min="0"
            required
            className="w-full rounded-lg border p-3"
          />

          <input
            type="number"
            name="capacity"
            value={activity.capacity}
            onChange={handleChange}
            placeholder="Available Seats"
            min="0"
            step="1"
            required
            className="w-full rounded-lg border p-3"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
          >
            Update Activity
          </button>

        </form>
      </div>
    </div>
  )
}

export default EditActivity
