
import { useEffect, useState } from 'react'
import {
    FaUserTie,
    FaEnvelope,
    FaBriefcase,
    FaGraduationCap,
    FaTrash,
    FaCheckCircle,
    FaTimes,
    FaClock
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function ManageOrganizers() {

    const [organizers, setOrganizers] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [deleteOrganizerId, setDeleteOrganizerId] = useState(null)
    const [deleting, setDeleting] = useState(false)

    const getAllOrganizers = async () => {
        try {
            const token = localStorage.getItem('token')

            const response = await commonAPI.get('/admin/organizers', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setOrganizers(Array.isArray(response.data) ? response.data : [])

        } catch (error) {
            console.log(error)
            setMessage('Unable to load organizers')
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async () => {

        if (!deleteOrganizerId) return

        try {
            setDeleting(true)
            setMessage('')

            const token = localStorage.getItem('token')

            await commonAPI.delete(`/admin/organizer/delete/${deleteOrganizerId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setOrganizers(prev =>
                prev.filter(organizer => organizer._id !== deleteOrganizerId)
            )

            setDeleteOrganizerId(null)
            setMessage('Organizer deleted successfully')

        } catch (error) {
            console.log(error)
            setMessage('Unable to delete organizer')
        } finally {
            setDeleting(false)
        }
    }

    useEffect(() => {
        getAllOrganizers()
    }, [])

    const verifiedCount = organizers.filter(item => item.isVerified).length
    const pendingCount = organizers.length - verifiedCount

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Heading */}
                <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#A3AD87]/30 px-4 py-2 text-sm font-semibold text-[#49352B]">
                            <FaUserTie />
                            Organizer Management
                        </div>

                        <h1 className="text-3xl font-bold text-[#49352B] sm:text-4xl">
                            Manage Organizers
                        </h1>

                        <p className="mt-2 text-[#49352B]/70">
                            View organizer profiles and manage their platform access.
                        </p>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-3 gap-3">

                        <div className="rounded-2xl bg-white px-4 py-4 text-center shadow-sm">
                            <p className="text-xs font-medium text-[#49352B]/60">
                                Total
                            </p>
                            <p className="mt-1 text-2xl font-bold text-[#49352B]">
                                {organizers.length}
                            </p>
                        </div>

                        <div className="rounded-2xl bg-white px-4 py-4 text-center shadow-sm">
                            <FaCheckCircle className="mx-auto text-[#A3AD87]" />
                            <p className="mt-1 text-2xl font-bold text-[#49352B]">
                                {verifiedCount}
                            </p>
                            <p className="text-xs text-[#49352B]/60">Verified</p>
                        </div>

                        <div className="rounded-2xl bg-white px-4 py-4 text-center shadow-sm">
                            <FaClock className="mx-auto text-[#C76532]" />
                            <p className="mt-1 text-2xl font-bold text-[#49352B]">
                                {pendingCount}
                            </p>
                            <p className="text-xs text-[#49352B]/60">Pending</p>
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

                {/* Organizer Table */}
                <div className="overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white shadow-sm">

                    <div className="border-b border-[#49352B]/10 px-6 py-5">
                        <h2 className="text-xl font-bold text-[#49352B]">
                            Registered Organizers
                        </h2>
                        <p className="mt-1 text-sm text-[#49352B]/60">
                            Organizer account information and verification status.
                        </p>
                    </div>

                    {loading ? (

                        <div className="py-20 text-center">
                            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>
                            <p className="font-medium text-[#49352B]">
                                Loading organizers...
                            </p>
                        </div>

                    ) : organizers.length === 0 ? (

                        <div className="px-6 py-20 text-center">
                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#A3AD87]/30 text-[#49352B]">
                                <FaUserTie size={28} />
                            </div>

                            <h3 className="text-xl font-bold text-[#49352B]">
                                No Organizers Found
                            </h3>

                            <p className="mt-2 text-[#49352B]/60">
                                Registered organizers will appear here.
                            </p>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] text-left">

                                <thead>
                                    <tr className="bg-[#A3AD87]/30 text-sm uppercase tracking-wide text-[#49352B]">
                                        <th className="px-5 py-5">No.</th>
                                        <th className="px-5 py-5">Organizer</th>
                                        <th className="px-5 py-5">Email</th>
                                        <th className="px-5 py-5">Profession</th>
                                        <th className="px-5 py-5">Specialization</th>
                                        <th className="px-5 py-5">Status</th>
                                        <th className="px-5 py-5 text-center">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {organizers.map((organizer, index) => (

                                        <tr
                                            key={organizer._id}
                                            className="border-b border-[#49352B]/10 transition hover:bg-[#F7F0E5]/70"
                                        >

                                            <td className="px-5 py-5 font-medium text-[#49352B]/60">
                                                {index + 1}
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C76532]/10 font-bold text-[#C76532]">
                                                        {organizer.username?.charAt(0)?.toUpperCase() || 'O'}
                                                    </div>

                                                    <span className="font-semibold text-[#49352B]">
                                                        {organizer.username}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]/70">
                                                    <FaEnvelope className="text-[#C76532]" />
                                                    {organizer.email}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]">
                                                    <FaBriefcase className="text-[#A3AD87]" />
                                                    {organizer.profession || '-'}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]">
                                                    <FaGraduationCap className="text-[#A3AD87]" />
                                                    {organizer.specialization || '-'}
                                                </div>
                                            </td>

                                            <td className="px-5 py-5">
                                                {organizer.isVerified ? (
                                                    <span className="inline-flex items-center gap-2 rounded-full bg-[#A3AD87]/30 px-3 py-2 text-xs font-semibold text-[#49352B]">
                                                        <FaCheckCircle />
                                                        Verified
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-2 text-xs font-semibold text-[#C76532]">
                                                        <FaClock />
                                                        Pending
                                                    </span>
                                                )}
                                            </td>

                                            <td className="px-5 py-5 text-center">
                                                <button
                                                    onClick={() => setDeleteOrganizerId(organizer._id)}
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
                        Check organizer verification status before managing their accounts.
                    </p>
                </div>

                {/* Delete Confirmation Popup */}
                {deleteOrganizerId && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#49352B]/60 px-4">

                        <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl">

                            <div className="mb-5 flex items-center justify-between">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-600">
                                    <FaTrash size={22} />
                                </div>

                                <button
                                    onClick={() => setDeleteOrganizerId(null)}
                                    disabled={deleting}
                                    className="rounded-full p-2 text-gray-400 transition hover:bg-gray-100 hover:text-[#49352B]"
                                >
                                    <FaTimes size={20} />
                                </button>
                            </div>

                            <h2 className="text-2xl font-bold text-[#49352B]">
                                Delete Organizer?
                            </h2>

                            <p className="mt-3 leading-relaxed text-[#49352B]/70">
                                Are you sure you want to delete this organizer? This action cannot be undone.
                            </p>

                            <div className="mt-7 flex gap-3">
                                <button
                                    onClick={() => setDeleteOrganizerId(null)}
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

export default ManageOrganizers
