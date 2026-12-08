
import { useEffect, useState } from 'react'
import {
    FaCalendarAlt,
    FaMapMarkerAlt,
    FaTrash,
    FaCheckCircle,
    FaTimes,
    FaLayerGroup,
    FaRupeeSign
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function ManageAdminActivities() {

    const [activities, setActivities] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [deleteActivityId, setDeleteActivityId] = useState(null)
    const [deleting, setDeleting] = useState(false)

    const getAllActivities = async () => {
        try {
            const token = localStorage.getItem('token')

            const response = await commonAPI.get('/admin/activities', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setActivities(Array.isArray(response.data) ? response.data : [])

        } catch (error) {
            console.log(error)
            setMessage('Unable to load activities')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {

        if (!deleteActivityId) return

        try {
            setDeleting(true)
            setMessage('')

            const token = localStorage.getItem('token')

            await commonAPI.delete(`/admin/activity/delete/${deleteActivityId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setActivities(prev =>
                prev.filter(activity => activity._id !== deleteActivityId)
            )

            setDeleteActivityId(null)
            setMessage('Activity deleted successfully')

        } catch (error) {
            console.log(error)
            setMessage('Unable to delete activity')
        } finally {
            setDeleting(false)
        }
    }

    useEffect(() => {
        getAllActivities()
    }, [])

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#A3AD87]/30 px-4 py-2 text-sm font-semibold text-[#49352B]">
                            <FaCalendarAlt />
                            Activity Management
                        </div>

                        <h1 className="text-3xl font-bold text-[#49352B] sm:text-4xl">
                            Manage Activities
                        </h1>

                        <p className="mt-2 text-[#49352B]/70">
                            View and manage activities created by Mingleo organizers.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
                        <div className="rounded-xl bg-[#C76532]/10 p-3 text-[#C76532]">
                            <FaLayerGroup size={22} />
                        </div>

                        <div>
                            <p className="text-sm text-[#49352B]/60">
                                Total Activities
                            </p>
                            <p className="text-2xl font-bold text-[#49352B]">
                                {activities.length}
                            </p>
                        </div>
                    </div>

                </div>

                {/* Message */}
                {message && (
                    <div className={`mb-6 flex items-center gap-3 rounded-xl p-4 font-medium ${
                        message.includes('successfully')
                            ? 'bg-[#A3AD87]/30 text-[#49352B]'
                            : 'bg-red-100 text-red-700'
                    }`}>
                        <FaCheckCircle />
                        {message}
                    </div>
                )}

                {/* Activities Table */}
                <div className="overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white shadow-sm">

                    <div className="border-b border-[#49352B]/10 px-6 py-5">
                        <h2 className="text-xl font-bold text-[#49352B]">
                            All Activities
                        </h2>

                        <p className="mt-1 text-sm text-[#49352B]/60">
                            Activity information, category, location and pricing.
                        </p>
                    </div>

                    {loading ? (

                        <div className="py-20 text-center">
                            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>
                            <p className="font-medium text-[#49352B]">
                                Loading activities...
                            </p>
                        </div>

                    ) : activities.length === 0 ? (

                        <div className="px-6 py-20 text-center">
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#A3AD87]/30 text-[#49352B]">
                                <FaCalendarAlt size={28} />
                            </div>

                            <h3 className="text-xl font-bold text-[#49352B]">
                                No Activities Found
                            </h3>

                            <p className="mt-2 text-[#49352B]/60">
                                Activities created by organizers will appear here.
                            </p>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left">

                                <thead>
                                    <tr className="bg-[#A3AD87]/30 text-sm uppercase tracking-wide text-[#49352B]">
                                        <th className="px-5 py-5">No.</th>
                                        <th className="px-5 py-5">Activity</th>
                                        <th className="px-5 py-5">Category</th>
                                        <th className="px-5 py-5">Location</th>
                                        <th className="px-5 py-5">Price</th>
                                        <th className="px-5 py-5 text-center">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {activities.map((activity, index) => (

                                        <tr
                                            key={activity._id}
                                            className="border-b border-[#49352B]/10 transition hover:bg-[#F7F0E5]/70"
                                        >

                                            <td className="px-5 py-5 font-medium text-[#49352B]/60">
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="font-semibold text-[#49352B]">
                                                    {activity.title}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                <span className="inline-flex items-center rounded-full bg-[#A3AD87]/30 px-3 py-2 text-xs font-semibold text-[#49352B]">
                                                    {activity.category}
                                                </span>
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]/70">
                                                    <FaMapMarkerAlt className="text-[#C76532]" />
                                                    {activity.location}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-1 font-semibold text-[#49352B]">
                                                    <FaRupeeSign size={13} />
                                                    {activity.price}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5 text-center">
                                                <button
                                                    onClick={() => setDeleteActivityId(activity._id)}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                                                >
                                                    <FaTrash />
                                                    Delete
                                                </button>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>

                    )}

                </div>

                {/* Bottom Note */}
                <div className="mt-6 rounded-2xl bg-[#A3AD87]/25 p-5">
                    <p className="font-semibold text-[#49352B]">
                        Admin Note
                    </p>
                    <p className="mt-1 text-sm text-[#49352B]/70">
                        Review activities listed on the platform and remove inappropriate activities when necessary.
                    </p>
                </div>

                {/* Delete Confirmation Popup */}
                {deleteActivityId && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#49352B]/60 px-4">

                        <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">

                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                                    <FaTrash size={22} />
                                </div>

                                <button
                                    onClick={() => setDeleteActivityId(null)}
                                    disabled={deleting}
                                    className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#49352B]"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>

                            <h2 className="text-2xl font-bold text-[#49352B]">
                                Delete Activity?
                            </h2>

                            <p className="mt-3 leading-relaxed text-[#49352B]/70">
                                Are you sure you want to delete this activity? This action cannot be undone.
                            </p>

                            <div className="mt-7 flex gap-3">
                                <button
                                    onClick={() => setDeleteActivityId(null)}
                                    disabled={deleting}
                                    className="flex-1 rounded-xl border border-[#49352B]/20 px-4 py-3 font-semibold text-[#49352B] transition hover:bg-[#F7F0E5] disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="flex-1 rounded-xl bg-red-600 px-4 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                                >
                                    {deleting ? 'Deleting...' : 'Yes, Delete'}
                                </button>
                            </div>

                        </div>
                    </div>
                )}

            </div>

        </div>
    )
}

export default ManageAdminActivities
