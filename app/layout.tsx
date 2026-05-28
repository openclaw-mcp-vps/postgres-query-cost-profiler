import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PostgreSQL Query Cost Profiler — Track Real Infrastructure Costs',
  description: 'Monitor PostgreSQL queries in production and calculate real infrastructure costs per query, with optimization suggestions for backend developers and DevOps engineers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ff560846-056c-4a5d-853b-24dd443ae6d1"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  )
}
