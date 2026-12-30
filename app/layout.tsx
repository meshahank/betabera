import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Manjari, Playwrite_IT_Moderna } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
  axes: ['opsz', 'wdth'],
})

// Used only for the opening "hello" and the closing sign-off
const playwrite = Playwrite_IT_Moderna({
  weight: '300',
  variable: '--font-playwrite',
  display: 'swap',
})

const manjari = Manjari({
  weight: '400',
  subsets: ['malayalam'],
  variable: '--font-manjari',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  title: 'Beta Bera — A creative studio that works in golden light',
  description:
    'Beta Bera is a full-service creative agency: branding, production, motion 3D, VFX, CGI ads and growth for brands that want to glow.',
  generator: 'v0.app',
  openGraph: {
    title: 'Beta Bera — Creative studio',
    description: 'Branding, production, motion 3D, VFX, CGI ads and growth.',
    type: 'website',
  },
  icons: {
    icon: [{ url: '/icon.png', type: 'image/png' }],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#4d0604',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${playwrite.variable} ${manjari.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
