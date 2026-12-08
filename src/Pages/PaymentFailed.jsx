
import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { FaTimesCircle, FaHome } from 'react-icons/fa'
import commonAPI from '../services/api'

function PaymentFailed() {

    const [searchParams] = useSearchParams()

    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    useEffect(() => {

        const cancelBooking = async () => {

            try {
                const bookingId = searchParams.get('booking_id')

                const token = sessionStorage.getItem('token') ||
                    localStorage.getItem('token')

                if (!bookingId) {
                    setMessage('Your payment was not completed.')
                    return
                }

                if (!token) {
                    setMessage('Please login again to check your booking.')
                    return
                }

                const response = await commonAPI.put(
                    `/payment/cancel?booking_id=${bookingId}`,
                    {},
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                )

                const result = typeof response.data === 'string'
                    ? response.data
                    : response.data?.message || ''

                if (
                    result.toLowerCase().includes('already cancelled') ||
                    result.toLowerCase().includes('cancelled successfully')
                ) {
                    setMessage('Your booking has been cancelled. No payment was completed.')
                } else if (result.toLowerCase().includes('already completed')) {
                    setMessage('Your payment was already completed. Please check My Bookings.')
                } else {
                    setMessage(result || 'Your payment was not completed.')
                }

            } catch (error) {

                const errorMessage = error.response?.data?.message ||
                    error.response?.data

                setMessage(
                    typeof errorMessage === 'string'
                        ? errorMessage
                        : 'Unable to update booking. Please try again.'
                )

            } finally {
                setLoading(false)
            }
        }

        cancelBooking()

    }, [searchParams])

    return (
        <div className="min-h-screen flex items-center justify-center bg-red-50 px-4">

            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">

                <FaTimesCircle className="text-red-500 text-7xl mx-auto mb-5" />

                <h1 className="text-3xl font-bold text-red-600 mb-3">
                    Payment Cancelled!
                </h1>

                <p className="text-gray-600 mb-6">
                    Your payment was not completed.
                </p>

                {loading ? (
                    <p className="text-blue-600 font-medium mb-6">
                        Updating your booking...
                    </p>
                ) : (
                    <p className="text-green-600 font-semibold mb-6">
                        {message}
                    </p>
                )}

                <Link
                    to="/activities"
                    className="block bg-red-600 text-white py-3 rounded-lg font-semibold mb-3"
                >
                    Explore Activities
                </Link>

                <Link
                    to="/dashboard"
                    className="flex items-center justify-center gap-2 text-gray-600"
                >
                    <FaHome /> Back to Dashboard
                </Link>

            </div>
        </div>
    )
}

export default PaymentFailed
