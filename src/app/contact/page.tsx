"use client"
import React, { useState } from 'react'

const Contact: React.FC = () => {
  const [success, setSuccess] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // frontend-only demo: show success message
    setSuccess(true)
    setTimeout(() => setSuccess(false), 4000)
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-3">Contact Us</h2>
      <p className="text-slate-700 mb-6">Questions? Project inquiry? Email ya phone pe rabta karein, ya neeche form fill karein.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h4 className="font-semibold mb-2">Email</h4>
          <a href="abdulrehmanbhatti976@gmail.com" className="text-indigo-600 hover:underline">abdulrehmanbhatti976@gmail.com</a>

          <h4 className="font-semibold mt-4 mb-2">Phone</h4>
          <a href="tel:+923458229007" className="text-indigo-600 hover:underline">+92 345 822 9007</a>

          <h4 className="font-semibold mt-4 mb-2">Office</h4>
          <div className="text-slate-600 text-sm">Chiniot, Pakistan</div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow flex items-center justify-center">
          <img src="/hero.jpg" alt="Contact" className="w-full h-84 object-cover rounded" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-4">
        {success && <div className="p-3 bg-green-50 text-green-700 rounded">Thank you — message received (demo).</div>}

        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input required className="w-full border rounded px-3 py-2" placeholder="Apna naam" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input type="email" required className="w-full border rounded px-3 py-2" placeholder="email@example.com" />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Message</label>
          <textarea required rows={5} className="w-full border rounded px-3 py-2" placeholder="Apna paigham yahan likhein"></textarea>
        </div>

        <div className="flex items-center justify-between">
          <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded">Send Message</button>
          <div className="text-sm text-slate-500">Response within 48 hours (demo)</div>
        </div>
      </form>
    </div>
  )
}

export default Contact
