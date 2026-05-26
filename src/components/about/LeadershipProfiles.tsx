'use client'

import { Linkedin } from 'lucide-react'

export default function LeadershipProfiles() {
  const leaders = [
    {
      id: 1,
      name: 'Founder & CEO',
      role: 'Visionary Leader',
      bio: 'Former professional athlete with 10+ years of event management experience.',
      avatar: '/images/Founder&Ceo.png',
      social: '#',
    },
    {
      id: 2,
      name: 'Co-Founder & COO',
      role: 'Operations Director',
      bio: 'Expert in large-scale event logistics, wilderness operations, and corporate relations.',
      avatar: '/images/coFounder.png',
      social: '#',
    },
    {
      id: 3,
      name: 'Sports Director',
      role: 'Technical Lead',
      bio: 'Certified sports professional with expertise across multiple sporting disciplines.',
      avatar: '/logo.png',
      social: '#',
    },
    {
      id: 4,
      name: 'Marketing Lead',
      role: 'Brand Ambassador',
      bio: 'Digital marketing specialist focused on community building and brand awareness.',
      avatar: '/logo.png',
      social: '#',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
            <span className="text-primary-700 text-sm font-semibold">Leadership</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 mb-6">
            Meet Our Leaders
          </h2>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            Passionate professionals dedicated to delivering extraordinary sports experiences
          </p>
        </div>

        {/* Leadership Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader) => (
            <div key={leader.id} className="text-center group">
              <div className="relative mb-6 overflow-hidden rounded-2xl bg-dark-100">
                <img
                  src={leader.avatar}
                  alt={leader.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                  <a href={leader.social} className="text-white hover:text-primary-400 transition-colors">
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>
              <h3 className="text-lg font-bold text-dark-900">{leader.name}</h3>
              <p className="text-primary-600 font-semibold text-sm mb-2">{leader.role}</p>
              <p className="text-dark-600 text-sm leading-relaxed">{leader.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
