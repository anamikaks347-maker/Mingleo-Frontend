
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    FaArrowRight,
    FaUsers,
    FaHeart,
    FaChevronLeft,
    FaChevronRight,
    FaShieldAlt,
    FaCalendarCheck,
    FaCompass,
    FaMapMarkerAlt,
    FaLeaf,
    FaCheckCircle
} from 'react-icons/fa'
import commonAPI from '../services/api'

function Home() {

    const [popularActivities, setPopularActivities] = useState([])
    const [loading, setLoading] = useState(true)
    const carouselRef = useRef(null)

    // Get Activities From Backend
    useEffect(() => {

        const fetchPopularActivities = async () => {

            try {

                const response = await commonAPI.get('/activities')
                const data = response.data

                if (Array.isArray(data)) {
                    setPopularActivities(data)
                }
                else if (Array.isArray(data.activities)) {
                    setPopularActivities(data.activities)
                }
                else if (Array.isArray(data.data)) {
                    setPopularActivities(data.data)
                }
                else {
                    setPopularActivities([])
                }

            } catch (error) {

                console.log('Popular Activities Error:', error)
                setPopularActivities([])

            } finally {

                setLoading(false)

            }

        }

        fetchPopularActivities()

    }, [])

    // Carousel Scroll
    const scrollCarousel = (direction) => {

        if (carouselRef.current) {

            carouselRef.current.scrollBy({
                left: direction === 'left' ? -370 : 370,
                behavior: 'smooth'
            })

        }

    }

    // Activity Image URL
    const getImageUrl = (image) => {

        if (!image || typeof image !== 'string') {
            return 'https://placehold.co/600x400/49352B/F7F0E5?text=Mingleo+Activity'
        }

        if (image.startsWith('http')) {
            return image
        }

        return `http://localhost:3000${image.startsWith('/') ? image : `/${image}`}`

    }

    // Activity Categories
    const categories = [
        {
            title: 'Mind Relaxation',
            description: 'Relax your mind, reduce stress and discover inner peace.',
            image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&q=85',
            number: '01'
        },
        {
            title: 'Physical Wellness',
            description: 'Stay active, improve your fitness and feel healthier.',
            image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=900&q=85',
            number: '02'
        },
        {
            title: 'Creative Activities',
            description: 'Explore your creativity and discover something new.',
            image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=900&q=85',
            number: '03'
        },
        {
            title: 'Group Adventures',
            description: 'Explore nature and create unforgettable memories.',
            image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85',
            number: '04'
        }
    ]

    const features = [
        {
            icon: <FaShieldAlt />,
            title: 'Safe Experiences',
            description: 'Discover activities with verified organizers and safety support.'
        },
        {
            icon: <FaCalendarCheck />,
            title: 'Easy Booking',
            description: 'Choose your favourite activity and book your spot easily.'
        },
        {
            icon: <FaUsers />,
            title: 'Meaningful Connections',
            description: 'Enjoy memorable experiences and connect through activities.'
        }
    ]

    return (

        <div className="min-h-screen overflow-hidden bg-[#F7F0E5]">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-[#49352B] px-6 py-16 md:py-24">

                <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#C76532]/20 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full bg-[#A3AD87]/20 blur-3xl"></div>

                <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

                    <div className="animate-[fadeIn_0.8s_ease-out]">

                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A3AD87]/40 bg-[#A3AD87]/10 px-4 py-2 text-sm font-semibold text-[#A3AD87]">
                            <FaLeaf />
                            DISCOVER YOUR NEXT EXPERIENCE
                        </div>

                        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight text-[#F7F0E5] md:text-6xl lg:text-7xl">
                            Find Your
                            <span className="block text-[#C76532]">
                                Kind of Happy.
                            </span>
                        </h1>

                        <p className="mb-8 max-w-xl text-lg leading-8 text-[#F7F0E5]/80 md:text-xl">
                            Life is more than the everyday routine. Discover exciting activities, explore your interests and make beautiful memories with Mingleo.
                        </p>

                        <div className="flex flex-wrap items-center gap-4">

                            <Link
                                to="/activities"
                                className="inline-flex items-center gap-3 rounded-full bg-[#C76532] px-8 py-4 font-bold text-white shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-1 hover:bg-[#A3AD87] hover:text-[#49352B] hover:shadow-xl"
                            >
                                Explore Activities
                                <FaArrowRight />
                            </Link>

                            <Link
                                to="/auth"
                                className="rounded-full border border-[#F7F0E5]/40 px-8 py-4 font-semibold text-[#F7F0E5] transition hover:border-[#C76532] hover:bg-[#C76532]/10"
                            >
                                Join Mingleo
                            </Link>

                        </div>

                        <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#F7F0E5]/75">

                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-[#A3AD87]" />
                                Discover Experiences
                            </div>

                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-[#A3AD87]" />
                                Easy Booking
                            </div>

                            <div className="flex items-center gap-2">
                                <FaCheckCircle className="text-[#A3AD87]" />
                                Make Memories
                            </div>

                        </div>

                    </div>

                    {/* Hero Image */}
                    <div className="relative mx-auto w-full max-w-xl">

                        <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full border-[18px] border-[#C76532]/30"></div>

                        <div className="relative overflow-hidden rounded-[2rem] border-4 border-[#F7F0E5]/10 shadow-2xl">

                            <img
                                src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1200&q=90"
                                alt="Beautiful nature experience"
                                className="h-[380px] w-full object-cover transition duration-700 hover:scale-105 md:h-[480px]"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#49352B]/80 via-transparent to-transparent"></div>

                            <div className="absolute bottom-0 left-0 p-7">

                                <p className="mb-2 text-sm font-semibold uppercase tracking-[3px] text-[#A3AD87]">
                                    Make time for yourself
                                </p>

                                <h2 className="text-3xl font-bold text-white md:text-4xl">
                                    Experience More.
                                    <br />
                                    Live Better.
                                </h2>

                            </div>

                        </div>
                    </div>

                </div>

            </section>


            {/* ACTIVITY CATEGORIES */}
            <section className="bg-[#A3AD87] px-6 py-20">

                <div className="mx-auto max-w-7xl">

                    <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">

                        <div>

                            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#49352B]/70">
                                FIND WHAT YOU LOVE
                            </p>

                            <h2 className="text-3xl font-extrabold text-[#49352B] md:text-5xl">
                                Explore Experiences
                            </h2>

                            <p className="mt-4 max-w-xl leading-7 text-[#49352B]/80">
                                From peaceful moments to exciting adventures, find an experience that makes your day special.
                            </p>

                        </div>

                        <Link
                            to="/activities"
                            className="inline-flex items-center gap-2 font-bold text-[#49352B] transition hover:gap-4"
                        >
                            View All Categories
                            <FaArrowRight />
                        </Link>

                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                        {categories.map((category) => (

                            <Link
                                to="/activities"
                                key={category.title}
                                className="group relative h-[330px] overflow-hidden rounded-3xl bg-[#49352B] shadow-lg transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
                            >

                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-[#49352B] via-[#49352B]/20 to-transparent"></div>

                                <div className="absolute right-5 top-5 rounded-full border border-white/40 bg-[#49352B]/40 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                                    {category.number}
                                </div>

                                <div className="absolute bottom-0 left-0 p-6">

                                    <h3 className="mb-3 text-2xl font-bold text-white">
                                        {category.title}
                                    </h3>

                                    <p className="mb-5 text-sm leading-6 text-white/80">
                                        {category.description}
                                    </p>

                                    <span className="inline-flex items-center gap-2 font-bold text-[#A3AD87] transition group-hover:gap-4 group-hover:text-white">
                                        Explore Now
                                        <FaArrowRight />
                                    </span>

                                </div>

                            </Link>

                        ))}

                    </div>

                </div>

            </section>


            {/* POPULAR ACTIVITIES */}
            <section className="bg-[#F7F0E5] px-6 py-20">

                <div className="mx-auto max-w-7xl">

                    <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

                        <div>

                            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#C76532]">
                                HANDPICKED FOR YOU
                            </p>

                            <h2 className="text-3xl font-extrabold text-[#49352B] md:text-5xl">
                                Popular Activities
                            </h2>

                            <p className="mt-4 text-[#49352B]/70">
                                Your next favourite experience might be just one click away.
                            </p>

                        </div>

                        <div className="flex gap-3">

                            <button
                                onClick={() => scrollCarousel('left')}
                                aria-label="Previous activities"
                                className="rounded-full border border-[#49352B]/20 bg-white p-4 text-[#49352B] shadow-sm transition hover:border-[#C76532] hover:bg-[#C76532] hover:text-white"
                            >
                                <FaChevronLeft />
                            </button>

                            <button
                                onClick={() => scrollCarousel('right')}
                                aria-label="Next activities"
                                className="rounded-full border border-[#49352B]/20 bg-white p-4 text-[#49352B] shadow-sm transition hover:border-[#C76532] hover:bg-[#C76532] hover:text-white"
                            >
                                <FaChevronRight />
                            </button>

                        </div>

                    </div>


                    {/* Loading Skeleton */}
                    {loading ? (

                        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

                            {[1, 2, 3].map((item) => (

                                <div
                                    key={item}
                                    className="overflow-hidden rounded-3xl bg-white shadow-md"
                                >

                                    <div className="h-56 animate-pulse bg-[#A3AD87]/40"></div>

                                    <div className="space-y-4 p-6">

                                        <div className="h-5 w-28 animate-pulse rounded-full bg-[#A3AD87]/40"></div>

                                        <div className="h-6 w-3/4 animate-pulse rounded bg-[#A3AD87]/40"></div>

                                        <div className="h-4 w-full animate-pulse rounded bg-[#A3AD87]/30"></div>

                                        <div className="h-4 w-1/2 animate-pulse rounded bg-[#A3AD87]/30"></div>

                                    </div>

                                </div>

                            ))}

                        </div>

                    ) : popularActivities.length > 0 ? (

                        <div
                            ref={carouselRef}
                            className="flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth pb-6"
                            style={{ scrollbarWidth: 'none' }}
                        >

                            {popularActivities.map((activity) => (

                                <Link
                                    key={activity._id}
                                    to={`/activities?activityId=${activity._id}`}
                                    className="group w-[85%] flex-shrink-0 snap-start overflow-hidden rounded-3xl bg-white shadow-md transition duration-500 hover:-translate-y-2 hover:shadow-2xl sm:w-[48%] lg:w-[31.5%]"
                                >

                                    <div className="relative h-56 overflow-hidden bg-[#A3AD87]/30">

                                        <img
                                            src={getImageUrl(activity.image)}
                                            alt={activity.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                            onError={(e) => {
                                                e.currentTarget.src = 'https://placehold.co/600x400/49352B/F7F0E5?text=Mingleo+Activity'
                                            }}
                                        />

                                        <div className="absolute left-4 top-4 rounded-full bg-[#C76532] px-4 py-2 text-xs font-bold text-white shadow">
                                            {activity.category}
                                        </div>

                                        <div className="absolute bottom-4 right-4 rounded-full bg-[#49352B]/80 px-4 py-2 font-bold text-white backdrop-blur-sm">
                                            ₹{activity.price}
                                        </div>

                                    </div>

                                    <div className="p-6">

                                        <h3 className="mb-3 text-xl font-extrabold text-[#49352B] transition group-hover:text-[#C76532]">
                                            {activity.title}
                                        </h3>

                                        <p className="mb-5 line-clamp-2 text-sm leading-6 text-[#49352B]/65">
                                            {activity.description}
                                        </p>

                                        <div className="mb-5 flex items-center gap-2 text-sm text-[#49352B]/70">
                                            <FaMapMarkerAlt className="text-[#C76532]" />
                                            {activity.location}, {activity.district}
                                        </div>

                                        <div className="flex items-center justify-between border-t border-[#49352B]/10 pt-5">

                                            <span className="text-sm text-[#49352B]/60">
                                                Available Seats: {activity.capacity}
                                            </span>

                                            <span className="inline-flex items-center gap-2 font-bold text-[#C76532] transition group-hover:gap-4">
                                                View Details
                                                <FaArrowRight />
                                            </span>

                                        </div>

                                    </div>

                                </Link>

                            ))}

                        </div>

                    ) : (

                        <div className="rounded-3xl border border-dashed border-[#A3AD87] bg-white p-12 text-center">

                            <div className="mb-4 text-5xl">🌿</div>

                            <h3 className="text-xl font-bold text-[#49352B]">
                                New Experiences Are Coming!
                            </h3>

                            <p className="mt-2 text-[#49352B]/60">
                                There are no activities available at the moment.
                            </p>

                        </div>

                    )}

                    <div className="mt-8 text-center">

                        <Link
                            to="/activities"
                            className="inline-flex items-center gap-3 rounded-full bg-[#49352B] px-8 py-4 font-bold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#C76532]"
                        >
                            Discover All Activities
                            <FaArrowRight />
                        </Link>

                    </div>

                </div>

            </section>


            {/* WHY CHOOSE MINGLEO */}
            <section className="bg-[#49352B] px-6 py-20">

                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">

                        <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#A3AD87]">
                            THE MINGLEO DIFFERENCE
                        </p>

                        <h2 className="text-3xl font-extrabold text-[#F7F0E5] md:text-5xl">
                            More Than Just Activities.
                        </h2>

                        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#F7F0E5]/70">
                            We make discovering and enjoying meaningful experiences simple, safe and memorable.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-7 md:grid-cols-3">

                        {features.map((feature, index) => (

                            <div
                                key={index}
                                className="group rounded-3xl border border-[#A3AD87]/20 bg-[#F7F0E5]/5 p-8 transition duration-300 hover:-translate-y-2 hover:border-[#C76532] hover:bg-[#F7F0E5]/10"
                            >

                                <div className="mb-6 inline-flex rounded-2xl bg-[#C76532] p-5 text-3xl text-white transition duration-300 group-hover:rotate-6 group-hover:bg-[#A3AD87] group-hover:text-[#49352B]">
                                    {feature.icon}
                                </div>

                                <h3 className="mb-4 text-xl font-bold text-[#F7F0E5]">
                                    {feature.title}
                                </h3>

                                <p className="leading-7 text-[#F7F0E5]/65">
                                    {feature.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* HOW MINGLEO WORKS */}
            <section className="bg-[#A3AD87] px-6 py-20">

                <div className="mx-auto max-w-7xl">

                    <div className="mb-14 text-center">

                        <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#49352B]/60">
                            SIMPLE AS THAT
                        </p>

                        <h2 className="text-3xl font-extrabold text-[#49352B] md:text-5xl">
                            How Mingleo Works
                        </h2>

                        <p className="mt-4 text-[#49352B]/75">
                            Three simple steps to your next memorable experience.
                        </p>

                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

                        <div className="rounded-3xl bg-[#F7F0E5] p-9 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#49352B] text-3xl text-[#A3AD87]">
                                <FaCompass />
                            </div>

                            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-[#C76532]">
                                STEP 01
                            </span>

                            <h3 className="mb-4 text-2xl font-bold text-[#49352B]">
                                Discover
                            </h3>

                            <p className="leading-7 text-[#49352B]/70">
                                Explore exciting activities and find experiences that match your interests.
                            </p>

                        </div>

                        <div className="rounded-3xl bg-[#F7F0E5] p-9 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#C76532] text-3xl text-white">
                                <FaCalendarCheck />
                            </div>

                            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-[#C76532]">
                                STEP 02
                            </span>

                            <h3 className="mb-4 text-2xl font-bold text-[#49352B]">
                                Book
                            </h3>

                            <p className="leading-7 text-[#49352B]/70">
                                Select your favourite activity and reserve your place with easy booking.
                            </p>

                        </div>

                        <div className="rounded-3xl bg-[#F7F0E5] p-9 text-center shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl">

                            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#49352B] text-3xl text-[#A3AD87]">
                                <FaHeart />
                            </div>

                            <span className="mb-3 block text-sm font-bold uppercase tracking-widest text-[#C76532]">
                                STEP 03
                            </span>

                            <h3 className="mb-4 text-2xl font-bold text-[#49352B]">
                                Experience
                            </h3>

                            <p className="leading-7 text-[#49352B]/70">
                                Take a break, enjoy the moment and create memories worth keeping.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* FINAL CALL TO ACTION */}
            <section className="relative overflow-hidden bg-[#C76532] px-6 py-20">

                <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border-[35px] border-white/10"></div>
                <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#49352B]/10 blur-2xl"></div>

                <div className="relative z-10 mx-auto max-w-4xl text-center">

                    <p className="mb-4 text-sm font-bold uppercase tracking-[3px] text-white/80">
                        YOUR NEXT EXPERIENCE STARTS HERE
                    </p>

                    <h2 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
                        Ready to Make
                        <br />
                        Life More Exciting?
                    </h2>

                    <p className="mx-auto mb-9 max-w-2xl text-lg leading-8 text-white/85">
                        Step out of your routine, explore something new and create unforgettable memories with Mingleo.
                    </p>

                    <Link
                        to="/activities"
                        className="inline-flex items-center gap-3 rounded-full bg-[#49352B] px-9 py-4 font-bold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-[#A3AD87] hover:text-[#49352B]"
                    >
                        Start Exploring
                        <FaArrowRight />
                    </Link>

                </div>

            </section>

        </div>

    )
}

export default Home
