'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

export default function Navigation() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolling, setIsScrolling] = useState(false)

  // Close mobile menu on link click
  const handleLinkClick = () => {
    setIsOpen(false)
  }

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(window.scrollY > 10)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const links = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/services', label: 'Services' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav 
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolling ? 'bg-black/80 backdrop-blur-lg border-b border-primary-600/20' : 'bg-gradient-to-b from-black/40 via-transparent to-transparent backdrop-blur-sm border-b border-black/20'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0" aria-label="Outpro.India home">
            <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex items-center justify-center">
              <img 
                src="/logo.png" 
                alt="Outpro.India logo" 
                className="w-full h-full object-contain" 
                loading="eager"
                width={40}
                height={40}
              />
            </div>
            <span className="text-lg sm:text-xl font-bold text-white hidden sm:inline">Outpro.India</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {links.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-full font-medium transition-all duration-200 text-sm lg:text-base ${
                    isActive 
                      ? 'bg-primary-600 text-white shadow-md' 
                      : 'text-white/80 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:flex flex-shrink-0">
            <Link
              href="/contact"
              className="px-4 lg:px-6 py-2 lg:py-2.5 bg-accent-500 text-white rounded-full font-semibold hover:bg-accent-600 transition-all duration-200 shadow-lg hover:shadow-xl active:scale-95 text-sm lg:text-base"
            >
              Book An Event
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white/90 hover:bg-white/10 rounded-lg transition-colors duration-200"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div 
            id="mobile-menu"
            className="md:hidden pb-4 border-t border-black/20 bg-black/80 backdrop-blur-lg animate-in fade-in slide-in-from-top-2 duration-200"
            role="navigation"
            aria-label="Mobile menu"
          >
            <div className="space-y-1 px-2 pt-2">
              {links.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`block px-4 py-2.5 rounded-lg font-medium transition-colors duration-200 text-base ${
                      isActive 
                        ? 'bg-primary-600 text-white' 
                        : 'text-white/90 hover:bg-white/5 hover:text-white'
                    }`}
                    onClick={handleLinkClick}
                  >
                    {link.label}
                  </Link>
                )
              })}
            </div>
            <div className="px-4 py-3 border-t border-black/20 mt-3">
              <Link
                href="/contact"
                className="block w-full px-4 py-3 bg-accent-500 text-white rounded-lg font-semibold text-center hover:bg-accent-600 transition-all duration-200 active:scale-95"
                onClick={handleLinkClick}
              >
                Book An Event
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
