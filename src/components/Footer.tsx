"use client"

import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, LucideIcon } from 'lucide-react'
import { COMPANY_INFO } from '@/lib/constants'

interface FooterLink {
  label: string
  href: string
  icon?: LucideIcon
}

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerSections: { title: string; links: FooterLink[] }[] = [
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Portfolio', href: '/portfolio' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Services',
      links: [
        { label: 'Tournament Management', href: '#' },
        { label: 'Corporate Events', href: '#' },
        { label: 'Adventure Challenges', href: '#' },
        { label: 'Sports Fest', href: '#' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'LinkedIn', href: '#', icon: Linkedin },
        { label: 'Twitter', href: '#', icon: Twitter },
        { label: 'Facebook', href: '#', icon: Facebook },
      ],
    },
  ]

  return (
    <footer className="bg-dark-900 text-dark-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex items-center justify-center">
                <img src="/logo.png" alt="Outpro.India logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold text-white">Outpro.India</span>
            </Link>
            <p className="text-dark-400 mb-4">
              Engineering extraordinary sports and adventure experiences with precision and passion.
            </p>
            <div className="flex gap-4">
              <a href={COMPANY_INFO.socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-dark-300 hover:text-primary-500 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href={COMPANY_INFO.socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="text-dark-300 hover:text-primary-500 transition-colors">
                <Twitter size={20} />
              </a>
              <a href={COMPANY_INFO.socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="text-dark-300 hover:text-primary-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href={COMPANY_INFO.socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="text-dark-300 hover:text-primary-500 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link: FooterLink) => {
                  const Icon = link.icon || null
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-dark-400 hover:text-primary-500 transition-colors flex items-center gap-2"
                      >
                        {Icon && <Icon size={16} />}
                        {link.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div className="border-t border-dark-800 pt-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <MapPin size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-dark-300">Location</p>
                <p className="text-white font-medium">{COMPANY_INFO.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Phone size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-dark-300">Phone</p>
                <p className="text-white font-medium">{COMPANY_INFO.phone}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
                <Mail size={20} className="text-white" />
              </div>
              <div>
                <p className="text-sm text-dark-300">Email</p>
                <p className="text-white font-medium">{COMPANY_INFO.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-dark-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-dark-400 text-sm">
              © {currentYear} Outpro.India. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="#" className="text-dark-400 hover:text-primary-500 transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="text-dark-400 hover:text-primary-500 transition-colors">
                Terms of Service
              </Link>
              <Link href="#" className="text-dark-400 hover:text-primary-500 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
