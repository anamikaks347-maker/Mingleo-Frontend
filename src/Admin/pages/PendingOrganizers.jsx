
import { useEffect, useState } from 'react'
import { FaUserClock, FaCheckCircle, FaEnvelope, FaBriefcase, FaGraduationCap } from 'react-icons/fa'
import commonAPI from '../../services/api'

function PendingOrganizers() {

    const [organizers, setOrganizers] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [verifyingId, setVerifyingId] = useState(null)

    const getPendingOrganizers = async () => {
        try {
            const token = localStorage.getItem('token')

            const response = await commonAPI.get(
                '/admin/organizers/pending',
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setOrganizers(Array.isArray(response.data) ? response.data : [])
        } catch (error) {
            console.log(error)
            setMessage('Unable to load pending organizers')
        } finally {
            setLoading(false)
        }
    }

    const handleVerify = async (id) => {
        try {
            setVerifyingId(id)
            setMessage('')

            const token = localStorage.getItem('token')

            await commonAPI.put(
                `/admin/organizer/verify/${id}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setOrganizers(prev => prev.filter(item => item._id !== id))
            setMessage('Organizer verified successfully!')

        } catch (error) {
            console.log(error)
            setMessage('Organizer verification failed')
        } finally {
            setVerifyingId(null)
        }
    }

    useEffect(() => {
        getPendingOrganizers()
    }, [])

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-4 py-8 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                    <div>
                        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#A3AD87]/30 px-4 py-2 text-sm font-semibold text-[#49352B]">
                            <FaUserClock />
                            Organizer Approvals
                        </div>

                        <h1 className="text-3xl font-bold text-[#49352B] sm:text-4xl">
                            Pending Organizers
                        </h1>

                        <p className="mt-2 text-[#49352B]/70">
                            Review registration requests and verify organizers.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-sm">
                        <div className="rounded-xl bg-[#C76532]/10 p-3 text-[#C76532]">
                            <FaUserClock size={22} />
                        </div>

                        <div>
                            <p className="text-sm text-[#49352B]/60">
                                Pending Requests
                            </p>
                            <p className="text-2xl font-bold text-[#49352B]">
                                {organizers.length}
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

                {/* Organizer List */}
                <div className="overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white shadow-sm">

                    <div className="flex flex-col gap-2 border-b border-[#49352B]/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-[#49352B]">
                                Organizer Requests
                            </h2>
                            <p className="mt-1 text-sm text-[#49352B]/60">
                                Check the details before approving an organizer.
                            </p>
                        </div>

                        <span className="w-fit rounded-full bg-[#A3AD87]/30 px-4 py-2 text-sm font-semibold text-[#49352B]">
                            {organizers.length} Pending
                        </span>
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
                                <FaCheckCircle size={28} />
                            </div>

                            <h3 className="text-xl font-bold text-[#49352B]">
                                All Caught Up!
                            </h3>

                            <p className="mt-2 text-[#49352B]/60">
                                There are no pending organizer requests right now.
                            </p>
                        </div>

                    ) : (

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[850px] text-left">

                                <thead>
                                    <tr className="bg-[#A3AD87]/30 text-sm uppercase tracking-wide text-[#49352B]">
                                        <th className="px-6 py-5">Organizer</th>
                                        <th className="px-6 py-5">Email</th>
                                        <th className="px-6 py-5">Profession</th>
                                        <th className="px-6 py-5">Specialization</th>
                                        <th className="px-6 py-5 text-center">Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {organizers.map((organizer) => (

                                        <tr
                                            key={organizer._id}
                                            className="border-b border-[#49352B]/10 transition hover:bg-[#F7F0E5]/70"
                                        >

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C76532]/10 font-bold text-[#C76532]">
                                                        {organizer.username?.charAt(0)?.toUpperCase() || 'O'}
                                                    </div>

                                                    <span className="font-semibold text-[#49352B]">
                                                        {organizer.username}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]/70">
                                                    <FaEnvelope className="text-[#C76532]" />
                                                    {organizer.email}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]">
                                                    <FaBriefcase className="text-[#A3AD87]" />
                                                    {organizer.profession || '-'}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-2 text-sm text-[#49352B]">
                                                    <FaGraduationCap className="text-[#A3AD87]" />
                                                    {organizer.specialization || '-'}
                                                </div>
                                            </td>

                                            <td className="px-6 py-5 text-center">
                                                <button
                                                    onClick={() => handleVerify(organizer._id)}
                                                    disabled={verifyingId === organizer._id}
                                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C76532] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#49352B] disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    <FaCheckCircle />
                                                    {verifyingId === organizer._id ? 'Verifying...' : 'Verify'}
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
                        Verify only organizers whose registration details are appropriate for the Mingleo platform.
                    </p>
                </div>

            </div>

        </div>
    )
}

export default PendingOrganizers
