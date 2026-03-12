import type { Metadata } from 'next'
import Link from 'next/link'
import { getHomepage, getAllProducts } from '@/lib/cms'
import { Footer } from '@/components/layout/Footer'
import { ProductGrid } from '@/components/product/ProductGrid'
import { StuffWeveDone } from '@/components/home/StuffWeveDone'
import { FAQ } from '@/components/home/FAQ'
import { EmailSignup } from '@/components/home/EmailSignup'

export const metadata: Metadata = {
  title: 'Cards Against Humanity',
  description:
    'A fill-in-the-blank party game that turns your awkward personality and lackluster social skills into hours of fun.',
}

/* ── Fallback data (shown when CMS is offline) ────────── */
const FALLBACK_PRODUCTS = [
  {
    title: 'Cards Against Humanity',
    tagline: "America's #1 gerbil coffin.",
    href: '/products/cards-against-humanity',
    cta: 'Buy Now',
    images: [
      'https://img.cah.io/images/vc07edlh/production/69d14a8c4c8084841b5f3437eb8a06124162dc0d-660x1270.png?auto=format&q=75&w=300',
      'https://img.cah.io/images/vc07edlh/production/63e9bcc5935e9cae00a4a9594d3637d89608c443-660x1270.png?auto=format&q=75&w=300',
    ],
  },
  {
    title: 'Family Edition',
    tagline: 'Play CAH with your kids.',
    href: '/products/family-edition',
    cta: 'Buy Family Edition',
    images: [
      'https://img.cah.io/images/vc07edlh/production/048109f3bcd6e2c21cb041f9e5d0ddeac9c3de2f-716x1294.png?auto=format&q=75&w=300',
    ],
  },
  {
    title: 'Expansions',
    tagline: 'Moooooore cards!',
    href: '/shop/expansions',
    cta: 'Buy Expansions',
    images: [
      'https://img.cah.io/images/vc07edlh/production/6122ebf50190e25b00cbfd9d7960671bf6a0c054-660x1200.png?auto=format&q=75&w=300',
      'https://img.cah.io/images/vc07edlh/production/e92ecce7e13c7339aa9bb54f7909e1cd9f7a8cd2-660x1200.png?auto=format&q=75&w=300',
    ],
  },
  {
    title: '$5 Packs',
    tagline: "For whatever you're into.",
    href: '/shop/packs',
    cta: 'Buy $5 Packs',
    images: [
      'https://img.cah.io/images/vc07edlh/production/41556c5c773ab42a27824ae1c8c73315653de2bf-660x1200.png?auto=format&q=75&w=300',
      'https://img.cah.io/images/vc07edlh/production/83bdf2fb8ba74ceca463163373d12d9ff432230b-660x1200.png?auto=format&q=75&w=300',
    ],
  },
  {
    title: 'Other Stuff',
    tagline: 'What is this stuff?',
    href: '/shop/other-stuff',
    cta: 'Find Out',
    images: [
      'https://img.cah.io/images/vc07edlh/production/157834f4caa229fab3949ffb256acc950bf07eb3-660x1200.png?auto=format&q=75&w=300',
      'https://img.cah.io/images/vc07edlh/production/e67c712735852fa2228e1adebbbe24dfae58e8c8-660x1200.png?auto=format&q=75&w=300',
    ],
  },
]

const FALLBACK_STUFF = [
  {
    label: 'Read',
    title: 'Black Friday 2018',
    tagline: 'Holy fuck we had some deals.',
    href: '#99-off-sale',
    image:
      'https://img.cah.io/images/vc07edlh/production/c1f921d8c8fd60969110124ebb20ad5d9878861c-1080x1080.png?auto=format&q=75&w=300',
  },
  {
    label: 'Read',
    title: 'Science Scholarship',
    tagline: 'A full-tuition scholarship for women.',
    href: '#science-scholarship',
    image:
      'https://img.cah.io/images/vc07edlh/production/31fcc3f68a626462e5707bcc5ce19ee716f2e173-1080x1080.png?auto=format&q=75&w=300',
  },
  {
    label: 'Read',
    title: 'Holiday Hole',
    tagline: 'You paid us to dig a big hole in the ground.',
    href: '#holiday-hole',
    image:
      'https://img.cah.io/images/vc07edlh/production/1acdec5a623b0761a127ac03492b998879ead549-680x680.png?auto=format&q=75&w=300',
  },
]

const FALLBACK_FAQ = [
  {
    q: 'Where can I buy Cards Against Humanity?',
    a: 'Our products are available all over the place, such as our webstore, Amazon, and at many retailers.',
  },
  {
    q: "Can I still buy it even if I'm not in America?",
    a: 'We make localized versions for Canada, Australia, and the UK, plus an International Edition.',
  },
  {
    q: 'How do I play Cards Against Humanity?',
    a: 'The game is simple. Each round, one player asks a question with a black card, and everyone else answers with their funniest white card.',
  },
  {
    q: 'Do you sell expansions?',
    a: 'Yes! We sell large boxed expansions and dozens of small themed packs.',
  },
  {
    q: "I bought something from you and now there's a problem.",
    a: "Take a deep breath. Go to our webstore FAQ, and if that doesn't help, email us at Mail@CardsAgainstHumanity.com",
  },
  {
    q: 'Are the expansions available as free downloads like the main game?',
    a: 'No. We need to make money somehow.',
  },
]

export default async function HomePage() {
  const [homepageData, productsData] = await Promise.all([
    getHomepage(),
    getAllProducts(),
  ])

  const page = homepageData?.docs?.[0]
  const cmsProducts = productsData?.docs

  const products =
    cmsProducts && cmsProducts.length > 0 ? cmsProducts : FALLBACK_PRODUCTS
  const stuffItems =
    page?.stuffWeveDone?.length > 0 ? page.stuffWeveDone : FALLBACK_STUFF
  const faqItems = page?.faq?.length > 0 ? page.faq : FALLBACK_FAQ

  return (
    <div className="bg-black">
      <div className="pt-16" />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="border-b border-gray-900 px-6 py-16 text-center md:py-24">
        <h1 className="mb-4 text-5xl font-black uppercase tracking-tight md:text-7xl">
          {page?.hero?.headline || 'Cards Against Humanity'}
        </h1>

        <p className="mb-10 text-xl italic text-gray-300 md:text-2xl">
          {page?.hero?.tagline || '"Bad." — NPR'}
        </p>

        {/* suit icons */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-4 text-2xl"
          aria-hidden="true"
        >
          {['♠', '♥', '♣', '♦', '♠', '♥', '♣', '♦', '♠'].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>

        <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-gray-200 md:text-lg">
          <strong>Cards Against Humanity</strong>{' '}
          {page?.hero?.description ||
            'is a fill-in-the-blank party game that turns your awkward personality and lackluster social skills into hours of fun! Wow.'}
        </p>

        <p className="mb-8 text-xl italic text-gray-300 md:text-2xl">
          {page?.hero?.tagline2 || '"Stupid." — Bloomberg'}
        </p>

        <p className="mx-auto max-w-xl text-sm leading-relaxed text-gray-400 md:text-base">
          {page?.hero?.subtext ||
            'The game is simple. Each round, one player asks a question from a black card, and everyone else answers with their funniest white card.'}
        </p>
      </section>

      {/* ── BUY THE GAME ─────────────────────────────────── */}
      <section className="border-b border-gray-900 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-12 text-2xl font-bold uppercase tracking-wider md:text-3xl">
            {page?.buyHeading || 'Buy the game.'}
          </h2>
          <ProductGrid products={products} />
        </div>
      </section>

      {/* ── STEAL THE GAME ───────────────────────────────── */}
      <section className="border-b border-gray-900 px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-6 text-2xl font-bold uppercase tracking-wider md:text-3xl">
            {page?.stealHeading || 'Steal the game.'}
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-gray-300 md:text-base">
            Since day one, Cards Against Humanity has been available as a free
            download on our website. You can download the PDFs and printing
            instructions right here—all you need is a printer, scissors, and a
            prehensile appendage.
          </p>
          <p className="mb-8 text-xs text-gray-600">
            Please note: there&apos;s no legal way to use these PDFs to make
            money, so don&apos;t ask.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/download"
              className="bg-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
            >
              Download Files
            </a>
            <a
              href="/download"
              className="border border-white px-8 py-3 text-sm font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black"
            >
              Download
            </a>
          </div>
        </div>
      </section>

      {/* ── STUFF WE'VE DONE ─────────────────────────────── */}
      <StuffWeveDone items={stuffItems} />

      {/* ── EMAIL SIGNUP ─────────────────────────────────── */}
      <EmailSignup />

      {/* ── FAQ ──────────────────────────────────────────── */}
      <FAQ items={faqItems} />

      {/* ── FOOTER ───────────────────────────────────────── */}
      <Footer />
    </div>
  )
}
