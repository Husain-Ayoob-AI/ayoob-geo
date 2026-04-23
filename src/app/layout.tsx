import type { Metadata } from 'next'
import '@/styles/globals.css'
import AnimatedNav from '@/components/ui/AnimatedNav'
import CustomCursor from '@/components/ui/CustomCursor'

export const metadata: Metadata = {
  title: 'TERRASONICS v2 — The Planet as a Cultural Instrument',
  description:
    'Navigate a real Earth globe and hear the music of 22 cultural regions across 7 historical eras. Ayoob Geo.',
  keywords: ['world music', 'cultural', 'globe', 'interactive', 'audio', 'history'],
  openGraph: {
    title: 'TERRASONICS v2',
    description: 'Hear the world through time. 22 cultures. 7 eras. One Earth.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-void text-white antialiased">
        <CustomCursor />
        <AnimatedNav />
        <main>{children}</main>
      </body>
    </html>
  )
}
