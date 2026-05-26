'use client'

import { Users } from 'lucide-react'

export default function TeamSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-900 to-dark-800 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="inline-block px-4 py-2 bg-primary-600/20 border border-primary-500/50 rounded-full mb-4">
              <span className="text-primary-300 text-sm font-semibold">Our Team</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              Passionate Professionals United by Purpose
            </h2>

            <p className="text-lg text-dark-200 mb-6 leading-relaxed">
              Our team comprises experienced event managers, sports professionals, creative designers, and logistics experts. Each member brings unique expertise and unwavering commitment to excellence.
            </p>

            <div className="space-y-4 mb-8">
              <div>
                <p className="text-primary-300 font-semibold mb-2">Expertise Areas</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Event Planning',
                    'Sports Management',
                    'Logistics',
                    'Marketing',
                    'Operations',
                    'Safety & Compliance',
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 bg-primary-600/30 border border-primary-500/50 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-dark-300">
              Together, we turn visions into reality and create moments that last a lifetime.
            </p>
          </div>

          {/* Team Stats */}
          <div className="space-y-6">
            <div className="bg-primary-600/20 border border-primary-500/50 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <Users size={32} className="text-primary-400" />
                <div>
                  <p className="text-3xl font-bold">10+</p>
                  <p className="text-dark-300">Dedicated Professionals</p>
                </div>
              </div>
              <p className="text-dark-300">Expert team with diverse skill sets and backgrounds</p>
            </div>

            <div className="bg-primary-600/20 border border-primary-500/50 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">🏅</span>
                <div>
                  <p className="text-3xl font-bold">50+</p>
                  <p className="text-dark-300">Successful Events</p>
                </div>
              </div>
              <p className="text-dark-300">Proven track record of excellence and reliability</p>
            </div>

            <div className="bg-primary-600/20 border border-primary-500/50 rounded-2xl p-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-4xl">⭐</span>
                <div>
                  <p className="text-3xl font-bold">95%</p>
                  <p className="text-dark-300">Client Satisfaction</p>
                </div>
              </div>
              <p className="text-dark-300">Consistently delivering exceptional results</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
