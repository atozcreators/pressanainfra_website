'use client'

import { useEffect, useRef, useState } from 'react'
import { Train, ShoppingBag, GraduationCap, Heart, Bus, MapPin } from 'lucide-react'

const categories = [
  {
    icon: Train,
    label: 'Connectivity',
    color: 'text-primary',
    bg: 'bg-primary/8',
    items: ['Trichy Road, L&T Bypass', 'Podanur Railway & Bus Stations', 'Coimbatore Railway Station', 'International Airport'],
  },
  {
    icon: ShoppingBag,
    label: 'Shopping & Entertainment',
    color: 'text-secondary',
    bg: 'bg-secondary/8',
    items: ['Brookfields Mall', 'Fun Republic & Prozone Mall', 'PVR, Cinepolis, KG Cinemas', 'Kovai Kondattam Park'],
  },
  {
    icon: GraduationCap,
    label: 'Education',
    color: 'text-primary',
    bg: 'bg-primary/8',
    items: ['Rathinam College (7 km)', 'Karpagam Medical College (7 km)', 'PSG College of Technology (9.6 km)', 'Sri Krishna Engineering (8 km)'],
  },
  {
    icon: Heart,
    label: 'Healthcare',
    color: 'text-secondary',
    bg: 'bg-secondary/8',
    items: ["St. Mary's Hospital (2 min)", 'GEM Hospital (10 min)', 'KG Hospital (15 min)', 'PSG Hospitals (20 min)'],
  },
]

export default function Location() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @keyframes loc-in { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        .loc-card { animation: loc-in .55s ease both; }
        .loc-card:nth-child(1) { animation-delay:.05s; }
        .loc-card:nth-child(2) { animation-delay:.15s; }
        .loc-card:nth-child(3) { animation-delay:.25s; }
        .loc-card:nth-child(4) { animation-delay:.35s; }
        .loc-hidden { opacity:0; }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .shimmer-text {
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text; animation:shimmer 4s linear infinite;
        }
      `}</style>

      <section ref={ref} className="relative bg-white py-12 lg:py-20 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* BG blobs */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-primary/3 blur-3xl rounded-full" />

        <div className="w-full">

          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-secondary/8 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-5">
              <MapPin size={10} />
              Prime Location
            </div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.7rem)] font-black text-gray-900 leading-tight tracking-tight mb-3">
              Seamlessly{' '}
              <span className="text-primary" style={{ fontFamily: 'Georgia, serif' }}>Connected</span>
            </h2>
            <p className="text-gray-400 text-[15px] max-w-lg mx-auto">
              Everything you need is minutes away from Golden Grove, Nanjundapuram.
            </p>
            <div className="flex items-center justify-center gap-3 mt-5">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary" />
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary" />
            </div>
          </div>

          {/* Map placeholder + categories */}
          <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">

            {/* Map placeholder card */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-primary/10 border border-gray-100 aspect-[4/3]">
              <iframe
                title="Golden Grove Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.364!2d76.9855!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8590daf0a6b4d%3A0x1!2sNanjundapuram%2C+Coimbatore%2C+Tamil+Nadu!5e0!3m2!1sen!2sin!4v1"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
              />
              {/* Map overlay badge */}
              <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse" />
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Location</p>
                    <p className="text-sm font-black text-gray-900">Nanjundapuram, Coimbatore</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Category cards */}
            <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4 ${!visible ? 'loc-hidden' : ''}`}>
              {categories.map(({ icon: Icon, label, color, bg, items }) => (
                <div
                  key={label}
                  className={`loc-card bg-background border border-gray-100 rounded-2xl p-5 hover:border-secondary/25 hover:shadow-md transition-all duration-300 ${!visible ? 'opacity-0' : ''}`}
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
                      <Icon size={15} className={color} />
                    </div>
                    <p className="text-xs font-bold text-gray-700 uppercase tracking-wider">{label}</p>
                  </div>
                  <ul className="space-y-2">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-[13px] text-gray-500">
                        <Bus size={11} className="text-secondary shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  )
}