
import { useState } from 'react'
import {
    FaUser,
    FaSave,
    FaEnvelope,
    FaBriefcase,
    FaAward,
    FaCheckCircle,
    FaShieldAlt
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function OrganizerProfile() {

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('user') || '{}')
        } catch (error) {
            return {}
        }
    })

    const [profession, setProfession] = useState(user.profession || '')
    const [specialization, setSpecialization] = useState(user.specialization || '')
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState('')
    const [loading, setLoading] = useState(false)

    const handleUpdate = async () => {
        try {
            setLoading(true)
            setMessage('')

            const token = localStorage.getItem('token')

            const result = await commonAPI.put(
                '/organizer/profile/update',
                {
                    profession,
                    specialization
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const updatedUser = result.data.user

            localStorage.setItem('user', JSON.stringify(updatedUser))
            setUser(updatedUser)

            setMessage('Profile updated successfully!')
            setMessageType('success')

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                error.response?.data?.msg ||
                (typeof error.response?.data === 'string'
                    ? error.response.data
                    : 'Profile update failed. Please try again.')
            )
            setMessageType('error')

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

            <div className="mx-auto max-w-3xl">

                {/* Hero Section */}
                <div className="relative mb-8 overflow-hidden rounded-[28px] bg-[#49352B] px-7 py-10 shadow-lg sm:py-12">

                    <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#A3AD87]/20 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">

                        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-[#C76532] text-3xl text-white shadow-md">
                            <FaUser />
                        </div>

                        <div>
                            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                                Organizer Workspace
                            </p>

                            <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                                My Profile
                            </h1>

                            <p className="mt-2 text-sm text-[#F7F0E5]/65">
                                Manage your organizer information and professional details.
                            </p>
                        </div>

                    </div>

                </div>


                {/* Profile Card */}
                <div className="overflow-hidden rounded-[28px] border border-[#49352B]/10 bg-white shadow-sm">

                    {/* Organizer Header */}
                    <div className="bg-[#A3AD87]/20 px-6 py-9 text-center sm:py-10">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#C76532] text-4xl font-extrabold uppercase text-white shadow-md">
                            {user?.username?.charAt(0) || 'O'}
                        </div>

                        <h2 className="mt-5 text-2xl font-extrabold text-[#49352B]">
                            {user?.username || 'Organizer'}
                        </h2>

                        <p className="mt-2 text-sm font-medium text-[#49352B]/60">
                            Organizer Information
                        </p>

                        <div className={`mx-auto mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                            user?.isVerified
                                ? 'bg-[#A3AD87]/30 text-[#49352B]'
                                : 'bg-orange-100 text-[#C76532]'
                        }`}>
                            {user?.isVerified
                                ? <FaCheckCircle />
                                : <FaShieldAlt />
                            }

                            {user?.isVerified
                                ? 'Verified Organizer'
                                : 'Not Verified'
                            }
                        </div>

                    </div>


                    <div className="p-6 sm:p-9">

                        {/* Basic Information */}
                        <div className="mb-6">

                            <h3 className="text-lg font-extrabold text-[#49352B]">
                                Account Information
                            </h3>

                            <p className="mt-1 text-sm text-[#49352B]/55">
                                Your registered organizer account details.
                            </p>

                        </div>


                        <div className="space-y-4">

                            {/* Username */}
                            <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-[#F7F0E5]/60 p-5">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C76532]/10 text-lg text-[#C76532]">
                                    <FaUser />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#49352B]/50">
                                        Username
                                    </p>

                                    <p className="mt-1 break-words font-bold text-[#49352B]">
                                        {user?.username || 'Not available'}
                                    </p>
                                </div>

                            </div>


                            {/* Email */}
                            <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-[#F7F0E5]/60 p-5">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-lg text-[#66744F]">
                                    <FaEnvelope />
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#49352B]/50">
                                        Email Address
                                    </p>

                                    <p className="mt-1 break-all font-bold text-[#49352B]">
                                        {user?.email || 'Not available'}
                                    </p>
                                </div>

                            </div>


                            {/* Role */}
                            <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-[#F7F0E5]/60 p-5">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C76532]/10 text-lg text-[#C76532]">
                                    <FaAward />
                                </div>

                                <div>
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#49352B]/50">
                                        Account Role
                                    </p>

                                    <p className="mt-1 font-bold capitalize text-[#49352B]">
                                        {user?.role || 'organizer'}
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* Professional Information */}
                        <div className="mb-6 mt-9">

                            <h3 className="text-lg font-extrabold text-[#49352B]">
                                Professional Information
                            </h3>

                            <p className="mt-1 text-sm text-[#49352B]/55">
                                Update your professional background and expertise.
                            </p>

                        </div>


                        <div className="space-y-5">

                            {/* Profession */}
                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#49352B]">
                                    <FaBriefcase className="text-[#C76532]" />
                                    Profession
                                </label>

                                <input
                                    type="text"
                                    value={profession}
                                    onChange={(e) => setProfession(e.target.value)}
                                    placeholder="Eg: Yoga Instructor"
                                    className="w-full rounded-xl border border-[#49352B]/15 bg-[#F7F0E5]/60 px-4 py-3.5 text-sm text-[#49352B] outline-none transition placeholder:text-[#49352B]/40 focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10"
                                />

                            </div>


                            {/* Specialization */}
                            <div>

                                <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#49352B]">
                                    <FaAward className="text-[#C76532]" />
                                    Specialization
                                </label>

                                <input
                                    type="text"
                                    value={specialization}
                                    onChange={(e) => setSpecialization(e.target.value)}
                                    placeholder="Eg: Yoga and Meditation"
                                    className="w-full rounded-xl border border-[#49352B]/15 bg-[#F7F0E5]/60 px-4 py-3.5 text-sm text-[#49352B] outline-none transition placeholder:text-[#49352B]/40 focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10"
                                />

                            </div>

                        </div>


                        {/* Status Message */}
                        {message && (
                            <div className={`mt-6 rounded-xl p-4 text-sm font-semibold ${
                                messageType === 'success'
                                    ? 'bg-[#A3AD87]/25 text-[#49352B]'
                                    : 'bg-red-100 text-red-700'
                            }`}>
                                {message}
                            </div>
                        )}


                        {/* Save Button */}
                        <button
                            onClick={handleUpdate}
                            disabled={loading}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#C76532] px-6 py-4 text-sm font-bold text-white shadow-sm transition duration-300 hover:bg-[#49352B] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <FaSave />
                            {loading ? 'Saving Profile...' : 'Save Profile'}
                        </button>


                        {/* Bottom Note */}
                        <div className="mt-6 rounded-2xl border border-[#A3AD87]/40 bg-[#A3AD87]/15 p-5 text-center">

                            <p className="text-sm font-bold text-[#49352B]">
                                Grow with Mingleo!
                            </p>

                            <p className="mt-1 text-xs leading-6 text-[#49352B]/65">
                                Share your expertise, organize meaningful activities and create wonderful experiences.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default OrganizerProfile
