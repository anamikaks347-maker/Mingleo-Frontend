
import { Link } from 'react-router-dom'
import {
    FaLeaf,
    FaArrowRight,
    FaHeart,
    FaCompass,
    FaCalendarCheck
} from 'react-icons/fa'

function Footer() {

    return (

        <footer className="relative overflow-hidden bg-[#49352B] px-6 pt-16 text-[#F7F0E5]">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C76532]/10 blur-3xl"></div>

            <div className="relative z-10 mx-auto max-w-7xl">

                <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand Section */}
                    <div className="lg:col-span-2">

                        <Link to="/" className="mb-5 inline-flex items-center gap-3">

                            <div className="rounded-xl bg-[#C76532] p-3 text-2xl text-white">
                                <FaLeaf />
                            </div>

                            <span className="text-3xl font-extrabold tracking-wide">
                                Mingleo<span className="text-[#C76532]">.</span>
                            </span>

                        </Link>

                        <p className="max-w-md text-sm leading-7 text-[#F7F0E5]/65">
                            Discover exciting activities, explore your interests and create meaningful experiences. Make time for yourself and find your kind of happy with Mingleo.
                        </p>

                        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#A3AD87]/30 bg-[#A3AD87]/10 px-4 py-2 text-sm text-[#A3AD87]">
                            <FaHeart />
                            Explore. Experience. Enjoy.
                        </div>

                    </div>


                    {/* Quick Links */}
                    <div>

                        <h3 className="mb-6 text-lg font-bold text-white">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-4 text-sm text-[#F7F0E5]/65">

                            <Link to="/" className="transition hover:translate-x-1 hover:text-[#C76532]">
                                Home
                            </Link>

                            <Link to="/activities" className="transition hover:translate-x-1 hover:text-[#C76532]">
                                Explore Activities
                            </Link>

                            <Link to="/auth" className="transition hover:translate-x-1 hover:text-[#C76532]">
                                Login / Register
                            </Link>

                        </div>

                    </div>


                    {/* Explore Section */}
                    <div>

                        <h3 className="mb-6 text-lg font-bold text-white">
                            Discover More
                        </h3>

                        <div className="flex flex-col gap-5">

                            <Link
                                to="/activities"
                                className="group flex items-center gap-3 text-sm text-[#F7F0E5]/65 transition hover:text-[#A3AD87]"
                            >

                                <FaCompass className="text-[#C76532]" />

                                Find Activities

                                <FaArrowRight className="ml-auto transition group-hover:translate-x-1" />

                            </Link>

                            <Link
                                to="/activities"
                                className="group flex items-center gap-3 text-sm text-[#F7F0E5]/65 transition hover:text-[#A3AD87]"
                            >

                                <FaCalendarCheck className="text-[#C76532]" />

                                Book Experiences

                                <FaArrowRight className="ml-auto transition group-hover:translate-x-1" />

                            </Link>

                        </div>

                    </div>

                </div>


                {/* Bottom Section */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-[#F7F0E5]/15 py-6 text-center sm:flex-row">

                    <p className="text-sm text-[#F7F0E5]/50">
                        © 2026 Mingleo. All rights reserved.
                    </p>

                    <p className="flex items-center gap-2 text-sm text-[#F7F0E5]/60">
                        Made with
                        <FaHeart className="text-[#C76532]" />
                        for meaningful experiences
                    </p>

                </div>

            </div>

        </footer>

    )

}

export default Footer
