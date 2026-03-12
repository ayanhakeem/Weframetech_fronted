'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/components/cart/CartProvider'
import * as medusa from '@/lib/medusa'

type Step = 'address' | 'shipping' | 'payment'

export default function CheckoutPage() {
  const { cart, cartId } = useCart()
  const router = useRouter()
  const [step, setStep] = useState<Step>('address')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [addr, setAddr] = useState({
    first_name: '',
    last_name: '',
    address_1: '',
    city: '',
    province: '',
    postal_code: '',
    country_code: 'us',
    phone: '',
  })

  const total = cart?.total ? (cart.total / 100).toFixed(2) : '0.00'

  const handleAddress = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!cartId) return
    setLoading(true)
    setError('')
    try {
      await medusa.addShippingAddress(cartId, addr)
      setStep('shipping')
    } catch (err: any) {
      setError(err.message || 'Failed to save address.')
    } finally {
      setLoading(false)
    }
  }

  const handleOrder = async () => {
    if (!cartId) return
    setLoading(true)
    setError('')
    try {
      await medusa.getPaymentSessions(cartId)
      await medusa.selectPaymentSession(cartId, 'manual')
      const result = await medusa.completeCart(cartId)
      if (result.type === 'order') {
        router.push(`/order/${result.data.id}`)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to complete order.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="mb-10 text-3xl font-black uppercase tracking-tight">
          Checkout
        </h1>

        {error && (
          <div className="mb-6 border border-red-800 p-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          {/* Left */}
          <div>
            {/* Steps */}
            <div className="mb-8 flex gap-6 text-xs uppercase tracking-widest">
              {(['address', 'shipping', 'payment'] as Step[]).map((s) => (
                <span
                  key={s}
                  className={
                    step === s
                      ? 'border-b-2 border-white pb-1 font-bold text-white'
                      : 'text-gray-600'
                  }
                >
                  {s}
                </span>
              ))}
            </div>

            {step === 'address' && (
              <form onSubmit={handleAddress} className="space-y-4">
                <h2 className="mb-6 text-lg font-bold uppercase tracking-wide">
                  Shipping Address
                </h2>
                {[
                  { key: 'first_name', label: 'First Name' },
                  { key: 'last_name', label: 'Last Name' },
                  { key: 'address_1', label: 'Address' },
                  { key: 'city', label: 'City' },
                  { key: 'province', label: 'State / Province' },
                  { key: 'postal_code', label: 'Postal Code' },
                  { key: 'phone', label: 'Phone (optional)' },
                ].map(({ key, label }) => (
                  <div key={key}>
                    <label className="mb-1 block text-xs uppercase tracking-widest text-gray-400">
                      {label}
                    </label>
                    <input
                      type="text"
                      value={(addr as any)[key]}
                      onChange={(e) =>
                        setAddr({ ...addr, [key]: e.target.value })
                      }
                      required={key !== 'phone'}
                      className="w-full border border-gray-700 bg-transparent px-4 py-3 text-sm focus:border-white focus:outline-none"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200 disabled:opacity-50"
                >
                  {loading ? 'Saving…' : 'Continue to Shipping'}
                </button>
              </form>
            )}

            {step === 'shipping' && (
              <div>
                <h2 className="mb-6 text-lg font-bold uppercase tracking-wide">
                  Shipping Method
                </h2>
                <div className="mb-6 border border-gray-700 p-4">
                  <label className="flex cursor-pointer items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      defaultChecked
                      className="accent-white"
                    />
                    <span className="flex-1 text-sm">
                      Standard Shipping (5–7 business days)
                    </span>
                    <span className="text-sm font-bold">FREE</span>
                  </label>
                </div>
                <button
                  onClick={() => setStep('payment')}
                  className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 'payment' && (
              <div>
                <h2 className="mb-6 text-lg font-bold uppercase tracking-wide">
                  Payment
                </h2>
                <div className="mb-6 border border-gray-700 p-6">
                  <p className="mb-1 text-sm">Manual / Test Payment</p>
                  <p className="text-xs text-gray-500">
                    No real payment is processed in this demo.
                  </p>
                </div>
                <button
                  onClick={handleOrder}
                  disabled={loading}
                  className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200 disabled:opacity-50"
                >
                  {loading ? 'Processing…' : 'Place Order'}
                </button>
              </div>
            )}
          </div>

          {/* Right — order summary */}
          <div>
            <h2 className="mb-6 text-lg font-bold uppercase tracking-wide">
              Order Summary
            </h2>
            <div className="border border-gray-800">
              {cart?.items?.map((item: any) => (
                <div
                  key={item.id}
                  className="flex justify-between border-b border-gray-800 px-4 py-3 text-sm"
                >
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>${((item.subtotal || 0) / 100).toFixed(2)}</span>
                </div>
              ))}
              <div className="flex justify-between px-4 py-4 font-bold">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
