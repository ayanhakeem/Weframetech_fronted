'use client'

import { useState } from 'react'

export function EmailSignup() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <section className="border-b border-gray-900 px-6 py-16">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="mb-6 text-lg font-bold uppercase leading-tight tracking-wider md:text-xl">
          To find out first when we release new stuff, give us your email:
        </h2>

        {done ? (
          <p className="text-sm text-gray-400">
            Thanks! We&apos;ll be in touch.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 sm:flex-row"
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
    </section>
  )
}
