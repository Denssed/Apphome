import type { Metadata } from 'next'
import { Fraunces, DM_Mono } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['300', '600', '900'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  weight: ['400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Apphome',
  description: 'Tu colección de mini-aplicaciones',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${fraunces.variable} ${dmMono.variable}`}>
      <body className="bg-[#f5f0e8] text-[#1a1510] min-h-screen font-mono">
        {children}
      </body>
    </html>
  )
}
