'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Play, X } from 'lucide-react'

export default function HeroBanner() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-dark-900 via-primary-900 to-dark-900 py-16 sm:py-20 md:py-28 lg:py-32 px-4 sm:px-6 lg:px-8" aria-label="Hero section">
      {/* Background Pattern */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Content */}
          <div className="text-white order-2 lg:order-1">
            <div className="mb-4 md:mb-6">
              <h2 className="text-primary-400 text-base md:text-lg font-semibold">Welcome to Outpro.India</h2>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 md:mb-6 leading-tight">
              Engineering Extraordinary <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">Sports Experiences</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-dark-200 mb-6 md:mb-8 leading-relaxed max-w-lg">
              From grassroots tournaments to corporate leagues, adventure challenges to institutional sports fests. We transform ideas into adrenaline-driven experiences that inspire participation, teamwork, and celebration.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 mb-8 md:mb-12">
              <Link
                href="/contact"
                className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary-600 to-primary-700 text-white rounded-lg font-semibold hover:from-primary-700 hover:to-primary-800 transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg hover:shadow-xl active:scale-95 text-sm md:text-base"
              >
                Get Started
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </Link>

              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-dark-900 transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base"
                aria-label="Play demo video"
              >
                <Play size={20} fill="currentColor" aria-hidden="true" />
                Watch Demo
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 md:gap-8">
              <div>
                <p className="text-2xl md:text-3xl font-bold text-white">50+</p>
                <p className="text-dark-300 text-xs md:text-sm">Events Managed</p>
              </div>
              <div className="w-px h-10 bg-primary-600/50" />
              <div>
                <p className="text-2xl md:text-3xl font-bold text-white">10K+</p>
                <p className="text-dark-300 text-xs md:text-sm">Participants</p>
              </div>
              <div className="w-px h-10 bg-primary-600/50" />
              <div>
                <p className="text-2xl md:text-3xl font-bold text-white">95%</p>
                <p className="text-dark-300 text-xs md:text-sm">Satisfaction</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative h-64 sm:h-80 md:h-full min-h-[300px] md:min-h-[420px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl order-1 lg:order-2">
            <img
              src="/images/welcometo_outpro.png"
              alt="Outpro.India - Engineering extraordinary sports and adventure experiences"
              className="w-full h-full object-cover"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" aria-hidden="true" />
          </div>
        </div>
      </div>


      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="text-white/60 text-sm">Scroll to explore</div>
      </div>

      {/* Video Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 transition-all duration-300">
          <div className="relative w-full max-w-4xl bg-dark-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-black/90 text-white rounded-full transition-colors focus:outline-none"
              aria-label="Close video player"
            >
              <X size={24} />
            </button>

            {/* Video Player */}
            <div className="aspect-video w-full">
              <video
                src="/videos/watchDemo.mp4"
                className="w-full h-full object-cover"
                autoPlay
                muted
                loop
                controls
                playsInline
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
