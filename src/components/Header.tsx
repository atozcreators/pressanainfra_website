'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface HeaderProps {
  onEnquireClick: () => void
}

export default function Header({ onEnquireClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { label: 'Home', href: '#' },
    { label: 'Residential Property', href: '#residential-property' },
    { label: 'NRI', href: '#nri' },
    { label: 'About Us', href: '#about-us' },
    { label: 'Contact Us', href: '#contact-us' },
    { label: 'Career', href: '#career' },
  ]

  return (
    <header className="!sticky top-0 z-50 bg-background backdrop-blur-md border-b-2 border-black-200 shadow-sm !absolute w-full">
      <div className="w-full px-6 lg:px-20">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-black text-lg shadow-md">
              G
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-black text-sm text-primary transition-colors">pressanainfra</span>
              <span className="text-xs text-secondary font-bold">Golden Grove</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-bold text-gray-700 hover:text-secondary transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-1 bg-secondary transition-all group-hover:w-full rounded-full"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={onEnquireClick}
              className="btn btn-primary cursor-pointer"
            >
              Book your site visit
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="block px-4 py-2 text-sm text-foreground/70 hover:bg-secondary rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => {
                onEnquireClick()
                setIsMenuOpen(false)
              }}
              className="btn btn-primary"
            >
              Book your site visit
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
