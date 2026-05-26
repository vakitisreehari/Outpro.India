'use client'

export default function BrandPartnerships() {
  const partners = [
    { id: 1, image: '/images/Brand Partnerships.png', alt: 'Brand Partnership' },
    { id: 2, image: '/images/partenerLogo.png', alt: 'Partner 2' },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-8">
          <h3 className="text-sm text-primary-700 font-semibold">Our Collaborations</h3>
          <h2 className="text-3xl font-bold text-dark-900">Brand Partnerships</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {partners.map((p) => (
            <div key={p.id} className="rounded-2xl overflow-hidden bg-dark-100 p-6 flex items-center justify-center">
              <img src={p.image} alt={p.alt} className="w-full h-auto object-contain" />
            </div>
          ))}
        </div>

        <p className="text-dark-600 mt-8 max-w-3xl mx-auto">
          We collaborate with brands and institutions to create meaningful programs that blend sports, learning, and community impact.
        </p>
      </div>
    </section>
  )
}
