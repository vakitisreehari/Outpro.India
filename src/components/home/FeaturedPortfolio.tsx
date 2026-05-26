'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default function FeaturedPortfolio() {
  const featured = [
    {
      id: 1,
      title: 'National Sports Championship 2024',
      category: 'Tournament',
      stats: '500+ Athletes | 10 Sports',
      image: '/images/championship2024.png',
    },
    {
      id: 2,
      title: 'Corporate Team Challenge',
      category: 'Corporate Event',
      stats: '25 Companies | 2000+ Participants',
      image: '/images/corporate_teamChallenge.png',
    },
    {
      id: 3,
      title: 'Adventure Quest Expedition',
      category: 'Adventure',
      stats: '200+ Adventurers | 3 Days',
      image: '/images/AdventurusqQuestExpedition.png',
    },
  ]

  return (
    <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white" aria-label="Featured portfolio projects">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 md:gap-6 mb-8 md:mb-12">
          <div>
            <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-3 md:mb-4">
              <span className="text-primary-700 text-xs md:text-sm font-semibold">Featured Projects</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-dark-900">
              Portfolio Highlights
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="px-4 md:px-6 py-2 md:py-3 text-primary-600 font-semibold hover:text-primary-700 flex items-center gap-2 group text-sm md:text-base whitespace-nowrap"
          >
            View All
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featured.map((project) => (
            <Link
              key={project.id}
              href={`/portfolio#project-${project.id}`}
              className="group block cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-2xl"
              aria-label={`Open ${project.title} case study`}
            >
              <div className="relative overflow-hidden rounded-2xl mb-3 md:mb-4 bg-dark-100 aspect-video">
                <img
                  src={project.image}
                  alt={`${project.title} - ${project.category}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 md:p-6" aria-hidden="true">
                  <div>
                    <p className="text-primary-300 text-xs md:text-sm font-semibold mb-1 md:mb-2">{project.category}</p>
                    <p className="text-white font-semibold text-sm md:text-base">{project.stats}</p>
                  </div>
                </div>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-dark-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                {project.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
