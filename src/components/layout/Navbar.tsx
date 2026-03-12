'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useCart } from '@/components/cart/CartProvider'

export function Navbar() {
  const { itemCount, openCart } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed left-0 right-0 top-0 z-30 border-b border-gray-900 bg-black">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <span className="text-sm font-bold uppercase tracking-widest">
            Cards Against Humanity
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-10 md:flex">
          <Link
            href="/shop"
            className="text-xs uppercase tracking-widest hover:opacity-60"
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="text-xs uppercase tracking-widest hover:opacity-60"
          >
            About
          </Link>
          <button
            onClick={openCart}
            className="text-xs uppercase tracking-widest hover:opacity-60"
            aria-label={`Open cart, ${itemCount} items`}
          >
            {itemCount}&nbsp;Cart
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-1.5 p-1 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-200 ${
              open ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-200 ${
              open ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-200 ${
              open ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="flex flex-col gap-6 border-t border-gray-800 bg-black px-6 py-6 md:hidden">
          <Link
            href="/shop"
            className="text-sm uppercase tracking-widest"
            onClick={() => setOpen(false)}
          >
            Shop
          </Link>
          <Link
            href="/about"
            className="text-sm uppercase tracking-widest"
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <button
            onClick={() => {
              openCart()
              setOpen(false)
            }}
            className="text-left text-sm uppercase tracking-widest"
          >
            {itemCount}&nbsp;Cart
          </button>
        </div>
      )}
    </nav>
  )
}
