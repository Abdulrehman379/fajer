"use client"
import React from 'react'
import Link from 'next/link'

const Home: React.FC = () => {
  return (
    <div>
      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
        <div>
          <h2 className="text-4xl font-extrabold mb-4">We build digital products that scale</h2>
          <p className="text-lg text-slate-700 mb-6">
            Mantech helps startups and enterprises design, develop, and launch modern web applications.
            Focused on performance, accessibility, and maintainability.
          </p>

          <div className="flex gap-4">
            <Link href="/services" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-md shadow hover:bg-indigo-700">Our Services</Link>
            <Link href="/contact" className="inline-block border border-indigo-600 text-indigo-600 px-5 py-3 rounded-md hover:bg-indigo-50">Get in touch</Link>
          </div>
        </div>

        <div>
          <img src="/nextjs.jpg"
           alt="Hero" 
          className="w-48px rounded-lg shadow-lg object-cover h-80" />
        </div>
      </section>

      {/* Features */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-6">What we deliver</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-pink-400 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Product Strategy</h4>
            <p className="text-slate-600 text-sm">Market research, discovery workshops, roadmap planning.</p>
          </div>

          <div className="p-6 bg-blue-400 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Design & UX</h4>
            <p className="text-slate-600 text-sm">User-centred interfaces, prototypes, and visual systems.</p>
          </div>

          <div className="p-6 bg-green-400 rounded-lg shadow">
            <h4 className="font-semibold mb-2">Engineering</h4>
            <p className="text-slate-600 text-sm">Modern stack, test coverage, continuous delivery.</p>
          </div>
        </div>
      </section>

      {/* Case highlight */}
      <section className="bg-gradient-to-r from-sky-50 to-white p-6 rounded-lg shadow-inner">
        <div className="md:flex md:items-center md:gap-6">
          <img src="/E-commerce.png" alt="Case" className="w-full md:w-64 h-40 rounded-lg object-cover mb-4 md:mb-0" />
          <div>
            <h4 className="text-xl font-semibold">Case study: E-commerce redesign</h4>
            <p className="text-slate-700">We increased conversion rate by 28% through faster pages, improved checkout UX, and A/B testing.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
