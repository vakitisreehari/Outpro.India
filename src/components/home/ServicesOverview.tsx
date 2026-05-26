"use client"

import Link from 'next/link'
import { Trophy, Zap, Users, Target } from 'lucide-react'

export default function ServicesOverview() {
  const services = [
    {
      icon: Trophy,
      title: 'Tournament Management',
      description: 'Professional organization and execution of sports tournaments at all levels - from grassroots to elite competitions.',
    },
    {
      icon: Zap,
      title: 'Corporate Events',
      description: 'Tailored corporate leagues, team-building sports events, and wellness initiatives for organizations.',
    },
    {
      icon: Users,
      title: 'Adventure Challenges',
      description: 'Exciting outdoor adventure experiences including obstacle courses, adventure races, and team expeditions.',
    },
    {
      icon: Target,
      title: 'Sports Fest',
      description: 'Comprehensive institutional sports festivals with multiple events, logistics, and crowd management.',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
            <span className="text-primary-700 text-sm font-semibold">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 mb-6">
            Comprehensive Event Solutions
          </h2>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            From concept to execution, we deliver world-class sports and adventure experiences with meticulous attention to detail.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            const slug = service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            return (
              <Link
                key={index}
                href={`/services#${slug}`}
                className="group block p-8 bg-dark-50 border border-dark-200 rounded-2xl hover:border-primary-500 hover:shadow-lg transition-all duration-300"
                aria-label={`Learn more about ${service.title}`}
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-dark-900 mb-3">{service.title}</h3>
                <p className="text-dark-600 leading-relaxed">{service.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-primary-600 font-semibold">
                  Learn more →
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
