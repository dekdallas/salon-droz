import { Playfair_Display, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-playfair',
  display: 'swap',
})

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['300', '400', '600'],
  variable: '--font-source-serif',
  display: 'swap',
})

export const metadata = {
  title: {
    default: 'Salon Droz | Kelowna Barbershop',
    template: '%s | Salon Droz',
  },
  description:
    "Kelowna's most trusted barber. Roz has been cutting hair in Rutland for decades. Precision cuts, great prices, real community. Book your appointment today.",
  keywords: ['barber Kelowna', 'haircut Kelowna', 'Rutland barber', 'Salon Droz', 'best barber Kelowna'],
  openGraph: {
    title: 'Salon Droz | Kelowna Barbershop',
    description: 'Trusted by Kelowna families for decades.',
    url: 'https://salondroz.ca',
    siteName: 'Salon Droz',
    locale: 'en_CA',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${sourceSerif.variable}`}
    >
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
