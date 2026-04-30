import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'IPEP — Igreja Pentecostal do Evangelho Pleno',
  description: 'Um lugar de adoração genuína, ensino bíblico sólido e encontros reais com o Espírito Santo.',
  keywords: ['igreja', 'pentecostal', 'evangelho pleno', 'IPEP', 'culto', 'espírito santo'],
  openGraph: {
    title: 'IPEP — Igreja Pentecostal do Evangelho Pleno',
    description: 'Venha encontrar a Presença de Deus.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.variable}>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  )
}
