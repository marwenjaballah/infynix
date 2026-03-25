import type { Metadata, Viewport } from 'next'
import { Inter, Manrope, Space_Grotesk } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

// Match `index.html` fonts: Space Grotesk (headline), Manrope (body), Inter (labels).
const fontHeadline = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});
const fontBody = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
});
const fontLabel = Inter({
  subsets: ['latin'],
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: 'Infynix - We Build The Systems That Run Your Business',
  description: 'Engineering-first software development for founders, CTOs, and operators. From idea to product to scale.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#080C14',
  width: 'device-width',
  initialScale: 1,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style>{`
          :root {
            --font-headline: ${fontHeadline.style.fontFamily};
            --font-body: ${fontBody.style.fontFamily};
            --font-label: ${fontLabel.style.fontFamily};

            /* Back-compat for existing code that references the old vars */
            --font-syne: ${fontHeadline.style.fontFamily};
            --font-dm-sans: ${fontBody.style.fontFamily};
          }
        `}</style>
      </head>
      <body
        className="font-sans antialiased bg-[#080C14] text-white"
        style={{ fontFamily: 'var(--font-body)' }}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
