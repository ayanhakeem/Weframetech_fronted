'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

interface StuffItem {
  label?: string
  title: string
  tagline?: string
  href?: string
  image?: string
}

export function StuffWeveDone({ items }: { items: StuffItem[] }) {
  const [offset, setOffset] = useState(0)
  const rafRef = useRef<number>(0)
  const doubled = [...items, ...items]
  const speed = 0.5

  useEffect(() => {
    if (items.length === 0) return
    const singleWidth = items.length * 308 // card 280 + gap 28

    const tick = () => {
      setOffset((prev) => {
        const next = prev + speed
        return next >= singleWidth ? 0 : next
      })
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [items.length])

  if (!items.length) return null

  return (
    <section className="border-b border-gray-900 py-16">
      <div className="mx-auto mb-8 max-w-7xl px-6">
        <h2 className="text-2xl font-bold uppercase tracking-wider md:text-3xl">
          Stuff we&apos;ve done.
        </h2>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-7 will-change-transform"
          style={{
            transform: `translateX(-${offset}px)`,
            width: `${doubled.length * 308}px`,
          }}
        >
          {doubled.map((item, i) => (
            <div key={i} className="w-72 flex-shrink-0">
              <Link href={item.href || '#'} className="group block">
                <div className="relative mb-4 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute left-3 top-3">
                    <span className="bg-white px-2 py-1 text-xs font-bold uppercase tracking-widest text-black">
                      {item.label || 'Read'}
                    </span>
                  </div>
                </div>
                <p className="mb-1 text-sm font-bold uppercase tracking-wide">
                  {item.title}
                </p>
                <p className="text-xs text-gray-400 group-hover:text-white">
                  {item.tagline}
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
