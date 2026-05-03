import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Receipt OCR for Freelancer Tax Deductions',
  description: 'Mobile-first OCR tool that categorizes receipts, extracts tax-deductible amounts, and exports to QuickBooks or Xero. Built for independent contractors and freelancers.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="e408eb7e-31cf-4da2-a820-e26d25f11e5a"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
