import { Metadata } from 'next'
import PortfolioGallery from '@/components/portfolio/PortfolioGallery'
import CaseStudies from '@/components/portfolio/CaseStudies'

export const metadata: Metadata = {
  title: 'Portfolio | Outpro.India',
  description: 'Explore Outpro.India\'s portfolio of successfully executed sports and adventure events.',
}

export default function PortfolioPage() {
  return (
    <>
      <PortfolioGallery />
      <CaseStudies />
    </>
  )
}
