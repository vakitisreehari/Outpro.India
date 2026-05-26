'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function CallToAction() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-primary-700">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
          Ready to Create Something Extraordinary?
        </h2>
        <p className="text-xl text-primary-100 mb-8">
          Let&apos;s discuss your next sports or adventure event and transform your vision into an unforgettable experience.
        </p>
        <Link
          href="/contact"
          className="inline-flex px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-dark-50 transition-colors duration-300 items-center gap-2 group"
        >
          Get In Touch Today
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  )
}
