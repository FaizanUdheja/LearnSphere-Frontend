import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { courseApi } from '../../api/courseApi'
import { useToast } from '../../components/common/Toast'
import Loader from '../../components/common/Loader'

function Checkout() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { showSuccess, showError } = useToast()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [billingInfo, setBillingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US'
  })
  const [cardInfo, setCardInfo] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  })

  useEffect(() => {
    if (courseId) {
      fetchCourse()
    }
  }, [courseId])

  const fetchCourse = async () => {
    try {
      setLoading(true)
      const response = await courseApi.getCourse(courseId)
      setCourse(response.data)
    } catch (error) {
      console.error('Error fetching course:', error)
      // Mock data for demo
      setCourse({
        id: courseId,
        title: 'React Fundamentals',
        description: 'Learn React from scratch with hands-on projects',
        price: 49,
        instructor: { name: 'John Doe' },
        thumbnail: null
      })
    } finally {
      setLoading(false)
    }
  }

  const handleBillingChange = (e) => {
    setBillingInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleCardChange = (e) => {
    setCardInfo(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const calculateTotal = () => {
    if (!course) return 0
    const subtotal = course.price
    const tax = subtotal * 0.08 // 8% tax
    return {
      subtotal,
      tax,
      total: subtotal + tax
    }
  }

  const handlePayment = async (e) => {
    e.preventDefault()
    setProcessing(true)

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // In a real app, integrate with payment provider (Stripe, Razorpay, etc.)
      showSuccess('Payment successful! You have been enrolled in the course.')
      navigate(`/courses/${courseId}`)
    } catch (error) {
      showError('Payment failed. Please try again.')
    } finally {
      setProcessing(false)
    }
  }

  const formatCardNumber = (value) => {
    return value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
  }

  const formatExpiry = (value) => {
    return value.replace(/\D/g, '').replace(/(.{2})/, '$1/').substring(0, 5)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader size="lg" text="Loading checkout..." />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
        <button onClick={() => navigate('/courses')} className="btn-primary">
          Back to Courses
        </button>
      </div>
    )
  }

  const totals = calculateTotal()

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
            <i className="fas fa-book text-2xl text-gray-500" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
            <p className="text-gray-600">Complete your purchase</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payment Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Course Summary */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Details</h2>
            <div className="flex items-start space-x-4">
              <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                <i className="fas fa-book text-xl text-gray-500" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{course.description}</p>
                <p className="text-sm text-gray-500 mt-2">Instructor: {course.instructor?.name}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">${course.price}</p>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h2>
            <div className="space-y-4">
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="ml-2">Credit/Debit Card</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="paypal"
                    checked={paymentMethod === 'paypal'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="ml-2">PayPal</span>
                </label>
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      name="number"
                      value={cardInfo.number}
                      onChange={(e) => setCardInfo(prev => ({ ...prev, number: formatCardNumber(e.target.value) }))}
                      className="input-field"
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Expiry Date
                      </label>
                      <input
                        type="text"
                        name="expiry"
                        value={cardInfo.expiry}
                        onChange={(e) => setCardInfo(prev => ({ ...prev, expiry: formatExpiry(e.target.value) }))}
                        className="input-field"
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        CVV
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={cardInfo.cvv}
                        onChange={(e) => setCardInfo(prev => ({ ...prev, cvv: e.target.value.replace(/\D/g, '').substring(0, 4) }))}
                        className="input-field"
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Cardholder Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={cardInfo.name}
                      onChange={handleCardChange}
                      className="input-field"
                      placeholder="John Doe"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="p-4 bg-gray-50 rounded-lg text-center">
                  <i className="fab fa-paypal text-4xl text-blue-600 mb-2" />
                  <p className="text-gray-600">You will be redirected to PayPal to complete your payment</p>
                </div>
              )}
            </div>
          </div>

          {/* Billing Information */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Billing Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={billingInfo.firstName}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={billingInfo.lastName}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={billingInfo.email}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  name="address"
                  value={billingInfo.address}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={billingInfo.city}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={billingInfo.state}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={billingInfo.zipCode}
                  onChange={handleBillingChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country
                </label>
                <select
                  name="country"
                  value={billingInfo.country}
                  onChange={handleBillingChange}
                  className="input-field"
                >
                  <option value="US">United States</option>
                  <option value="CA">Canada</option>
                  <option value="UK">United Kingdom</option>
                  <option value="AU">Australia</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="card sticky top-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h2>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Course Price</span>
                <span className="font-medium">${totals.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tax</span>
                <span className="font-medium">${totals.tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total</span>
                  <span className="text-lg font-bold text-primary">${totals.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <form onSubmit={handlePayment} className="space-y-4">
              <button
                type="submit"
                disabled={processing}
                className="w-full btn-primary flex items-center justify-center"
              >
                {processing ? (
                  <>
                    <Loader size="sm" text="" />
                    <span className="ml-2">Processing...</span>
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock mr-2" />
                    Complete Purchase
                  </>
                )}
              </button>
              
              <p className="text-xs text-gray-500 text-center">
                Your payment information is secure and encrypted
              </p>
            </form>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">What's included:</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2" />
                  Lifetime access to course content
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2" />
                  Downloadable resources
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2" />
                  Certificate of completion
                </li>
                <li className="flex items-center">
                  <i className="fas fa-check text-green-500 mr-2" />
                  30-day money-back guarantee
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
