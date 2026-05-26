import { Metadata } from 'next'
import ContactForm from '@/components/contact/ContactForm'
import ContactInfo from '@/components/contact/ContactInfo'

export const metadata: Metadata = {
  title: 'Contact | Outpro.India',
  description: 'Get in touch with Outpro.India for your next sports or adventure event.',
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-50 to-dark-100 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-dark-900 mb-4">Get In Touch</h1>
          <p className="text-xl text-dark-600">Let&apos;s discuss your next extraordinary event</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactForm />
          <ContactInfo />
        </div>
      </div>
    </div>
  )
}
