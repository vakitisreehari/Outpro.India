'use client'

import { Trophy, Users, Clock, Star } from 'lucide-react'

export default function KeyMetrics() {
  const metrics = [
    {
      icon: Trophy,
      value: '50+',
      label: 'Successful Events',
      description: 'Executed across various scales and categories',
    },
    {
      icon: Users,
      value: '10K+',
      label: 'Happy Participants',
      description: 'From across India and abroad',
    },
    {
      icon: Clock,
      value: '5+',
      label: 'Years of Excellence',
      description: 'Consistent quality and innovation',
    },
    {
      icon: Star,
      value: '95%',
      label: 'Client Satisfaction',
      description: 'Industry-leading satisfaction rate',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-dark-900 to-dark-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon
            return (
              <div key={index} className="text-center text-white">
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 bg-primary-600/20 border border-primary-500/50 rounded-2xl flex items-center justify-center">
                    <Icon size={32} className="text-primary-400" />
                  </div>
                </div>
                <div className="text-4xl font-bold mb-2">{metric.value}</div>
                <div className="text-lg font-semibold text-primary-300 mb-2">{metric.label}</div>
                <p className="text-dark-300 text-sm">{metric.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
