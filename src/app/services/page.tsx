"use client"
import React from 'react'

const ServiceCard: React.FC<{ title: string; desc: string; img: string }> = ({ title, desc, img }) => (
  <div className="bg-white rounded-lg shadow overflow-hidden">
    <img src={img} alt={title} className="w-full h-44 object-cover" />
    <div className="p-4">
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-slate-600 text-sm">{desc}</p>
    </div>
  </div>
)

const Services: React.FC = () => {
  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold">Services</h2>
      <p className="text-slate-700">Hum niche services offer karte hain — end-to-end delivery ke saath.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard
          title="Product Strategy"
          desc="Discovery, user research, product roadmaps, prioritization."
          img="product.png"
        />
        <ServiceCard
          title="Design & UX"
          desc="User flows, high-fidelity prototypes, design systems."
          img="/design&ux.jpg"
        />
        <ServiceCard
          title="Engineering"
          desc="Frontend, backend, testing, CI/CD and scalable architecture."
          img="/engineering.jpg"
        />
      </div>

      <section className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-3">How we work</h3>
        <ol className="list-decimal list-inside text-slate-700 space-y-2">
          <li>Kickoff & discovery (1–2 weeks)</li>
          <li>Design sprints & prototyping (2–4 weeks)</li>
          <li>Implementation & iterative releases (ongoing)</li>
          <li>Monitoring, testing & optimization</li>
        </ol>
      </section>
    </div>
  )
}

export default Services
