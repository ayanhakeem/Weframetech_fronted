'use client'

import Link from 'next/link'
import { useState } from 'react'

interface Product {
  title?: string
  tagline?: string
  href?: string
  cta?: string
  images?: string[]
  slug?: string
}

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
      {products.map((p, i) => (
        <ProductCard key={i} product={p} />
      ))}
    </div>
  )
}

function ProductCard({ product }: { product: Product }) {
  const [idx, setIdx] = useState(0)
  const images = product.images || []
  const href =
    product.href || (product.slug ? `/products/${product.slug}` : '#')

  return (
    <div className="flex flex-col items-center text-center">
      <Link href={href} className="mb-4 block w-full">
        <div
          onMouseEnter={() => images.length > 1 && setIdx(1)}
          onMouseLeave={() => setIdx(0)}
          className="relative overflow-hidden"
        >
          {images.length > 0 ? (
            <img
              src={images[idx]}
              alt={product.title || ''}
              className="h-auto w-full transition-opacity duration-300"
              loading="lazy"
            />
          ) : (
            <div className="flex aspect-[3/4] w-full items-center justify-center bg-gray-900">
              <span className="text-xs text-gray-700">No image</span>
            </div>
          )}
        </div>
      </Link>

      <p className="mb-3 text-sm text-gray-300">{product.tagline}</p>

      <Link
        href={href}
        className="text-sm font-bold uppercase tracking-widest underline hover:no-underline"
      >
        {product.cta || 'Buy Now'}
      </Link>
    </div>
  )
}
