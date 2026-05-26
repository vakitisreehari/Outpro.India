'use client'

export default function CompanyStory() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 sm:h-full min-h-[420px] rounded-2xl overflow-hidden border border-primary-200 shadow-lg">
            <img src="/images/aboutHEroPlaceholder.png" alt="Outpro.India company story" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div>
            <div className="inline-block px-4 py-2 bg-primary-100 border border-primary-300 rounded-full mb-4">
              <span className="text-primary-700 text-sm font-semibold">Our Story</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-dark-900 mb-6">
              Born from Passion for Sports
            </h2>

            <p className="text-lg text-dark-600 mb-4 leading-relaxed">
              Outpro.India emerged from a community of passionate athletes and experienced event organizers in Jaipur. What started as a vision to bring world-class sports experiences has evolved into a full-fledged sports and adventure event management company.
            </p>

            <p className="text-lg text-dark-600 mb-6 leading-relaxed">
              We&apos;ve organized 50+ successful events, engaging over 10,000 participants from across India and abroad. Each event is a testament to our commitment to excellence, precision, creativity, and passion. From grassroots tournaments to corporate leagues, adventure challenges to institutional sports fests - we manage every detail from concept to final whistle.
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-600 text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-dark-900">Community Rooted</p>
                  <p className="text-dark-600">Founded by athletes for athletes</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-600 text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-dark-900">Experience Driven</p>
                  <p className="text-dark-600">5+ years of consistent excellence</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-md bg-primary-600 text-white">
                    ✓
                  </div>
                </div>
                <div>
                  <p className="font-semibold text-dark-900">Innovation Focused</p>
                  <p className="text-dark-600">Continuously evolving our offerings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
