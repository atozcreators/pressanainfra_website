'use client'

import { MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react'

export default function Footer() {
  const quickLinks = [
    { label: 'Home',                href: '#' },
    { label: 'Residential Property',href: '#residential-property' },
    { label: 'NRI Investors',       href: '#nri' },
    { label: 'About Us',            href: '#about-us' },
    { label: 'Contact Us',          href: '#contact-us' },
    { label: 'Career',              href: '#career' },
  ]

  return (
    <>
      <style>{`
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .shimmer-text {
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text; animation:shimmer 4s linear infinite;
        }
      `}</style>

      <footer className="relative bg-[#131210] overflow-hidden">

        {/* Top gold gradient line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-secondary/60 to-transparent" />

        {/* BG decoration */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/10 blur-3xl opacity-50" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-64 h-64 rounded-full bg-secondary/8 blur-3xl opacity-40" />

        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-20 py-16">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-14">

            {/* Brand col */}
            <div className="lg:col-span-2">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-white font-black text-lg shadow-lg">
                  G
                </div>
                <div>
                  <p className="font-black text-white text-sm">Pressana Infra</p>
                  <p className="text-[11px] text-secondary font-bold">Golden Grove</p>
                </div>
              </div>

              <p className="text-gray-300 text-[14px] leading-relaxed max-w-sm mb-6">
                Discover your perfect plot at Pressana Infra — premium real estate designed for modern, refined living in the heart of Coimbatore.
              </p>

              {/* Social */}
              <div className="flex items-center gap-3">
                {[
                  { Icon: Instagram, href: '#' },
                  { Icon: Facebook,  href: '#' },
                  { Icon: Twitter,   href: '#' },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-secondary/20 hover:text-secondary hover:border-secondary/30 transition-all"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500 mb-5">Quick Links</p>
              <ul className="space-y-3">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[14px] text-gray-300 hover:text-secondary transition-colors font-medium flex items-center gap-2 group"
                    >
                      <span className="w-1 h-1 rounded-full bg-secondary/40 group-hover:bg-secondary transition-colors" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-500 mb-5">Reach Us</p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-[13px] text-gray-300">
                  <MapPin size={14} className="text-secondary shrink-0 mt-0.5" />
                  730/1, Avinashi Rd, Race Course, Coimbatore, Tamil Nadu 641018
                </li>
                <li>
                  <a href="tel:+916384444700" className="flex items-center gap-3 text-[13px] text-gray-300 hover:text-secondary transition-colors">
                    <Phone size={14} className="text-secondary shrink-0" />
                    +91 63844 44700
                  </a>
                </li>
                <li>
                  <a href="mailto:info@pressanainfra.com" className="flex items-center gap-3 text-[13px] text-gray-300 hover:text-secondary transition-colors">
                    <Mail size={14} className="text-secondary shrink-0" />
                    info@pressanainfra.com
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="border-t border-white/6 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[12px] text-gray-500">
              © 2025 Pressana Infra. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors">Terms & Conditions</a>
              <span className="text-gray-700">·</span>
              <a href="#" className="text-[11px] text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</a>
            </div>
          </div>

        </div>
      </footer>
    </>
  )
}