import type { Metadata } from 'next';
import { Outfit, DM_Sans } from 'next/font/google';
import Providers from './providers';
import './globals.css';
import CookieConsentWrapper from '../components/ui/CookieConsentWrapper';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const outfit = Outfit({
  variable: '--font-outfit-var',
  subsets: ['latin'],
  display: 'swap',
});

const dm = DM_Sans({
  variable: '--font-dm-var',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: 'Provis Biolabs | WHO-GMP Bioreagents & Bio-APIs', template: '%s | Provis Biolabs' },
  description: 'Premium animal-origin-free recombinant bioreagents, therapeutic enzymes & GMP-grade APIs. WHO-GMP · ISO 9001:2015 · Founded 2019 · India & USA.',
  keywords: ['Provis Biolabs', 'bioreagents', 'bio-APIs', 'CDMO', 'WHO-GMP', 'L-Asparaginase', 'Provinase', 'recombinant enzymes', 'animal origin free', 'GMP manufacturing', 'Hyderabad biotech'],
  metadataBase: new URL('https://provisbiolabs.com'),
  openGraph: {
    title: 'Provis Biolabs | Advancing Life Sciences Globally',
    description: 'Premium WHO-GMP certified bioreagents and GMP-grade APIs. Founded 2019 · 10+ products · India & USA.',
    url: 'https://provisbiolabs.com',
    siteName: 'Provis Biolabs',
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: 'Provis Biolabs', description: 'Premium WHO-GMP bioreagents & APIs.' },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${dm.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieConsentWrapper />
      </body>
    </html>
  )
}
