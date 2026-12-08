
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
    FaLeaf,
    FaBars,
    FaTimes,
    FaArrowRight
} from 'react-icons/fa'

function Header() {

    const token = localStorage.getItem('token')

    const [menuOpen, setMenuOpen] = useState(false)

    let user = {}

    try {
        user = JSON.parse(localStorage.getItem('user')) || {}
    } catch (error) {
        user = {}
    }

    const dashboardPath =
        user.role === 'organizer'
            ? '/organizer'
            : user.role === 'admin'
                ? '/admin'
                : '/dashboard'

    const closeMenu = () => {
        setMenuOpen(false)
    }

    return (

        <nav className="sticky top-0 z-50 border-b border-[#49352B]/10 bg-[#F7F0E5]/95 shadow-sm backdrop-blur-xl">

            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">

                {/* LOGO */}
                <Link
                    to="/"
                    onClick={closeMenu}
                    className="group flex items-center gap-3"
                >

                    <div className="rounded-xl bg-[#49352B] p-3 transition duration-300 group-hover:rotate-6 group-hover:bg-[#C76532]">
                        <FaLeaf className="text-xl text-[#A3AD87]" />
                    </div>

                    <div>
                        <h1 className="text-2xl font-extrabold tracking-tight text-[#49352B] md:text-3xl">
                            Mingleo<span className="text-[#C76532]">.</span>
                        </h1>

                        <p className="hidden text-[9px] font-bold uppercase tracking-[3px] text-[#49352B]/60 sm:block">
                            Explore · Experience · Enjoy
                        </p>
                    </div>

                </Link>


                {/* DESKTOP NAVIGATION */}
                <div className="hidden items-center gap-8 lg:flex">

                    <Link
                        to="/"
                        className="font-semibold text-[#49352B] transition duration-300 hover:text-[#C76532]"
                    >
                        Home
                    </Link>

                    <Link
                        to="/activities"
                        className="font-semibold text-[#49352B] transition duration-300 hover:text-[#C76532]"
                    >
                        Activities
                    </Link>

                    {token && (

                        <Link
                            to={dashboardPath}
                            className="font-semibold text-[#49352B] transition duration-300 hover:text-[#C76532]"
                        >
                            Dashboard
                        </Link>

                    )}

                    {!token && (

                        <Link
                            to="/auth"
                            className="font-semibold text-[#49352B] transition duration-300 hover:text-[#C76532]"
                        >
                            Login
                        </Link>

                    )}

                    {!token && (

                        <Link
                            to="/auth"
                            className="group inline-flex items-center gap-3 rounded-full bg-[#C76532] px-7 py-3 font-bold text-white shadow-md transition duration-300 hover:-translate-y-1 hover:bg-[#49352B] hover:shadow-lg"
                        >
                            Get Started

                            <FaArrowRight className="transition group-hover:translate-x-1" />
                        </Link>

                    )}

                </div>


                {/* MOBILE MENU BUTTON */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="rounded-xl bg-[#49352B] p-3 text-[#F7F0E5] transition hover:bg-[#C76532] lg:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? <FaTimes /> : <FaBars />}
                </button>

            </div>


            {/* MOBILE NAVIGATION */}
            {menuOpen && (

                <div className="border-t border-[#49352B]/10 bg-[#F7F0E5] px-6 py-6 shadow-lg lg:hidden">

                    <div className="flex flex-col gap-5">

                        <Link
                            to="/"
                            onClick={closeMenu}
                            className="font-semibold text-[#49352B] transition hover:text-[#C76532]"
                        >
                            Home
                        </Link>

                        <Link
                            to="/activities"
                            onClick={closeMenu}
                            className="font-semibold text-[#49352B] transition hover:text-[#C76532]"
                        >
                            Activities
                        </Link>

                        {token && (

                            <Link
                                to={dashboardPath}
                                onClick={closeMenu}
                                className="font-semibold text-[#49352B] transition hover:text-[#C76532]"
                            >
                                Dashboard
                            </Link>

                        )}

                        {!token && (

                            <>
                                <Link
                                    to="/auth"
                                    onClick={closeMenu}
                                    className="font-semibold text-[#49352B] transition hover:text-[#C76532]"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/auth"
                                    onClick={closeMenu}
                                    className="flex items-center justify-center gap-3 rounded-full bg-[#C76532] px-6 py-3 font-bold text-white transition hover:bg-[#49352B]"
                                >
                                    Get Started
                                    <FaArrowRight />
                                </Link>
                            </>

                        )}

                    </div>

                </div>

            )}

        </nav>

    )

}

export default Header
