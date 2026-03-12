'use client'

import Link from 'next/link'
import { useState } from 'react'

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'About', href: '/about' },
  { label: 'Support', href: '/support' },
  { label: 'Retailers', href: '/retailers' },
  { label: 'Press', href: '/press' },
  { label: 'Jobs', href: '/jobs' },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer className="border-t border-gray-800 bg-black px-6 py-16">
      <div className="mx-auto max-w-7xl">
        {/* Email signup */}
        <div className="mb-14 text-center">
          <p className="mb-6 text-xs uppercase tracking-widest text-gray-300">
            To find out first when we release new stuff, give us your email:
          </p>
          {submitted ? (
            <p className="text-sm text-gray-400">Thanks! We'll be in touch.</p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 border border-white bg-transparent px-4 py-3 text-sm placeholder-gray-600 focus:outline-none"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
              >
                Submit
              </button>
            </form>
          )}
          <p className="mt-4 text-xs text-gray-600">
            We&apos;ll only email you like twice a year and we won&apos;t share
            your info with anybody else.
          </p>
        </div>

        {/* Nav links */}
        <ul className="mb-10 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="text-xs uppercase tracking-widest text-gray-400 hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bottom */}
        <div className="space-y-2 text-center text-xs text-gray-600">
          <p>
            <a
              href="mailto:Mail@CardsAgainstHumanity.com"
              className="hover:text-white"
            >
              Mail@CardsAgainstHumanity.com
            </a>
          </p>
          <p>© {new Date().getFullYear()} Cards Against Humanity, LLC.</p>
        </div>
      </div>
    </footer>
  )
}
