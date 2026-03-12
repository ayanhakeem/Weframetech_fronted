'use client'

import { useState } from 'react'
import { useCart } from '@/components/cart/CartProvider'

interface Props {
  variantId?: string | null
  price: string
}

export function AddToCartButton({ variantId, price }: Props) {
  const { addItem, loading } = useCart()
  const [added, setAdded] = useState(false)

  const handleClick = async () => {
    if (variantId) {
      await addItem(variantId)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <button
        onClick={handleClick}
        disabled={loading}
        className="bg-white px-10 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200 disabled:opacity-50"
      >
        {loading ? 'Adding…' : added ? 'Added!' : 'Add to Cart'}
      </button>
      <span className="text-2xl font-bold">${price}</span>
    </div>
  )
}
