import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'AR Store - AI Automation Expert',
  description: 'Professional agency website built with Next.js 15 + Tailwind CSS',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <header className="bg-white shadow">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-sky-400 rounded-full flex items-center justify-center text-white font-bold">AR</div>
              <div>
                <h1 className="text-lg font-semibold">Abdul Rehman</h1>
                <p className="text-xs text-slate-500">AI-Automation.expert</p>
              </div>
            </div>

            <nav className="space-x-6 text-sm">
              <Link href="/" className="hover:text-indigo-600">Home</Link>
              <Link href="/about" className="hover:text-indigo-600">About</Link>
              <Link href="/services" className="hover:text-indigo-600">Services</Link>
              <Link href="/contact" className="hover:text-indigo-600">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-10">
          {children}
        </main>

        <footer className="bg-white border-t">
          <div className="max-w-6xl mx-auto px-6 py-6 text-sm text-slate-600 flex flex-col md:flex-row justify-between items-center">
            <div>© {new Date().getFullYear()} Abdul Rehman. All rights reserved.</div>
            <div className="mt-3 md:mt-0">Built with Next.js · Tailwind CSS</div>
          </div>
        </footer>
      </body>
    </html>
  )
}
