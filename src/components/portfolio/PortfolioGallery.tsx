"use client"

import Link from 'next/link'
import { useState } from 'react'

export default function PortfolioGallery() {
  const [selected, setSelected] = useState('all')
  const portfolioItems = [
    {
      id: 1,
      title: 'National Sports Championship 2024',
      category: 'tournament',
      image: '/images/championship2024.png',
      stats: '500+ Athletes | 10 Sports | 5 Days',
    },
    {
      id: 2,
      title: 'Corporate Team Challenge',
      category: 'corporate',
      image: '/images/corporate_teamChallenge.png',
      stats: '25 Companies | 2000+ Participants',
    },
    {
      id: 3,
      title: 'Adventure Quest Expedition',
      category: 'adventure',
      image: '/images/AdventurusqQuestExpedition.png',
      stats: '200+ Adventurers | 3 Days',
    },
    {
      id: 4,
      title: 'College Sports Festival',
      category: 'festival',
      image: '/images/sportsFestiival.png',
      stats: '1500+ Students | 15 Sports',
    },
    {
      id: 5,
      title: 'Marathon Event 2024',
      category: 'tournament',
      image: '/images/marathon.png',
      stats: '3000+ Runners | 3 Routes',
    },
    {
      id: 6,
      title: 'Team Building Camp',
      category: 'corporate',
      image: '/images/TeamBuildingCamp.png',
      stats: '500+ Participants | 2 Days',
    },
  ]

  const categories = [
    { id: 'all', label: 'All Events' },
    { id: 'tournament', label: 'Tournaments' },
    { id: 'corporate', label: 'Corporate Events' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'festival', label: 'Festivals' },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
            <span className="text-primary-700 text-sm font-semibold">Portfolio</span>
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-dark-900 mb-6">
            Our Work & Achievements
          </h1>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            Explore our portfolio of successfully executed events across various categories
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelected(cat.id)}
              className={`px-6 py-2 rounded-full font-medium border-2 transition-all ${selected === cat.id ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-dark-700 border-dark-200 hover:border-primary-600 hover:text-primary-600'}`}
              aria-pressed={selected === cat.id}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems
            .filter((it) => selected === 'all' || it.category === selected)
            .map((item) => (
              <Link
                key={item.id}
                href={`/portfolio#project-${item.id}`}
                className="group block cursor-pointer"
                aria-label={`Open ${item.title}`}
              >
                <div className="relative overflow-hidden rounded-2xl mb-4 bg-dark-100 aspect-video">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 via-dark-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-end justify-between p-6">
                    <div className="self-start">
                      <span className="inline-block px-3 py-1 bg-primary-600 text-white text-xs font-semibold rounded-full">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-white">
                      <p className="text-sm font-semibold mb-2">{item.stats}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-dark-900 group-hover:text-primary-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-dark-600 text-sm mt-2">{item.stats}</p>
              </Link>
            ))}
        </div>
      </div>
    </section>
  )
}
