'use client'

import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { COMPANY_INFO } from '@/lib/constants'

export default function ContactInfo() {
  const contactMethods = [
    {
      icon: MapPin,
      title: 'Location',
      details: COMPANY_INFO.address,
      action: (
        <a
          href="https://www.google.com/maps/search/?api=1&query=Outpro+India+Jaipur"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 font-medium hover:text-primary-700 inline-block"
        >
          Get Directions →
        </a>
      ),
    },
    {
      icon: Phone,
      title: 'Phone',
      details: COMPANY_INFO.phone,
      action: (
        <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} className="text-primary-600 font-medium hover:text-primary-700">
          Call Now →
        </a>
      ),
    },
    {
      icon: Mail,
      title: 'Email',
      details: COMPANY_INFO.email,
      action: (
        <a href={`mailto:${COMPANY_INFO.email}`} className="text-primary-600 font-medium hover:text-primary-700">
          Email Us →
        </a>
      ),
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: 'Mon - Sat: 9AM - 6PM IST',
      action: (
        <Link href="/contact#contact-form" className="text-primary-600 font-medium hover:text-primary-700">
          Schedule Call →
        </Link>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      {contactMethods.map((method, index) => {
        const Icon = method.icon
        return (
          <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Icon size={28} className="text-primary-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-dark-900 mb-1">{method.title}</h3>
                <p className="text-dark-600 mb-3">{method.details}</p>
                <div>{method.action}</div>
              </div>
            </div>
          </div>
        )
      })}

      {/* FAQ */}
      <div className="bg-gradient-to-br from-dark-900 to-dark-800 rounded-2xl p-8 text-white mt-8">
        <h3 className="font-bold text-lg mb-4">Frequently Asked Questions</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <span className="text-primary-400 font-bold">Q:</span>
            <span>What&apos;s your response time?</span>
          </li>
          <li className="flex items-start gap-3 text-dark-300 ml-8">
            <span>We typically respond within 24 hours during business hours.</span>
          </li>

          <li className="flex items-start gap-3 mt-4">
            <span className="text-primary-400 font-bold">Q:</span>
            <span>Do you handle events outside Jaipur?</span>
          </li>
          <li className="flex items-start gap-3 text-dark-300 ml-8">
            <span>Yes! We manage events across India and internationally.</span>
          </li>

          <li className="flex items-start gap-3 mt-4">
            <span className="text-primary-400 font-bold">Q:</span>
            <span>What&apos;s your minimum project budget?</span>
          </li>
          <li className="flex items-start gap-3 text-dark-300 ml-8">
            <span>We work with organizations of all sizes and budgets.</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
