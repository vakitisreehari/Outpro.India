'use client'

export default function ServiceBenefits() {
  const benefits = [
    {
      title: 'End-to-End Management',
      description: 'From concept to execution, we handle every aspect of your event',
      icon: '🎯',
    },
    {
      title: 'Professional Team',
      description: 'Experienced professionals with proven track records',
      icon: '👥',
    },
    {
      title: 'Customized Solutions',
      description: 'Tailored services to meet your specific needs and budget',
      icon: '⚙️',
    },
    {
      title: 'Safety First',
      description: 'Comprehensive safety protocols and compliance measures',
      icon: '🛡️',
    },
    {
      title: 'Technology Integration',
      description: 'Modern tools for registration, scoring, and analytics',
      icon: '💻',
    },
    {
      title: 'Post-Event Support',
      description: 'Reporting, feedback collection, and performance analysis',
      icon: '📊',
    },
  ]

  const process = [
    {
      step: '01',
      title: 'Consultation',
      description: 'Understand your vision, goals, and requirements',
    },
    {
      step: '02',
      title: 'Planning',
      description: 'Develop comprehensive event strategy and timeline',
    },
    {
      step: '03',
      title: 'Execution',
      description: 'Seamless implementation with professional team',
    },
    {
      step: '04',
      title: 'Evaluation',
      description: 'Analysis, reporting, and continuous improvement',
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-dark-50">
      <div className="max-w-7xl mx-auto">
        {/* Benefits */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-dark-900 text-center mb-12">
            Why Choose Outpro.India?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-bold text-dark-900 mb-2">{benefit.title}</h3>
                <p className="text-dark-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process */}
        <div>
          <h2 className="text-4xl font-bold text-dark-900 text-center mb-12">
            Our Process
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                {/* Connector Line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-1 bg-gradient-to-r from-primary-600 to-primary-400" />
                )}

                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-dark-900 mb-2">{item.title}</h3>
                  <p className="text-dark-600 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
