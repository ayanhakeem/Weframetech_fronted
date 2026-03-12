import type { Metadata } from 'next'
import './globals.css'
import { CartProvider } from '@/components/cart/CartProvider'
import { Navbar } from '@/components/layout/Navbar'

export const metadata: Metadata = {
  title: {
    default: 'Cards Against Humanity',
    template: '%s | Cards Against Humanity',
  },
  description:
    'Cards Against Humanity is a fill-in-the-blank party game that turns your awkward personality and lackluster social skills into hours of fun!',
  openGraph: {
    type: 'website',
    siteName: 'Cards Against Humanity',
    title: 'Cards Against Humanity',
    description: 'A fill-in-the-blank party game for horrible people.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Navbar />
          <main id="maincontent">{children}</main>
        </CartProvider>
      </body>
    </html>
  )
}
