
function UserProfile() {

    let user = {}

    try {
        user = JSON.parse(localStorage.getItem('user') || '{}')
    } catch (error) {
        user = {}
    }

    return (
        <div className="min-h-screen bg-[#F7F0E5] px-5 py-10 sm:px-8">

            <div className="mx-auto max-w-3xl">

                {/* Profile Hero */}
                <div className="relative mb-8 overflow-hidden rounded-[28px] bg-[#49352B] px-7 py-10 text-center shadow-lg sm:py-12">

                    <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-[#C76532]/20 blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-[#A3AD87]/20 blur-3xl"></div>

                    <div className="relative z-10">

                        <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#A3AD87]">
                            Your Mingleo Account
                        </p>

                        <h1 className="text-3xl font-extrabold text-[#F7F0E5] sm:text-4xl">
                            My Profile
                        </h1>

                        <p className="mt-2 text-sm text-[#F7F0E5]/65">
                            Your personal space in the Mingleo community.
                        </p>

                    </div>

                </div>


                {/* Profile Card */}
                <div className="overflow-hidden rounded-[28px] border border-[#49352B]/10 bg-white shadow-sm">

                    {/* User Details Header */}
                    <div className="bg-[#A3AD87]/20 px-6 py-9 text-center sm:py-10">

                        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-[#C76532] text-4xl font-extrabold uppercase text-white shadow-md">
                            {user?.username?.charAt(0) || 'U'}
                        </div>

                        <h2 className="mt-5 text-2xl font-extrabold text-[#49352B]">
                            {user?.username || 'Mingleo User'}
                        </h2>

                        <p className="mt-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#C76532]">
                            <span className="h-2 w-2 rounded-full bg-[#A3AD87]"></span>
                            Mingleo Member
                        </p>

                    </div>


                    {/* Profile Information */}
                    <div className="p-6 sm:p-9">

                        <div className="mb-6">
                            <h3 className="text-lg font-extrabold text-[#49352B]">
                                Personal Information
                            </h3>

                            <p className="mt-1 text-sm text-[#49352B]/55">
                                Your registered account details.
                            </p>
                        </div>


                        <div className="space-y-4">

                            {/* Username */}
                            <div className="flex items-center gap-4 rounded-2xl border border-[#49352B]/10 bg-[#F7F0E5]/60 p-5">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C76532]/10 text-lg font-bold text-[#C76532]">
                                    A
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

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A3AD87]/25 text-lg font-bold text-[#66744F]">
                                    @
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

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C76532]/10 text-lg font-bold text-[#C76532]">
                                    <span className="text-xl">✦</span>
                                </div>

                                <div className="min-w-0">
                                    <p className="text-xs font-bold uppercase tracking-wider text-[#49352B]/50">
                                        Account Role
                                    </p>

                                    <p className="mt-1 font-bold capitalize text-[#49352B]">
                                        {user?.role || 'user'}
                                    </p>
                                </div>

                            </div>

                        </div>


                        {/* Bottom Note */}
                        <div className="mt-7 rounded-2xl border border-[#A3AD87]/40 bg-[#A3AD87]/15 p-5 text-center">

                            <p className="text-sm font-semibold text-[#49352B]">
                                Welcome to Mingleo!
                            </p>

                            <p className="mt-1 text-xs leading-6 text-[#49352B]/65">
                                Discover activities, enjoy new experiences and create beautiful memories.
                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default UserProfile
