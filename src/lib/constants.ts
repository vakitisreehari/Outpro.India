/**
 * Application Constants
 */

export const SITE_NAME = 'Outpro.India'
export const SITE_DESCRIPTION = 'Sports & Adventure Event Management - Engineering Extraordinary Experiences'
export const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export const NAVIGATION_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
]

export const COMPANY_INFO = {
  name: 'Outpro.India',
  email: 'info@outpro.india',
  phone: '+91 141 234 5678',
  location: 'Jaipur, Rajasthan, India',
  address: 'C-Scheme, Jaipur, Rajasthan 302001, India',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/company/outpro-india',
    twitter: 'https://twitter.com/outpro_india',
    facebook: 'https://facebook.com/outpro.india',
    instagram: 'https://instagram.com/outpro.india',
  },
}

export const BRAND_COLORS = {
  primary: '#0284c7',
  accent: '#ef4444',
  dark: '#111827',
}

export const SERVICE_CATEGORIES = [
  'Tournament Management',
  'Corporate Events',
  'Adventure Challenges',
  'Sports Fests',
  'Event Planning',
  'Safety & Compliance',
]

export const PORTFOLIO_CATEGORIES = [
  { id: 'all', label: 'All Events' },
  { id: 'tournament', label: 'Tournaments' },
  { id: 'corporate', label: 'Corporate Events' },
  { id: 'adventure', label: 'Adventure' },
  { id: 'festival', label: 'Festivals' },
]
