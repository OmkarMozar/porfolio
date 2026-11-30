import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import Header from './components/Header'
import Footer from './components/Footer'
import { ThemeProvider } from '@/components/theme-provider'
import { siteUrl } from '@/lib/site'
import { Analytics } from '@vercel/analytics/next'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const description = 'Omkar Mozar is a Senior Staff Software Engineer in Pune, India, building distributed systems, production AI agents, scalable SaaS, and cloud data platforms.'

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Omkar Mozar',
    url: siteUrl.toString(),
    jobTitle: 'Senior Staff Software Engineer',
    description,
    knowsAbout: [
      'Agentic AI', 'Generative AI', 'Amazon Bedrock', 'AWS Strands', 'Model Context Protocol',
      'Distributed systems', 'System design', 'Multi-tenant SaaS', 'Performance engineering',
      'Java', 'Python', 'Go', 'Apache Kafka', 'Snowflake', 'AWS', 'GCP', 'Azure',
    ],
    sameAs: ['https://www.linkedin.com/in/omkar-mozar', 'https://github.com/OmkarMozar'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Omkar Mozar — Senior Staff Software Engineer',
    url: siteUrl.toString(),
    author: { '@type': 'Person', name: 'Omkar Mozar', url: siteUrl.toString() },
    inLanguage: 'en',
  },
]

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: 'Omkar Mozar | Senior Staff Software Engineer — AI & Distributed Systems',
  description,
  keywords: ['Omkar Mozar', 'Senior Staff Software Engineer', 'Agentic AI', 'Distributed Systems', 'System Design', 'Amazon Bedrock', 'MCP', 'Java', 'Python', 'Go', 'Pune'],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Omkar Mozar | Senior Staff Software Engineer',
    description,
    url: siteUrl,
    siteName: 'Omkar Mozar',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Omkar Mozar — Senior Staff Software Engineer' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Omkar Mozar | Senior Staff Software Engineer',
    description,
    images: [{ url: '/opengraph-image', alt: 'Omkar Mozar — Senior Staff Software Engineer' }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  generator: 'v0.app',
}

export const viewport = {
  themeColor: '#090b09',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {structuredData.map((schema) => (
          <script key={schema['@type']} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
        ))}
      </head>
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
