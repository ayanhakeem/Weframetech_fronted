const MEDUSA_URL =
  process.env.NEXT_PUBLIC_MEDUSA_URL || 'http://localhost:9000'
const PUB_KEY =
  process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ''

async function medusaFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const url = `${MEDUSA_URL}/store${path}`
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  }
  if (PUB_KEY) headers['x-publishable-api-key'] = PUB_KEY

  const res = await fetch(url, { ...options, credentials: 'include', headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error((err as any).message || `Medusa ${res.status}`)
  }
  return res.json() as T
}

// ---- Cart ----
export async function createCart() {
  return medusaFetch<{ cart: any }>('/carts', {
    method: 'POST',
    body: JSON.stringify({}),
  })
}
export async function getCart(cartId: string) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}`)
}
export async function addToCart(cartId: string, variantId: string, qty = 1) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}/line-items`, {
    method: 'POST',
    body: JSON.stringify({ variant_id: variantId, quantity: qty }),
  })
}
export async function updateCartItem(cartId: string, itemId: string, qty: number) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}/line-items/${itemId}`, {
    method: 'POST',
    body: JSON.stringify({ quantity: qty }),
  })
}
export async function deleteCartItem(cartId: string, itemId: string) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}/line-items/${itemId}`, {
    method: 'DELETE',
  })
}
export async function addShippingAddress(cartId: string, address: any) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}`, {
    method: 'POST',
    body: JSON.stringify({ shipping_address: address }),
  })
}
export async function getPaymentSessions(cartId: string) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}/payment-sessions`, {
    method: 'POST',
  })
}
export async function selectPaymentSession(cartId: string, providerId: string) {
  return medusaFetch<{ cart: any }>(`/carts/${cartId}/payment-session`, {
    method: 'POST',
    body: JSON.stringify({ provider_id: providerId }),
  })
}
export async function completeCart(cartId: string) {
  return medusaFetch<{ type: string; data: any }>(`/carts/${cartId}/complete`, {
    method: 'POST',
  })
}

// ---- Auth ----
export async function register(data: {
  first_name: string
  last_name: string
  email: string
  password: string
}) {
  return medusaFetch<{ customer: any }>('/customers', {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
export async function login(email: string, password: string) {
  return medusaFetch<{ customer: any }>('/auth', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}
export async function logout() {
  return medusaFetch<{}>('/auth', { method: 'DELETE' })
}
export async function getMe() {
  return medusaFetch<{ customer: any }>('/customers/me')
}

// ---- Orders ----
export async function getOrder(id: string) {
  return medusaFetch<{ order: any }>(`/orders/${id}`)
}
