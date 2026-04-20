import type { Metadata } from 'next'
import '../styles/globals.css'

export const metadata: Metadata = {
  title: 'AI Resume Assistant',
  description: 'Intelligent multi-agent AI assistant for resume and AI/ML questions',
  keywords: ['AI', 'resume', 'machine learning', 'career', 'assistant'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-surface min-h-screen antialiased">{children}</body>
    </html>
  )
}
