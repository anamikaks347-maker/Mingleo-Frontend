
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaCheckCircle, FaCalendarCheck, FaHome } from 'react-icons/fa'
import commonAPI from '../services/api'

function PaymentSuccess() {
    const [searchParams] = useSearchParams()
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    useEffect(() => {
        const verifyPayment = async () => {
            try {
                const sessionId = searchParams.get('session_id')
                const token = sessionStorage.getItem('token') || localStorage.getItem('token')

                if (!sessionId || !token) {
                    setMessage('Unable to verify payment. Please login again.')
                    return
                }

                const response = await commonAPI.get(
                    `/payment/verify?session_id=${encodeURIComponent(sessionId)}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                setMessage(response.data.message || 'Payment Verified Successfully')
            } catch (error) {
                setMessage(
                    error.response?.data || 'Payment verification failed. Please contact support.'
                )
            } finally {
                setLoading(false)
            }
        }

        verifyPayment()
    }, [searchParams])

    return (
        <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">

                {loading ? (
                    <h2 className="text-xl font-semibold text-gray-700">
                        Verifying Your Payment...
                    </h2>
                ) : message.includes('Successfully') ? (
                    <>
                        <FaCheckCircle className="text-green-500 text-7xl mx-auto mb-5" />

                        <h1 className="text-3xl font-bold text-green-700 mb-3">
                            Payment Successful!
                        </h1>

                        <p className="text-gray-600 mb-6">
                            Your booking has been confirmed successfully.
                        </p>

                        <div className="bg-green-50 rounded-xl p-4 mb-6">
                            <FaCalendarCheck className="text-green-600 text-3xl mx-auto mb-2" />
                            <h2 className="font-semibold text-gray-800">
                                Booking Confirmed
                            </h2>
                            <p className="text-sm text-gray-600">
                                Your activity is booked with Mingleo!
                            </p>
                        </div>

                        <Link
                            to="/my-bookings"
                            className="block bg-green-600 text-white py-3 rounded-lg font-semibold mb-3"
                        >
                            View My Bookings
                        </Link>

                        <Link
                            to="/dashboard"
                            className="flex items-center justify-center gap-2 text-gray-600"
                        >
                            <FaHome /> Back to Dashboard
                        </Link>
                    </>
                ) : (
                    <>
                        <h2 className="text-xl font-bold text-red-600 mb-3">
                            Payment Verification Failed
                        </h2>
                        <p className="text-gray-600 mb-5">{String(message)}</p>
                        <Link
                            to="/my-bookings"
                            className="block bg-gray-800 text-white py-3 rounded-lg"
                        >
                            View My Bookings
                        </Link>
                    </>
                )}

            </div>
        </div>
    )
}

export default PaymentSuccess
