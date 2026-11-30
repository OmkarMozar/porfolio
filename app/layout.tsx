import './globals.css'
import { Inter } from 'next/font/google'
import Header from './components/Header'
import Footer from './components/Footer'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ subsets: ['latin'], display: 'swap' })

export const metadata = {
  title: 'Omkar Mozar — Senior Staff Software Engineer | Agentic AI & Distributed Systems',
  description: 'Omkar Mozar is a Senior Staff Software Engineer building production Agentic AI, distributed systems, and scalable SaaS. 9+ years of experience across Druva, Acquia, Avaya, and OnlineSales.AI.',
  keywords: ['Omkar Mozar', 'Senior Staff Software Engineer', 'Agentic AI', 'Distributed Systems', 'System Design', 'Amazon Bedrock', 'MCP', 'Java', 'Python', 'Go', 'Pune'],
  openGraph: {
    title: 'Omkar Mozar — Senior Staff Software Engineer',
    description: 'Building production AI agents, distributed systems, and scalable SaaS. 9+ years engineering for impact.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Omkar Mozar — Senior Staff Software Engineer',
    description: 'Building production AI agents, distributed systems, and scalable SaaS.',
  },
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
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <Header />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
