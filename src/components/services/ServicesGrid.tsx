'use client'

import Link from 'next/link'
import { Trophy, Zap, Users, Target, Compass, Shield } from 'lucide-react'

export default function ServicesGrid() {
  const services = [
    {
      icon: Trophy,
      title: 'Tournament Management',
      description: 'End-to-end organization of sports tournaments at all levels',
      features: ['Scheduling', 'Venue Selection', 'Judging', 'Awards'],
    },
    {
      icon: Zap,
      title: 'Corporate Events',
      description: 'Customized corporate sports and wellness programs',
      features: ['Team Building', 'Sports Leagues', 'Wellness', 'Team Events'],
    },
    {
      icon: Users,
      title: 'Adventure Challenges',
      description: 'Thrilling outdoor adventure experiences',
      features: ['Obstacle Courses', 'Adventure Races', 'Expeditions', 'Team Events'],
    },
    {
      icon: Target,
      title: 'Sports Fests',
      description: 'Comprehensive institutional sports festivals',
      features: ['Multi-Event', 'Organization', 'Coordination', 'Logistics'],
    },
    {
      icon: Compass,
      title: 'Event Planning',
      description: 'Strategic planning and consultation services',
      features: ['Concept', 'Budget', 'Timeline', 'Execution'],
    },
    {
      icon: Shield,
      title: 'Safety & Compliance',
      description: 'Professional safety management and compliance',
      features: ['Risk Assessment', 'Safety Protocols', 'Medical Support', 'Insurance'],
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
            <span className="text-primary-700 text-sm font-semibold">Our Services</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-dark-900 mb-6">
            Comprehensive Service Portfolio
          </h1>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            Everything you need for world-class sports and adventure events
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group bg-dark-50 border border-dark-200 rounded-2xl p-8 hover:border-primary-500 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow">
                  <Icon size={28} className="text-white" />
                </div>

                <h3 className="text-2xl font-bold text-dark-900 mb-3">{service.title}</h3>
                <p className="text-dark-600 mb-6 leading-relaxed">{service.description}</p>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-primary-600 mb-3">Key Features</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, i) => (
                      <li key={i} className="text-sm text-dark-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary-600 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className="inline-flex text-primary-600 font-semibold hover:text-primary-700 group/link"
                >
                  Learn More
                  <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
