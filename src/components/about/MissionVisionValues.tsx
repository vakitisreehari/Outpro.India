'use client'

import { Target, Eye, Heart, Zap } from 'lucide-react'

export default function MissionVisionValues() {
  const sections = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To transform ideas into adrenaline-driven experiences that inspire participation, teamwork, and celebration across all sporting levels and adventure disciplines.',
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the leading sports and adventure event management company recognized for excellence, innovation, and delivering unforgettable experiences.',
    },
  ]

  const values = [
    { icon: Heart, label: 'Passion', description: 'We love what we do' },
    { icon: Zap, label: 'Excellence', description: 'Uncompromising quality' },
    { icon: Target, label: 'Precision', description: 'Meticulous planning' },
    { icon: Eye, label: 'Integrity', description: 'Transparent partnerships' },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-50">
      <div className="max-w-7xl mx-auto">
        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {sections.map((section, index) => {
            const Icon = section.icon
            return (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={28} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-dark-900 mb-4">{section.title}</h3>
                <p className="text-dark-600 leading-relaxed text-lg">{section.description}</p>
              </div>
            )
          })}
        </div>

        {/* Core Values */}
        <div className="bg-white rounded-2xl shadow-sm p-12">
          <h3 className="text-3xl font-bold text-dark-900 text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Icon size={32} className="text-primary-600" />
                  </div>
                  <h4 className="text-lg font-bold text-dark-900 mb-2">{value.label}</h4>
                  <p className="text-dark-600 text-sm">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
