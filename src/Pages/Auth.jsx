
import { useState } from 'react'
import {
  FaLeaf,
  FaEnvelope,
  FaLock,
  FaUser,
  FaBriefcase,
  FaGraduationCap,
  FaArrowRight,
  FaUsers
} from 'react-icons/fa'
import commonAPI from '../services/api'

function Auth() {
  const [isLogin, setIsLogin] = useState(true)

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [profession, setProfession] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      let response

      if (isLogin) {
        response = await commonAPI.post('/login', {
          email,
          password
        })

        localStorage.setItem('token', response.data.token)
        localStorage.setItem('user', JSON.stringify(response.data.user))

        setMessage('Login Successfully')

        if (response.data.user.role === 'admin') {
          window.location.href = '/admin'
        } else if (response.data.user.role === 'organizer') {
          window.location.href = '/organizer'
        } else {
          window.location.href = '/'
        }

      } else if (role === 'organizer') {
        response = await commonAPI.post('/organizer/register', {
          username,
          email,
          password,
          profession,
          specialization
        })

        setMessage(
          typeof response.data === 'string'
            ? response.data
            : response.data?.message || 'Organizer Registration Successful'
        )

      } else {
        response = await commonAPI.post('/register', {
          username,
          email,
          password
        })

        setMessage('Registration Successful')
      }

    } catch (error) {
      const errorData = error.response?.data

      setMessage(
        errorData?.msg ||
        errorData?.message ||
        (typeof errorData === 'string' ? errorData : null) ||
        'Something went wrong'
      )

    } finally {
      setLoading(false)
    }
  }

  const switchMode = (loginMode) => {
    setIsLogin(loginMode)
    setMessage('')
  }

  const inputClass =
    'w-full rounded-xl border border-[#49352B]/15 bg-white py-3.5 pl-11 pr-4 text-sm text-[#49352B] outline-none transition placeholder:text-[#49352B]/35 focus:border-[#C76532] focus:ring-2 focus:ring-[#C76532]/10'

  const labelClass =
    'mb-2 block text-sm font-semibold text-[#49352B]'

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F0E5] px-4 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl lg:grid-cols-2">

        {/* Left Side */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#49352B] p-10 lg:flex">

          <div className="absolute -right-24 -top-20 h-72 w-72 rounded-full bg-[#C76532]/20 blur-3xl"></div>
          <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#A3AD87]/20 blur-3xl"></div>

          <div className="relative z-10">

            <div className="mb-12 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C76532] text-2xl text-white">
                <FaLeaf />
              </div>

              <span className="text-3xl font-extrabold tracking-tight text-[#F7F0E5]">
                Mingleo<span className="text-[#C76532]">.</span>
              </span>
            </div>

            <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#A3AD87]">
              Explore · Experience · Enjoy
            </p>

            <h1 className="text-4xl font-extrabold leading-tight text-[#F7F0E5] xl:text-5xl">
              Make Time for
              <span className="block text-[#C76532]">
                What You Love.
              </span>
            </h1>

            <p className="mt-6 max-w-sm text-base leading-7 text-[#F7F0E5]/70">
              Discover meaningful activities, meet new experiences and make every moment count with Mingleo.
            </p>

          </div>

          <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
            <FaUsers className="mb-3 text-2xl text-[#A3AD87]" />

            <p className="text-lg font-bold text-[#F7F0E5]">
              Discover. Connect. Enjoy.
            </p>

            <p className="mt-1 text-sm text-[#F7F0E5]/60">
              Find activities that make your everyday life more exciting.
            </p>
          </div>

        </div>

        {/* Right Side */}
        <div className="flex items-center justify-center px-6 py-10 sm:px-10 lg:px-12">

          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-8 flex items-center justify-center gap-2 lg:hidden">
              <FaLeaf className="text-2xl text-[#C76532]" />
              <span className="text-2xl font-extrabold text-[#49352B]">
                Mingleo<span className="text-[#C76532]">.</span>
              </span>
            </div>

            <div className="mb-8 text-center lg:text-left">

              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#C76532]">
                Welcome to Mingleo
              </p>

              <h2 className="text-3xl font-extrabold text-[#49352B]">
                {isLogin ? 'Welcome Back!' : 'Create Account'}
              </h2>

              <p className="mt-2 text-sm text-[#49352B]/60">
                {isLogin
                  ? 'Login to continue your journey.'
                  : 'Join Mingleo and discover new experiences.'}
              </p>

            </div>

            {/* Login / Register Toggle */}
            <div className="mb-7 flex rounded-xl bg-[#F7F0E5] p-1.5">

              <button
                type="button"
                onClick={() => switchMode(true)}
                className={`w-1/2 rounded-lg py-3 text-sm font-bold transition ${
                  isLogin
                    ? 'bg-[#49352B] text-white shadow-md'
                    : 'text-[#49352B]/60 hover:text-[#49352B]'
                }`}
              >
                Login
              </button>

              <button
                type="button"
                onClick={() => switchMode(false)}
                className={`w-1/2 rounded-lg py-3 text-sm font-bold transition ${
                  !isLogin
                    ? 'bg-[#49352B] text-white shadow-md'
                    : 'text-[#49352B]/60 hover:text-[#49352B]'
                }`}
              >
                Register
              </button>

            </div>

            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-4">

              {!isLogin && (
                <>

                  {/* Username */}
                  <div>
                    <label className={labelClass}>
                      Username
                    </label>

                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3AD87]" />

                      <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your username"
                        required
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {/* Role */}
                  <div>
                    <label className={labelClass}>
                      Register As
                    </label>

                    <select
                      value={role}
                      onChange={(e) => {
                        setRole(e.target.value)
                        setMessage('')
                      }}
                      className="w-full rounded-xl border border-[#49352B]/15 bg-white px-4 py-3.5 text-sm text-[#49352B] outline-none focus:border-[#C76532]"
                    >
                      <option value="user">User</option>
                      <option value="organizer">Organizer</option>
                    </select>
                  </div>

                  {/* Organizer Details */}
                  {role === 'organizer' && (
                    <>

                      <div>
                        <label className={labelClass}>
                          Profession
                        </label>

                        <div className="relative">
                          <FaBriefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3AD87]" />

                          <input
                            type="text"
                            value={profession}
                            onChange={(e) => setProfession(e.target.value)}
                            placeholder="Eg: Yoga Instructor"
                            required
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelClass}>
                          Specialization
                        </label>

                        <div className="relative">
                          <FaGraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3AD87]" />

                          <input
                            type="text"
                            value={specialization}
                            onChange={(e) => setSpecialization(e.target.value)}
                            placeholder="Eg: Meditation"
                            required
                            className={inputClass}
                          />
                        </div>
                      </div>

                    </>
                  )}

                </>
              )}

              {/* Email */}
              <div>
                <label className={labelClass}>
                  Email
                </label>

                <div className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3AD87]" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className={labelClass}>
                  Password
                </label>

                <div className="relative">
                  <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3AD87]" />

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl bg-[#C76532] py-4 font-bold text-white shadow-md transition duration-300 hover:bg-[#49352B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? 'Please wait...'
                  : isLogin
                    ? 'Login'
                    : 'Create Account'}

                {!loading && <FaArrowRight />}
              </button>

              {/* Message */}
              {message && (
                <div className={`rounded-xl px-4 py-3 text-center text-sm font-medium ${
                  message.toLowerCase().includes('success') ||
                  message.toLowerCase().includes('pending')
                    ? 'bg-[#A3AD87]/20 text-[#49352B]'
                    : 'bg-red-50 text-red-600'
                }`}>
                  {message}
                </div>
              )}

            </form>

            <p className="mt-7 text-center text-xs text-[#49352B]/45">
              © 2026 Mingleo. Explore · Experience · Enjoy.
            </p>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Auth
