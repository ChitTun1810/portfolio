import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChitTun | Software Developer',
  description: 'Portfolio of ChitTun — Software Developer specializing in full-stack web development.',
  keywords: ['ChitTun', 'Software Developer', 'Full Stack', 'React', 'Node.js', 'Portfolio'],
  openGraph: {
    title: 'ChitTun | Software Developer',
    description: 'Building elegant solutions to complex problems.',
    type: 'website',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Outfit:wght@300;400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
