'use client'

import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      role: 'CEO, Sports Association',
      content: 'Outpro.India transformed our vision into reality. Their professionalism and attention to detail exceeded our expectations.',
      rating: 5,
      avatar: '/logo.png',
    },
    {
      id: 2,
      name: 'Priya Sharma',
      role: 'Corporate HR Manager',
      content: 'The team engagement event organized by Outpro was spectacular. Our employees still talk about it months later.',
      rating: 5,
      avatar: '/logo.png',
    },
    {
      id: 3,
      name: 'Amit Patel',
      role: 'Tournament Organizer',
      content: 'Professional execution, seamless coordination, and exceptional crowd management. Highly recommend!',
      rating: 5,
      avatar: '/logo.png',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
            <span className="text-primary-700 text-sm font-semibold">Client Reviews</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-dark-600 max-w-2xl mx-auto">
            See what our clients say about their experience with Outpro.India
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <Quote size={24} className="text-primary-600 mb-4" />

              <p className="text-dark-700 mb-6 leading-relaxed">&ldquo;{testimonial.content}&rdquo;</p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-accent-500 text-accent-500" />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-semibold text-dark-900">{testimonial.name}</p>
                  <p className="text-sm text-dark-600">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
