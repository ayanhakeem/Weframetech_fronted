const CMS_URL =
  process.env.NEXT_PUBLIC_PAYLOAD_URL || 'http://localhost:3001'

async function fetchCMS<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${CMS_URL}/api${path}`, {
      next: { revalidate: 60 },
      headers: { 'Content-Type': 'application/json' },
    })
    if (!res.ok) return null
    return res.json() as T
  } catch {
    return null
  }
}

export async function getHomepage() {
  return fetchCMS<{ docs: any[] }>('/pages?where[slug][equals]=home&depth=2')
}
export async function getProductBySlug(slug: string) {
  return fetchCMS<{ docs: any[] }>(`/products?where[slug][equals]=${slug}&depth=2`)
}
export async function getAllProducts() {
  return fetchCMS<{ docs: any[] }>('/products?depth=1&limit=20')
}
