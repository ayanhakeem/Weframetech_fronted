'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import * as medusa from '@/lib/medusa'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await medusa.register(form)
      await medusa.login(form.email, form.password)
      router.push('/')
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const field = (key: keyof typeof form, label: string, type = 'text') => (
    <div>
      <label className="mb-1 block text-xs uppercase tracking-widest text-gray-400">
        {label}
      </label>
      <input
        type={type}
        required
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        className="w-full border border-gray-700 bg-transparent px-4 py-3 text-sm focus:border-white focus:outline-none"
      />
    </div>
  )

  return (
    <div className="flex min-h-screen items-center justify-center bg-black px-6 pt-16">
      <div className="w-full max-w-sm">
        <h1 className="mb-10 text-3xl font-black uppercase tracking-tight">
          Create Account
        </h1>

        {error && (
          <p className="mb-6 border border-red-800 p-3 text-sm text-red-400">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {field('first_name', 'First Name')}
          {field('last_name', 'Last Name')}
          {field('email', 'Email', 'email')}
          {field('password', 'Password', 'password')}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200 disabled:opacity-50"
          >
            {loading ? 'Creating account…' : 'Create Account'}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link href="/login" className="text-white underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
