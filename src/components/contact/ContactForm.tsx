'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    eventType: '',
    message: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setFormData({ name: '', email: '', phone: '', company: '', eventType: '', message: '' })
          setSubmitted(false)
        }, 3000)
        return
      }

      // Fallback to mailto
      const subject = encodeURIComponent(`Event Inquiry from ${formData.name || 'Website'}`)
      const bodyLines = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Company: ${formData.company}`,
        `Event Type: ${formData.eventType}`,
        '',
        `${formData.message}`,
      ]
      const body = encodeURIComponent(bodyLines.join('\n'))
      const mailto = `mailto:info@outpro.india?subject=${subject}&body=${body}`
      window.location.href = mailto
    } catch (err) {
      // Fallback to mailto on error
      const subject = encodeURIComponent(`Event Inquiry from ${formData.name || 'Website'}`)
      const bodyLines = [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Phone: ${formData.phone}`,
        `Company: ${formData.company}`,
        `Event Type: ${formData.eventType}`,
        '',
        `${formData.message}`,
      ]
      const body = encodeURIComponent(bodyLines.join('\n'))
      const mailto = `mailto:info@outpro.india?subject=${subject}&body=${body}`
      window.location.href = mailto
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form id="contact-form" onSubmit={handleSubmit} className="space-y-4 md:space-y-6" noValidate>
      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm" role="alert">
          {error}
        </div>
      )}

      {submitted && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm" role="status" aria-live="polite">
          Thank you! Your message has been sent successfully. We&apos;ll get back to you within 24 hours.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label htmlFor="name" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
            Full Name <span aria-label="required">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            aria-required="true"
            className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm md:text-base text-dark-900"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
            Email Address <span aria-label="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            aria-required="true"
            className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm md:text-base text-dark-900"
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm md:text-base text-dark-900"
            placeholder="+91 XXXXXXXXXX"
          />
        </div>

        <div>
          <label htmlFor="company" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
            Company/Organization
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm md:text-base text-dark-900"
            placeholder="Company name"
          />
        </div>
      </div>

      <div>
        <label htmlFor="eventType" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
          Event Type <span aria-label="required">*</span>
        </label>
        <select
          id="eventType"
          name="eventType"
          value={formData.eventType}
          onChange={handleChange}
          required
          aria-required="true"
          className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none text-sm md:text-base text-dark-900"
        >
          <option value="" className="text-dark-900 bg-white">Select event type</option>
          <option value="tournament" className="text-dark-900 bg-white">Tournament</option>
          <option value="corporate" className="text-dark-900 bg-white">Corporate Event</option>
          <option value="adventure" className="text-dark-900 bg-white">Adventure Challenge</option>
          <option value="festival" className="text-dark-900 bg-white">Sports Festival</option>
          <option value="other" className="text-dark-900 bg-white">Other</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm md:text-base font-semibold text-dark-900 mb-2">
          Message <span aria-label="required">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          aria-required="true"
          rows={5}
          className="w-full px-4 py-2.5 md:py-3 bg-white border border-dark-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all outline-none resize-none text-sm md:text-base text-dark-900"
          placeholder="Tell us about your event..."
        />
      </div>

      <button
        type="submit"
        className="w-full px-6 py-3 md:py-3.5 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 text-sm md:text-base"
        disabled={submitted || isLoading}
        aria-busy={isLoading}
      >
        {isLoading ? 'Sending...' : submitted ? 'Message Sent!' : 'Send Message'}
      </button>

      <p className="text-xs md:text-sm text-dark-600 text-center">
        We&apos;ll get back to you within 24 hours. Your information is secure and never shared.
      </p>
    </form>
  )
}
