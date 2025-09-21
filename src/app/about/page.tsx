"use client"
import React from 'react'

const About: React.FC = () => {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-3xl font-bold mb-3">About Pro Agency</h2>
        <p className="text-slate-700">
          Humari agency product-focused engineering aur design provide karti hai. Hum focus karte hain
          on building scalable, maintainable systems with clear product outcomes.
        </p>
      </section>

      <section className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-2xl font-semibold mb-4">Mission</h3>
        <p className="text-slate-700 mb-4">
          Hamara mission hai ke hum clients ko aise digital products dein jo unke business goals ko measurably improve karen.
          Hum data-driven decisions, user research, aur iterative delivery follow karte hain.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <img src="/office.jpg" alt="Office" className="rounded-lg object-cover h-48 w-full" />
          <img src="/workshop.jpg" alt="Workshop" className="rounded-lg object-cover h-48 w-full" />
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4">Our Team</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="text-center bg-sky-400 p-4 rounded-lg shadow">
            <img src="/asif.jpg" alt="Jane" className="mx-auto w-28 h-28 rounded-full object-cover mb-3" />
            <div className="font-semibold">Mian Muhammad Asif Langrah</div>
            <div className="text-sm text-slate-500">Country Manager Mantech (Generative Artifical Intelligence ,Blockchain & Metaverse Developer)</div>
          </div>

          <div className="text-center bg-sky-400 p-4 rounded-lg shadow">
            <img src="/basit.png" alt="Ali" className="mx-auto w-28 h-28 rounded-full object-cover mb-3" />
            <div className="font-semibold">Abdul Basit</div>
            <div className="text-sm text-slate-500">AI-Automation-Expert</div>
          </div>

          <div className="text-center bg-sky-400 p-4 rounded-lg shadow">
            <img src="/hero.jpg" alt="Sara" className="mx-auto w-28 h-28 rounded-full object-cover mb-3" />
            <div className="font-semibold">Abdul Rehman</div>
            <div className="text-sm text-slate-500">AI-Automation-Expert</div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
