import { Metadata } from 'next'
import HeroBanner from '@/components/home/HeroBanner'
import ServicesOverview from '@/components/home/ServicesOverview'
import KeyMetrics from '@/components/home/KeyMetrics'
import FeaturedPortfolio from '@/components/home/FeaturedPortfolio'
import Testimonials from '@/components/home/Testimonials'
import CallToAction from '@/components/home/CallToAction'

export const metadata: Metadata = {
  title: 'Home | Outpro.India - Sports & Adventure Event Management',
  description: 'Discover Outpro.India - Engineering extraordinary sports and adventure experiences with precision and creativity.',
}

export default function Home() {
  return (
    <>
      <HeroBanner />
      <ServicesOverview />
      <KeyMetrics />
      <FeaturedPortfolio />
      <Testimonials />
      <CallToAction />
    </>
  )
}
