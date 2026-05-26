'use client'

export default function CaseStudies() {
  const caseStudies = [
    {
      id: 1,
      title: 'National Sports Championship 2024',
      challenge: 'Organizing a multi-sport championship with 500+ athletes across 10 disciplines',
      solution: 'Implemented comprehensive scheduling system, professional judging panels, and real-time scoring',
      caseStudyInfo: 'Our team coordinated multi-venue logistics, handled technical delegate travel, managed national-level branding, and developed our custom real-time score dissemination app for athletes and spectators.',
      results: [
        '500+ athletes participated',
        '10 sports successfully managed',
        '95% satisfaction rate',
        '100% on-time execution',
      ],
    },
    {
      id: 2,
      title: 'Corporate Team Challenge',
      challenge: 'Designing engaging team building event for 25 companies wanting to boost engagement',
      solution: 'Created customized sports activities, team competitions, and wellness programs',
      caseStudyInfo: 'Our comprehensive corporate event management playbook integrated physical sports with mental challenges, streamlined check-ins for 2,000+ employees, and provided custom digital engagement platforms.',
      results: [
        '2000+ participants',
        '25 companies involved',
        '98% satisfaction rate',
        'Strong repeat business',
      ],
    },
    {
      id: 3,
      title: 'Adventure Quest Expedition',
      challenge: 'Organizing safe adventure experience for 200 participants across challenging terrain',
      solution: 'Professional guides, safety protocols, medical support, and comprehensive logistics',
      caseStudyInfo: 'We implemented a detailed safety blueprint outlining satellite communication setups, first-responder networks, wilderness medical camps, and multi-day supply chain tracking through dense terrain.',
      results: [
        '200+ adventurers',
        'Zero incidents',
        'Exceptional testimonials',
        'Featured in media',
      ],
    },
    {
      id: 4,
      title: 'College Sports Festival',
      challenge: 'Coordinating multiple sporting competitions for 1,500+ college students across different colleges.',
      solution: 'Designed structured tournaments, online registrations, digital scoring, and safety plans.',
      caseStudyInfo: 'We created an immersive youth sports experience featuring modern tournament fixtures, live web updates, food and music zones, and seamless coordinate transport networks for 15+ participating universities.',
      results: [
        '1500+ Students engaged',
        '15 Sports represented',
        'High youth satisfaction',
        'Flawless venue coordination',
      ],
    },
    {
      id: 5,
      title: 'Marathon Event 2024',
      challenge: 'Planning routes, hydration stations, medical safety, and timing chips for 3,000+ runners across city routes.',
      solution: 'Partnered with local authorities for road closures, placed RFID tracking gates, and mobilized first-aid teams.',
      caseStudyInfo: 'A signature city-wide athletic experience engineered around precise RFID timing systems, automated SMS notifications for runners at checkpoints, and a zero-waste green event footprint model.',
      results: [
        '3000+ Runners finished',
        '3 scenic routes mapped',
        'Zero safety incidents',
        'Automated RFID tracking',
      ],
    },
    {
      id: 6,
      title: 'Team Building Camp',
      challenge: 'Curating outdoor leadership challenges for 500+ participants to improve corporate communication.',
      solution: 'Designed dynamic low-ropes challenges, navigation exercises, and wilderness survival drills.',
      caseStudyInfo: 'Crafted an outdoor adventure curriculum focused on leadership dynamics, cooperative navigation, fire building, and campsite survival, fostering deep-rooted trust and empathy.',
      results: [
        '500+ corporate leaders',
        '2 days of wilderness camps',
        '99% positive feedback',
        'Sustained organization impact',
      ],
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-dark-900 text-center mb-16">
          Success Stories & Event Case Studies
        </h2>

        <div className="space-y-12">
          {caseStudies.map((study) => (
            <div
              id={`project-${study.id}`}
              key={study.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition-shadow scroll-mt-24"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 lg:p-12">
                {/* Content */}
                <div>
                  <div className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full mb-4">
                    Case Study
                  </div>
                  <h3 className="text-2xl font-bold text-dark-900 mb-4">{study.title}</h3>

                  <div className="mb-6">
                    <h4 className="font-semibold text-dark-900 mb-2">Challenge</h4>
                    <p className="text-dark-600">{study.challenge}</p>
                  </div>

                  <div className="mb-6">
                    <h4 className="font-semibold text-dark-900 mb-2">Our Solution</h4>
                    <p className="text-dark-600">{study.solution}</p>
                  </div>

                  <div className="mb-6 bg-primary-50/50 border border-primary-100 rounded-lg p-4">
                    <p className="text-sm text-dark-700 leading-relaxed italic">
                      {study.caseStudyInfo}
                    </p>
                  </div>

                  <a href={`/portfolio#project-${study.id}`} className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center gap-2">
                    View Full Case Study →
                  </a>
                </div>

                {/* Results */}
                <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8">
                  <h4 className="font-bold text-dark-900 mb-6 text-lg">Key Results</h4>
                  <ul className="space-y-4">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-white text-xs font-bold">✓</span>
                        </div>
                        <span className="text-dark-900 font-medium">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
