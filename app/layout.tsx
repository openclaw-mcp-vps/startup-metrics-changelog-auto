import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ChangelogAI — Auto-generate changelogs from commits & metrics',
  description: 'Connect GitHub and analytics tools to automatically create customer-facing changelogs with feature descriptions and usage impact. Built for solo founders and small SaaS teams.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f314a43f-c11f-44b1-8b4a-d3e32771364c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
