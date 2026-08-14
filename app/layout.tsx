import type { Metadata, Viewport } from 'next'
import '../styles/global.css'
import iconLight from '@/public/images/icons/favicon-32x32.png'
import iconDark from '@/public/images/icons/icon-dark.png'
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { AuthGuard } from '@/components/user-check'
// import "@neondatabase/auth/ui/css"
// import { Providers } from "./providers"

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'eCitizen | Welcome',
  description: 'Government of Kenya services simplified',
  icons: {
    icon: [
      {
        rel: 'icon',
        media: '(prefers-color-scheme: light)',
        url: iconLight.src,
        type: 'image/png',
        sizes: '32x32',
      },
      {
        rel: 'icon',
        media: '(prefers-color-scheme: dark)',
        url: iconDark.src,
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/images/icons/favicon-32x32.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/images/icons/apple-icon.png',
  },
  twitter: {
    card: "summary_large_image",
  },
  openGraph: {
    url: "https://ecitizen-gamma-two-34.vercel.app/",
    images: [
      {
        width: 1200,
        height: 630,
        url: "https://raw.githubusercontent.com/kendax",
      },
    ],
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="antialiased">
        <AuthGuard>
        {children}
        </AuthGuard>
      </body>
    </html>
  )
}
