import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://mananjindal.com'),
  title: 'Manan Jindal — LLM Evaluation & Reliability Architect',
  description:
    'I build the evaluation and reliability layer that turns LLM prototypes into production software — LLM-as-a-judge frameworks, shadow-eval regression gates, hallucination guardrails, observability and inference cost control.',
  // Focused keyword set. A long generalist list dilutes the entity signal and pulls in
  // low-value traffic; these target the specialty that actually commands specialist rates.
  keywords: [
    'LLM Evaluation',
    'LLM-as-a-Judge',
    'AI Reliability Engineering',
    'GenAI Evaluation Framework',
    'LLM Observability',
    'Shadow Evaluation',
    'Hallucination Guardrails',
    'LLMOps Consultant',
    'RAG Evaluation',
    'AI Governance',
    'Responsible AI',
    'GenAI Architect',
    'Full-Stack GenAI Engineering',
    'Corporate GenAI Training',
    'Manan Jindal',
  ],
  authors: [{ name: 'Manan Jindal' }],
  creator: 'Manan Jindal',
  publisher: 'Manan Jindal',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Manan Jindal',
    title: 'Manan Jindal — LLM Evaluation & Reliability Architect',
    description:
      'Your GenAI demo works. I make it reliable enough to ship — evaluation frameworks, regression gates, guardrails and cost control.',
    url: 'https://mananjindal.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Manan Jindal — LLM Evaluation & Reliability Architect',
    description:
      'Your GenAI demo works. I make it reliable enough to ship — evaluation frameworks, regression gates, guardrails and cost control.',
    creator: '@MananJindal18',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'OiH8K0j2mpAU1bgz3fN1uq4hvd5BbWo4Csdcoo0O_WM',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Manan Jindal',
    jobTitle: 'LLM Evaluation & Reliability Architect',
    description: 'LLM Evaluation and Reliability Architect with 15+ years in production systems. Builds evaluation frameworks, regression gates, guardrails and observability for production GenAI.',
    url: 'https://mananjindal.com',
    // TODO: replace with a real headshot — placeholder-user.jpg currently ships as your
    // structured-data image and shows up in rich results.
    image: 'https://mananjindal.com/placeholder-user.jpg',
    sameAs: [
      'https://linkedin.com/in/mananjindal',
      'https://twitter.com/MananJindal18',
      'https://medium.com/@manan_jindal',
      'https://www.pteachtech.in',
    ],
    // Narrow, specialty-aligned. Twenty generic topics tell a search engine you are a generalist;
    // ten specific ones tell it you are the person for a specific query.
    knowsAbout: [
      'LLM Evaluation',
      'LLM-as-a-Judge',
      'Shadow Evaluation & Regression Gates',
      'Hallucination Guardrails',
      'LLM Observability',
      'RAG Systems & RAG Evaluation',
      'LLMOps',
      'Generative AI Architecture',
      'Responsible AI',
      'AI Governance',
      'Inference Cost Optimization',
      'Full-Stack Engineering for AI Systems',
      'Cloud Architecture',
      'Corporate GenAI Training',
    ],
    worksFor: {
      '@type': 'Organization',
      name: 'Manan Jindal Consulting',
    },
  }

  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`} suppressHydrationWarning>
      <body className="font-sans antialiased">
        {/* schema.org Person graph. This object was previously constructed but never
            rendered, so the site shipped with no structured data at all. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
              page_path: window.location.pathname,
            });
          `}
        </Script>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
