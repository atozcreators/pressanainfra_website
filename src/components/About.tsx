'use client'

import { useEffect, useRef, useState } from 'react'
import { CheckCircle2, MapPin, ArrowRight } from 'lucide-react'

const highlights = [
  'Premium Location – Nanjundapuram, with supreme connectivity',
  'DTCP & RERA Approved – Fully compliant, hassle-free ownership',
  '60+ World-Class Amenities – Thoughtfully curated for your lifestyle',
  'High Appreciation Property – Strategic long-term investment value',
  'Post-Purchase Assistance – Complete guidance for construction',
]

export default function About() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @keyframes slide-left  { from{opacity:0;transform:translateX(-32px)} to{opacity:1;transform:translateX(0)} }
        @keyframes slide-right { from{opacity:0;transform:translateX(32px)}  to{opacity:1;transform:translateX(0)} }
        @keyframes float-up    { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes float-down  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(7px)} }
        .slide-left  { animation: slide-left  .7s ease both; }
        .slide-right { animation: slide-right .7s ease .15s both; }
        .anim-float-up   { animation: float-up   5s ease-in-out infinite; }
        .anim-float-down { animation: float-down 6s ease-in-out infinite; }
        .about-hidden { opacity:0; }
      `}</style>

      <section ref={ref} className="relative bg-white py-12 lg:py-20 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* Background blobs */}
        <div className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/4 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary/3 blur-3xl" />

        <div className={`w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${!visible ? 'about-hidden' : ''}`}>

          {/* ── LEFT: Image ── */}
          <div className={`relative ${visible ? 'slide-left' : ''}`}>

            {/* Decorative rings */}
            <div className="absolute -inset-6 rounded-3xl border-2 border-dashed border-secondary/15 rotate-1 pointer-events-none" />
            <div className="absolute -inset-3 rounded-3xl border border-primary/8 -rotate-1 pointer-events-none" />

            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src="https://images.unsplash.com/photo-1626178793926-22b28830aa30?w=700&q=80"
                alt="Golden Grove community"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/40 via-transparent to-transparent" />
              <div className="absolute inset-0 bg-primary/8 mix-blend-multiply" />

              {/* Floating shapes */}
              <div className="anim-float-up  absolute top-4 left-4  w-10 h-10 rounded-full border-2 border-white/30" />
              <div className="               absolute top-8 left-12 w-2.5 h-2.5 bg-secondary/80 rotate-45" />
              <div className="anim-float-down absolute top-4 right-5 w-8 h-8 border-2 border-white/20 rotate-45" />
            </div>

            {/* Floating stat card */}
            <div className="absolute -bottom-5 -right-4 bg-white rounded-2xl shadow-xl border border-gray-100 px-5 py-4">
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400 mb-0.5">Location</p>
              <div className="flex items-center gap-1.5">
                <MapPin size={12} className="text-secondary" />
                <p className="text-sm font-black text-gray-900">Nanjundapuram</p>
              </div>
              <p className="text-[9px] text-gray-400 mt-0.5">Coimbatore, Tamil Nadu</p>
            </div>

            {/* Shadow accent */}
            <div className="absolute -bottom-3 left-6 right-6 h-6 bg-secondary/12 blur-xl rounded-full -z-10" />
          </div>

          {/* ── RIGHT: Content ── */}
          <div className={`${visible ? 'slide-right' : ''}`}>

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 bg-secondary/8 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-6">
              About the Project
            </div>

            {/* Heading */}
            <h2 className="text-[clamp(1.9rem,3.8vw,2.8rem)] font-black text-gray-900 leading-[1.1] tracking-tight mb-2">
              Welcome to{' '}
              <span className="relative" style={{ fontFamily: 'Georgia, serif' }}>
                <span className="text-primary">Golden Grove</span>
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-secondary to-secondary/20 rounded-full" />
              </span>
            </h2>

            {/* Shimmer sub */}
            <div className="flex items-center gap-2 mb-6">
              <div className="h-px w-6 bg-secondary" />
              <span className="shimmer-text text-[10px] font-black uppercase tracking-[0.35em]">
                by Pressana Infra
              </span>
            </div>

            <p className="text-gray-500 text-[15px] leading-relaxed mb-8">
              Discover <strong className="text-gray-700">Golden Grove</strong>, an exclusive DTCP & RERA-approved gated community designed for those who seek premium living in the heart of the city. Spread across <strong className="text-gray-700">14.45 acres</strong> in the prime location of Nanjundapuram, Coimbatore, Golden Grove offers the perfect balance of serene living and urban convenience.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-8">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[14px] text-gray-600">
                  <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="group inline-flex items-center gap-3 bg-primary text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden relative">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">Explore Project</span>
              <span className="relative w-7 h-7 bg-white/15 rounded-xl flex items-center justify-center group-hover:bg-white/25 transition-colors">
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>

          </div>
        </div>
      </section>
    </>
  )
}