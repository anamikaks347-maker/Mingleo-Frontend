
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
    FaMapMarkerAlt,
    FaCalendarAlt,
    FaClock,
    FaUsers,
    FaTimes,
    FaCheckCircle,
    FaShieldAlt,
    FaUserTie,
    FaPhoneAlt,
    FaLeaf,
    FaTicketAlt
} from 'react-icons/fa'
import commonAPI from '../../services/api'

function ExploreActivities() {

    const [activities, setActivities] = useState([])
    const [selectedActivity, setSelectedActivity] = useState(null)
    const [numberOfPeople, setNumberOfPeople] = useState(1)
    const [notice, setNotice] = useState('')
    const [noticeType, setNoticeType] = useState('error')
    const [loading, setLoading] = useState(true)
    const [processing, setProcessing] = useState(false)

    const [searchParams] = useSearchParams()

    const categories = [
        {
            name: 'Mind Relaxation',
            description: 'Relax your mind, reduce stress and find inner peace.',
            emoji: '🌿',
            color: 'bg-[#A3AD87]/20'
        },
        {
            name: 'Physical Wellness',
            description: 'Stay active, improve your fitness and feel healthy.',
            emoji: '🧘',
            color: 'bg-[#C76532]/10'
        },
        {
            name: 'Creative Activities',
            description: 'Discover your creativity and learn new skills.',
            emoji: '🎨',
            color: 'bg-[#A3AD87]/30'
        },
        {
            name: 'Group Adventures',
            description: 'Explore new places and enjoy exciting group experiences.',
            emoji: '🏕️',
            color: 'bg-[#C76532]/10'
        }
    ]

    // Get All Activities
    const getActivities = async () => {
        try {
            const response = await commonAPI.get('/activities')
            const data = response.data

            if (Array.isArray(data)) {
                setActivities(data)
            } else if (Array.isArray(data.activities)) {
                setActivities(data.activities)
            } else if (Array.isArray(data.data)) {
                setActivities(data.data)
            } else {
                setActivities([])
            }

        } catch (error) {
            console.log('Get Activities Error:', error)
            setNoticeType('error')
            setNotice('Failed to load activities. Please check the server.')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getActivities()
    }, [])

    // Filter Activities Based on Category
    const getCategoryActivities = (categoryName) => {
        return activities.filter(activity => activity.category === categoryName)
    }

    // Get Single Activity Details
    const viewActivityDetails = async (id) => {
        try {
            setNotice('')
            const response = await commonAPI.get(`/activity/${id}`)

            setSelectedActivity(response.data)
            setNumberOfPeople(1)

        } catch (error) {
            console.log('Activity Details Error:', error)
            setNoticeType('error')
            setNotice(error.response?.data?.message || 'Failed to get activity details')
        }
    }

    // Open Activity Details From Home Page
    useEffect(() => {
        const activityId = searchParams.get('activityId')

        if (activityId && activities.length > 0) {
            viewActivityDetails(activityId)
        }
    }, [activities, searchParams])

    // Create Stripe Payment
    const handleBooking = async () => {
        try {
            const token = localStorage.getItem('token')

            if (!token) {
                setNoticeType('error')
                setNotice('Please login to continue.')
                return
            }

            if (
                Number(numberOfPeople) < 1 ||
                Number(numberOfPeople) > selectedActivity.capacity
            ) {
                setNoticeType('error')
                setNotice('Please enter a valid number of people.')
                return
            }

            setProcessing(true)
            setNotice('')

            const response = await commonAPI.post(
                '/payment/create-checkout',
                {
                    activityId: selectedActivity._id,
                    numberOfPeople: Number(numberOfPeople)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            if (response.data.checkoutUrl) {
                window.location.href = response.data.checkoutUrl
            } else {
                setNoticeType('error')
                setNotice('Payment session could not be created.')
                setProcessing(false)
            }

        } catch (error) {
            console.log('Payment Error:', error)
            setNoticeType('error')
            setNotice(
                error.response?.data?.message ||
                error.response?.data ||
                'Payment failed. Please try again.'
            )
            setProcessing(false)
        }
    }

    // Join Waitlist
    const handleWaitlist = async () => {
        try {
            const token = localStorage.getItem('token')

            if (!token) {
                setNoticeType('error')
                setNotice('Please login to continue.')
                return
            }

            if (Number(numberOfPeople) < 1) {
                setNoticeType('error')
                setNotice('Please enter a valid number of people.')
                return
            }

            setProcessing(true)
            setNotice('')

            const response = await commonAPI.post(
                '/waitlist/join',
                {
                    activityId: selectedActivity._id,
                    numberOfPeople: Number(numberOfPeople)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setNoticeType('success')
            setNotice(response.data?.message || response.data || 'Successfully joined the waitlist.')

            setSelectedActivity(null)
            setNumberOfPeople(1)

        } catch (error) {
            setNoticeType('error')
            setNotice(
                error.response?.data?.message ||
                error.response?.data ||
                'Failed to join waitlist.'
            )
        } finally {
            setProcessing(false)
        }
    }

    // Image URL
    const getImageUrl = (image) => {
        if (!image) return ''

        if (image.startsWith('http')) {
            return image
        }

        return `http://localhost:3000${image.startsWith('/') ? image : `/${image}`}`
    }

    return (
        <div className="min-h-screen bg-[#F7F0E5]">

            {/* Hero Section */}
            <div className="bg-[#49352B] px-5 py-16 sm:px-8 lg:py-20">
                <div className="mx-auto max-w-7xl">

                    <div className="max-w-3xl">

                        <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#A3AD87]/20 px-4 py-2 text-sm font-semibold text-[#D8E0C5]">
                            <FaLeaf />
                            Discover Your Next Experience
                        </div>

                        <h1 className="text-4xl font-bold leading-tight text-[#F7F0E5] sm:text-5xl lg:text-6xl">
                            Find Your Next
                            <span className="block text-[#D98B60]">
                                Happy Moment.
                            </span>
                        </h1>

                        <p className="mt-5 max-w-2xl text-base leading-7 text-[#F7F0E5]/75 sm:text-lg">
                            Take a break from your routine. Explore exciting activities, meet new experiences and make time for yourself with Mingleo.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <span className="rounded-full bg-[#A3AD87]/20 px-4 py-2 text-sm text-[#F7F0E5]">
                                🌿 Relax
                            </span>
                            <span className="rounded-full bg-[#A3AD87]/20 px-4 py-2 text-sm text-[#F7F0E5]">
                                💪 Stay Active
                            </span>
                            <span className="rounded-full bg-[#A3AD87]/20 px-4 py-2 text-sm text-[#F7F0E5]">
                                🎨 Create
                            </span>
                            <span className="rounded-full bg-[#A3AD87]/20 px-4 py-2 text-sm text-[#F7F0E5]">
                                🏕️ Explore
                            </span>
                        </div>

                    </div>

                </div>
            </div>

            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">

                {/* Page Heading */}
                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#C76532]">
                            Explore & Discover
                        </p>

                        <h2 className="text-3xl font-bold text-[#49352B] sm:text-4xl">
                            Explore Activities
                        </h2>

                        <p className="mt-2 text-[#49352B]/65">
                            Discover activities and find something you love.
                        </p>
                    </div>

                    <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
                        <p className="text-sm text-[#49352B]/60">
                            Available Activities
                        </p>
                        <p className="text-2xl font-bold text-[#C76532]">
                            {activities.length}
                        </p>
                    </div>
                </div>

                {/* General Notice */}
                {notice && !selectedActivity && (
                    <div className={`mb-6 rounded-xl p-4 ${
                        noticeType === 'success'
                            ? 'bg-[#A3AD87]/30 text-[#49352B]'
                            : 'bg-red-100 text-red-700'
                    }`}>
                        {notice}
                    </div>
                )}

                {/* Loading */}
                {loading ? (

                    <div className="py-24 text-center">
                        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[#A3AD87] border-t-[#C76532]"></div>
                        <p className="font-semibold text-[#49352B]">
                            Discovering activities...
                        </p>
                    </div>

                ) : (

                    /* Category Sections */
                    <div className="space-y-16">

                        {categories.map((category) => {

                            const categoryActivities = getCategoryActivities(category.name)

                            return (
                                <section key={category.name}>

                                    {/* Category Heading */}
                                    <div className="mb-6 flex items-center gap-4">
                                        <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${category.color} text-3xl`}>
                                            {category.emoji}
                                        </div>

                                        <div>
                                            <h2 className="text-2xl font-bold text-[#49352B] sm:text-3xl">
                                                {category.name}
                                            </h2>

                                            <p className="mt-1 text-sm text-[#49352B]/65 sm:text-base">
                                                {category.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Activity Cards */}
                                    {categoryActivities.length > 0 ? (

                                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                                            {categoryActivities.map((activity) => (

                                                <div
                                                    key={activity._id}
                                                    className="group overflow-hidden rounded-2xl border border-[#49352B]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                                                >

                                                    {/* Activity Image */}
                                                    <div className="relative h-56 overflow-hidden bg-[#A3AD87]/20">

                                                        {activity.image ? (

                                                            <img
                                                                src={getImageUrl(activity.image)}
                                                                alt={activity.title}
                                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                                onError={(e) => {
                                                                    e.currentTarget.style.display = 'none'
                                                                }}
                                                            />

                                                        ) : (

                                                            <div className="flex h-full items-center justify-center text-6xl">
                                                                {category.emoji}
                                                            </div>

                                                        )}

                                                        <span className="absolute left-4 top-4 rounded-full bg-[#F7F0E5]/95 px-4 py-2 text-xs font-bold text-[#49352B] shadow">
                                                            {activity.category}
                                                        </span>

                                                    </div>

                                                    {/* Activity Information */}
                                                    <div className="p-6">

                                                        <h3 className="mb-2 text-xl font-bold text-[#49352B] transition group-hover:text-[#C76532]">
                                                            {activity.title}
                                                        </h3>

                                                        <p className="mb-5 line-clamp-2 min-h-12 text-sm leading-6 text-[#49352B]/65">
                                                            {activity.description}
                                                        </p>

                                                        <div className="space-y-3 border-b border-[#49352B]/10 pb-5">

                                                            <div className="flex items-center gap-3 text-sm text-[#49352B]/75">
                                                                <FaMapMarkerAlt className="text-[#C76532]" />
                                                                {activity.location}, {activity.district}
                                                            </div>

                                                            <div className="flex items-center gap-3 text-sm text-[#49352B]/75">
                                                                <FaCalendarAlt className="text-[#C76532]" />
                                                                {new Date(activity.date).toLocaleDateString()}
                                                            </div>

                                                            <div className="flex items-center gap-3 text-sm text-[#49352B]/75">
                                                                <FaClock className="text-[#C76532]" />
                                                                {activity.time}
                                                            </div>

                                                            <div className="flex items-center gap-3 text-sm text-[#49352B]/75">
                                                                <FaUsers className="text-[#C76532]" />
                                                                Available Seats: {activity.capacity}
                                                            </div>

                                                        </div>

                                                        <div className="mt-5 flex items-center justify-between">
                                                            <div>
                                                                <p className="text-xs text-[#49352B]/55">
                                                                    Starting from
                                                                </p>
                                                                <p className="text-2xl font-bold text-[#C76532]">
                                                                    ₹{activity.price}
                                                                </p>
                                                            </div>

                                                            <button
                                                                onClick={() => viewActivityDetails(activity._id)}
                                                                className="rounded-xl bg-[#C76532] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#49352B]"
                                                            >
                                                                View Details
                                                            </button>
                                                        </div>

                                                    </div>
                                                </div>

                                            ))}

                                        </div>

                                    ) : (

                                        <div className="rounded-2xl border border-dashed border-[#A3AD87] bg-white/70 px-6 py-10 text-center">
                                            <div className="mb-3 text-4xl">
                                                {category.emoji}
                                            </div>

                                            <p className="font-semibold text-[#49352B]">
                                                No activities available in {category.name} yet.
                                            </p>

                                            <p className="mt-1 text-sm text-[#49352B]/55">
                                                New experiences will appear here when organizers add them.
                                            </p>
                                        </div>

                                    )}

                                </section>
                            )
                        })}

                    </div>
                )}

                {/* Bottom Message */}
                <div className="mt-16 rounded-3xl bg-[#A3AD87]/30 px-6 py-10 text-center sm:px-12">
                    <div className="mb-3 text-4xl">🌱</div>

                    <h2 className="text-2xl font-bold text-[#49352B]">
                        Make Time for Yourself
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl leading-7 text-[#49352B]/70">
                        Every new experience is an opportunity to relax, learn something new and create beautiful memories.
                    </p>
                </div>

            </div>

            {/* Activity Details Popup */}
            {selectedActivity && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#49352B]/70 p-3 sm:p-5">

                    <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-[#F7F0E5] shadow-2xl">

                        {/* Popup Header */}
                        <div className="sticky top-0 z-10 flex items-center justify-between bg-[#49352B] px-6 py-5">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-widest text-[#A3AD87]">
                                    Discover More
                                </p>

                                <h2 className="mt-1 text-xl font-bold text-[#F7F0E5]">
                                    Activity Details
                                </h2>
                            </div>

                            <button
                                onClick={() => {
                                    setSelectedActivity(null)
                                    setNotice('')
                                }}
                                className="rounded-full bg-white/10 p-3 text-white transition hover:bg-[#C76532]"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="p-5 sm:p-7">

                            {/* Activity Image */}
                            {selectedActivity.image && (
                                <img
                                    src={getImageUrl(selectedActivity.image)}
                                    alt={selectedActivity.title}
                                    className="mb-5 h-56 w-full rounded-2xl object-cover"
                                />
                            )}

                            {/* Activity Details */}
                            <span className="inline-block rounded-full bg-[#A3AD87]/40 px-4 py-2 text-xs font-bold text-[#49352B]">
                                {selectedActivity.category}
                            </span>

                            <h3 className="mb-2 mt-4 text-2xl font-bold text-[#49352B]">
                                {selectedActivity.title}
                            </h3>

                            <p className="mb-6 leading-7 text-[#49352B]/70">
                                {selectedActivity.description}
                            </p>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                <div className="rounded-xl bg-white p-4">
                                    <FaMapMarkerAlt className="mb-2 text-[#C76532]" />
                                    <p className="text-xs text-[#49352B]/55">Location</p>
                                    <p className="font-semibold text-[#49352B]">
                                        {selectedActivity.location}, {selectedActivity.district}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-white p-4">
                                    <FaCalendarAlt className="mb-2 text-[#C76532]" />
                                    <p className="text-xs text-[#49352B]/55">Date</p>
                                    <p className="font-semibold text-[#49352B]">
                                        {new Date(selectedActivity.date).toLocaleDateString()}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-white p-4">
                                    <FaClock className="mb-2 text-[#C76532]" />
                                    <p className="text-xs text-[#49352B]/55">Time</p>
                                    <p className="font-semibold text-[#49352B]">
                                        {selectedActivity.time}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-white p-4">
                                    <FaUsers className="mb-2 text-[#C76532]" />
                                    <p className="text-xs text-[#49352B]/55">Available Slots</p>
                                    <p className="font-semibold text-[#49352B]">
                                        {selectedActivity.capacity}
                                    </p>
                                </div>

                            </div>

                            <div className="mt-4 rounded-xl bg-[#49352B] p-5 text-[#F7F0E5]">
                                <p className="text-sm text-[#F7F0E5]/65">
                                    Price per person
                                </p>
                                <p className="mt-1 text-3xl font-bold text-[#D98B60]">
                                    ₹{selectedActivity.price}
                                </p>
                            </div>

                            {/* Verified Instructor Profile */}
                            <div className="mt-5 rounded-2xl border border-[#A3AD87]/50 bg-[#A3AD87]/20 p-5">

                                <div className="mb-4 flex items-center gap-3">
                                    <div className="rounded-xl bg-white p-3 text-[#49352B]">
                                        <FaUserTie size={20} />
                                    </div>

                                    <div>
                                        <h3 className="font-bold text-[#49352B]">
                                            Instructor Profile
                                        </h3>
                                        <p className="text-xs text-[#49352B]/60">
                                            Activity Organizer Details
                                        </p>
                                    </div>
                                </div>

                                <p className="text-sm text-[#49352B]/80">
                                    <strong>Name:</strong> {selectedActivity.organizerId?.username || 'Not Available'}
                                </p>

                                <p className="mt-2 text-sm text-[#49352B]/80">
                                    <strong>Email:</strong> {selectedActivity.organizerId?.email || 'Not Available'}
                                </p>

                                <p className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ${
                                    selectedActivity.organizerId?.isVerified
                                        ? 'bg-[#A3AD87]/40 text-[#49352B]'
                                        : 'bg-orange-100 text-[#C76532]'
                                }`}>
                                    <FaCheckCircle />
                                    {selectedActivity.organizerId?.isVerified
                                        ? 'Verified Instructor'
                                        : 'Not Verified'}
                                </p>

                            </div>

                            {/* Safety & Emergency Support */}
                            <div className="mt-5 rounded-2xl border border-[#C76532]/20 bg-white p-5">

                                <div className="mb-4 flex items-center gap-3">
                                    <div className="rounded-xl bg-[#C76532]/10 p-3 text-[#C76532]">
                                        <FaShieldAlt size={20} />
                                    </div>

                                    <h3 className="text-lg font-bold text-[#49352B]">
                                        Safety & Emergency Support
                                    </h3>
                                </div>

                                <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-[#49352B]/75">
                                    <li>Follow the instructions given by the activity organizer.</li>
                                    <li>Inform the organizer if you feel uncomfortable or unwell.</li>
                                    <li>Keep your personal belongings safe.</li>
                                    <li>Follow all safety guidelines during the activity.</li>
                                </ul>

                                <div className="mt-5 flex items-center justify-between rounded-xl bg-red-50 p-4">
                                    <div>
                                        <p className="font-bold text-red-700">
                                            Emergency Helpline
                                        </p>
                                        <p className="mt-1 text-xs text-red-600">
                                            India's emergency response number
                                        </p>
                                    </div>

                                    <a
                                        href="tel:112"
                                        className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-bold text-white transition hover:bg-red-700"
                                    >
                                        <FaPhoneAlt />
                                        112
                                    </a>
                                </div>

                            </div>

                            {/* Number of People */}
                            <div className="mt-6">
                                <label className="mb-2 block font-bold text-[#49352B]">
                                    Number of People
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    max={selectedActivity.capacity > 0 ? selectedActivity.capacity : undefined}
                                    value={numberOfPeople}
                                    onChange={(e) => setNumberOfPeople(e.target.value)}
                                    className="w-full rounded-xl border border-[#49352B]/20 bg-white p-4 text-[#49352B] outline-none focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/20"
                                />
                            </div>

                            {/* Total Amount */}
                            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#A3AD87]/25 p-4">
                                <div>
                                    <p className="text-sm text-[#49352B]/65">
                                        Total Amount
                                    </p>
                                    <p className="text-2xl font-bold text-[#49352B]">
                                        ₹{selectedActivity.price * Number(numberOfPeople)}
                                    </p>
                                </div>

                                <FaTicketAlt className="text-3xl text-[#C76532]" />
                            </div>

                            {/* Modal Notice */}
                            {notice && (
                                <div className={`mt-4 rounded-xl p-4 text-sm font-medium ${
                                    noticeType === 'success'
                                        ? 'bg-[#A3AD87]/30 text-[#49352B]'
                                        : 'bg-red-100 text-red-700'
                                }`}>
                                    {notice}
                                </div>
                            )}

                            {/* Book Now / Join Waitlist */}
                            {selectedActivity.capacity > 0 ? (

                                <button
                                    onClick={handleBooking}
                                    disabled={
                                        processing ||
                                        Number(numberOfPeople) < 1 ||
                                        Number(numberOfPeople) > selectedActivity.capacity
                                    }
                                    className="mt-5 w-full rounded-xl bg-[#C76532] px-5 py-4 font-bold text-white shadow-sm transition hover:bg-[#49352B] disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    {processing
                                        ? 'Please wait...'
                                        : `Pay ₹${selectedActivity.price * Number(numberOfPeople)} & Book Now`}
                                </button>

                            ) : (

                                <button
                                    onClick={handleWaitlist}
                                    disabled={processing || Number(numberOfPeople) < 1}
                                    className="mt-5 w-full rounded-xl bg-[#C76532] px-5 py-4 font-bold text-white shadow-sm transition hover:bg-[#49352B] disabled:cursor-not-allowed disabled:bg-gray-400"
                                >
                                    {processing ? 'Please wait...' : 'Join Waitlist'}
                                </button>

                            )}

                            <p className="mt-3 text-center text-xs text-[#49352B]/55">
                                Enjoy your experience with Mingleo!
                            </p>

                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}

export default ExploreActivities
