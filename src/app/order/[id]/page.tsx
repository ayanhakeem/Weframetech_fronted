import Link from 'next/link'

export default function OrderPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-black pt-16">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <div className="mb-8 text-6xl">✓</div>
        <h1 className="mb-4 text-3xl font-black uppercase tracking-tight">
          Order Confirmed!
        </h1>
        <p className="mb-4 text-gray-400">
          Thank you for your order. Your order ID is:
        </p>
        <p className="mb-10 font-mono text-sm text-gray-300">{params.id}</p>
        <p className="mb-12 text-sm text-gray-500">
          You&apos;ll receive a confirmation email shortly.
        </p>
        <Link
          href="/"
          className="bg-white px-10 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
