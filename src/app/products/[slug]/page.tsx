import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getProductBySlug } from '@/lib/cms'
import { Footer } from '@/components/layout/Footer'
import { AddToCartButton } from '@/components/product/AddToCartButton'

interface Props {
  params: { slug: string }
}

/* ── Fallback for more-cah ────────────────────────────── */
const MORE_CAH = {
  title: 'More Cards Against Humanity',
  price: 2900,
  description:
    'More Cards Against Humanity comes with 600 expansion cards that instantly double the replayability and girth of your deck.',
  bullets: [
    "If you've never bought an expansion and you want more Cards Against Humanity, buy More Cards Against Humanity.",
    "It's got all the best jokes from our old Red Box, Blue Box, and Green Box expansions, plus 50 cards we've never printed before.",
    'Shiny!',
  ],
  images: [
    'https://img.cah.io/images/vc07edlh/production/5e64d25a746ed1ebc9d5025f935fc650a984a105-1400x1260.png?auto=format&q=75&w=600',
  ],
  medusaVariantId: null,
}

const RELATED = [
  {
    title: 'Tales Vol. 1',
    tagline: 'A book of fill-in-the-blank stories to play with your CAH cards.',
    price: 1999,
    href: '/products/tales-vol-1',
    image:
      'https://img.cah.io/images/vc07edlh/production/5de43bd46e3aca7e0dbbe441a5f27de1bb041cda-1401x1261.png?auto=format&q=75&w=300',
  },
  {
    title: 'Shit List',
    tagline:
      'A fresh way to play CAH where YOU write the answers, plus 80 black cards.',
    price: 2299,
    href: '/products/shit-list',
    image:
      'https://img.cah.io/images/vc07edlh/production/06e90cda6bff2b7f23e2998f3c0a18451649fc94-1400x1261.png?auto=format&q=75&w=300',
  },
  {
    title: 'Twists Bundle',
    tagline: "It's like playing for the first time again, four more times.",
    price: 5999,
    href: '/products/twists-bundle',
    image:
      'https://img.cah.io/images/vc07edlh/production/20c0b3d96cc73ad923a6d8d25abf900d688fd80b-2801x2521.png?auto=format&q=75&w=300',
  },
]

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getProductBySlug(params.slug)
  const p = data?.docs?.[0]
  const title = p?.title || 'More Cards Against Humanity'
  return { title, description: p?.description || '' }
}

export default async function ProductPage({ params }: Props) {
  const data = await getProductBySlug(params.slug)
  const cms = data?.docs?.[0]

  // use CMS data, or fallback for more-cah, or 404
  const product =
    cms ||
    (params.slug === 'more-cah' ? MORE_CAH : null)

  if (!product) notFound()

  const price = ((product.price || 2900) / 100).toFixed(0)
  const images: string[] =
    cms?.images?.map((img: any) =>
      typeof img === 'string' ? img : img?.url || img?.image?.url
    ) || product.images || []
  const bullets: string[] =
    cms?.bullets?.map((b: any) => b.text || b) || product.bullets || []

  return (
    <div className="min-h-screen bg-black">
      <div className="pt-16" />

      {/* ── Product ───────────────────────────────────────── */}
      <article className="border-b border-gray-900 px-6 py-12 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
          {/* Images */}
          <div className="space-y-4">
            {images.length > 0 ? (
              images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${product.title} - view ${i + 1}`}
                  className="h-auto w-full"
                  loading={i === 0 ? 'eager' : 'lazy'}
                />
              ))
            ) : (
              <div className="flex aspect-square w-full items-center justify-center bg-gray-900">
                <span className="text-gray-600">No image</span>
              </div>
            )}
          </div>

          {/* Details */}
          <div className="md:sticky md:top-24">
            <h1 className="mb-6 text-3xl font-black uppercase tracking-tight md:text-4xl">
              {product.title}
            </h1>

            <p className="mb-6 text-base leading-relaxed text-gray-200 md:text-lg">
              {product.description}
            </p>

            {bullets.length > 0 && (
              <ul className="mb-8 space-y-3">
                {bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-300">
                    <span className="mt-0.5 flex-shrink-0 text-white">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            <AddToCartButton
              variantId={product.medusaVariantId}
              price={price}
            />
          </div>
        </div>
      </article>

      {/* ── Related ───────────────────────────────────────── */}
      <section className="border-b border-gray-900 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-2xl font-bold uppercase tracking-wider">
            You should check out:
          </h2>

          <div className="space-y-12">
            {RELATED.map((rel, i) => (
              <div key={i} className="border-t border-gray-800 pt-10">
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
                  <div className="md:col-span-2">
                    <h3 className="mb-2 text-xl font-bold">
                      <a href={rel.href} className="hover:underline">
                        {rel.title}
                      </a>
                    </h3>
                    <p className="mb-5 text-sm text-gray-400">{rel.tagline}</p>

                    {/* Stars */}
                    <div
                      className="mb-5 flex gap-1 text-base"
                      aria-label="5 out of 5 stars"
                    >
                      {[...Array(5)].map((_, j) => (
                        <span key={j} aria-hidden="true">
                          ★
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <a
                        href={rel.href}
                        className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
                      >
                        Add to Cart
                      </a>
                      <span className="text-lg font-bold">
                        ${(rel.price / 100).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-center md:justify-end">
                    <a href={rel.href}>
                      <img
                        src={rel.image}
                        alt={rel.title}
                        className="w-32 hover:opacity-90 md:w-48"
                        loading="lazy"
                      />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
