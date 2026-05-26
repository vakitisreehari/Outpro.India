import { Metadata } from 'next'
import ServicesGrid from '@/components/services/ServicesGrid'
import ServiceBenefits from '@/components/services/ServiceBenefits'

export const metadata: Metadata = {
  title: 'Services | Outpro.India',
  description: 'Explore Outpro.India\'s comprehensive sports and adventure event management services.',
}

export default function ServicesPage() {
  return (
    <>
      <ServicesGrid />
      <ServiceBenefits />
    </>
  )
}
