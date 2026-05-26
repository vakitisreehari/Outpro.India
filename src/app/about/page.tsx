import { Metadata } from 'next'
import CompanyStory from '@/components/about/CompanyStory'
import MissionVisionValues from '@/components/about/MissionVisionValues'
import LeadershipProfiles from '@/components/about/LeadershipProfiles'
import TeamSection from '@/components/about/TeamSection'
import BrandPartnerships from '@/components/about/BrandPartnerships'

export const metadata: Metadata = {
  title: 'About Us | Outpro.India',
  description: 'Learn about Outpro.India\'s story, mission, vision, values, and the team behind extraordinary sports experiences.',
}

export default function AboutPage() {
  return (
    <>
      <CompanyStory />
      <BrandPartnerships />
      <MissionVisionValues />
      <LeadershipProfiles />
      <TeamSection />
    </>
  )
}
