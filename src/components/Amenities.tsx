'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Dumbbell, Trees, Users, Waves, ShieldCheck, Zap,
  Car, Wifi, Star, Leaf, Music, Coffee,
  CheckCircle2, ArrowRight
} from 'lucide-react'

/* ── Feature blocks — image + paragraph alternating ── */
const features = [
  {
    label: 'Active Living & Sports',
    heading: 'Stay Fit, Stay Active',
    body: 'Golden Grove is designed for those who value an active lifestyle. From the open-air fitness zone with modern equipment to a professional badminton court and pickle ball court — every amenity encourages movement, health, and community spirit.',
    highlights: ['Open Air Fitness Zone', 'Badminton Court', 'Pickle Ball Court', 'Infinity Walking Track', 'Panchatatva Walking Track'],
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    imgAlt: 'Fitness & Sports',
    flip: false,
  },
  {
    label: 'Nature & Wellness',
    heading: 'Live in Harmony with Nature',
    body: 'Experience a serene environment where water features, lush greenery, and wellness spaces create a peaceful sanctuary. The Koi Pond, Lily Pond, and dedicated senior activity lawn ensure every member of your family finds their perfect retreat.',
    highlights: ['Koi Pond', 'Lily Pond', 'Senior Activity Lawn', 'Panchayat Seating', 'Pergola Seating'],
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    imgAlt: 'Nature & Wellness',
    flip: true,
  },
  {
    label: 'Social & Family Spaces',
    heading: 'Built for Every Moment',
    body: 'From birthday celebrations to evening family gatherings, Golden Grove\'s curated social spaces make every occasion memorable. The Party Lawn, Dining Pavilion, Story Hut, and Kids Play Area ensure life inside the community is rich with experiences.',
    highlights: ['Party Lawn', 'Dining Pavilion', 'Kids Play Area', 'Story Hut', 'Toddler Play Zone'],
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800&q=80',
    imgAlt: 'Social Spaces',
    flip: false,
  },
  {
    label: 'Infrastructure & Security',
    heading: 'Smart, Safe & Future-Ready',
    body: 'Every plot at Golden Grove comes with world-class infrastructure built for the future. Underground electricity, wide 30 & 40 ft internal roads, 24/7 gated security, and smart connectivity infrastructure ensure a premium, worry-free lifestyle.',
    highlights: ['Gated Security 24/7', 'Underground Electricity', 'Wide 30 & 40 ft Roads', 'Smart Infrastructure', 'High-Speed Connectivity Ready'],
    img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    imgAlt: 'Infrastructure',
    flip: true,
  },
]

function FeatureRow({
  feature, visible, index,
}: {
  feature: typeof features[0]
  visible: boolean
  index: number
}) {
  const { label, heading, body, highlights, img, imgAlt, flip } = feature

  return (
    <div
      className={`grid lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center
        ${!visible ? 'opacity-0' : 'feature-row'}
        ${flip ? 'lg:[direction:rtl]' : ''}`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Image side */}
      <div className={`relative ${flip ? 'lg:[direction:ltr]' : ''}`}>
        {/* Decorative rings */}
        <div className={`absolute -inset-5 rounded-3xl border-2 border-dashed pointer-events-none
          ${index % 2 === 0 ? 'border-secondary/15 rotate-1' : 'border-primary/12 -rotate-1'}`}
        />
        <div className={`absolute -inset-2.5 rounded-3xl border pointer-events-none
          ${index % 2 === 0 ? 'border-primary/8 -rotate-1' : 'border-secondary/10 rotate-1'}`}
        />

        {/* Image card */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 group">
          <img
            src={img}
            alt={imgAlt}
            className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-primary/6 mix-blend-multiply" />

          {/* Floating shape decor */}
          <div className="absolute top-4 left-4  w-10 h-10 rounded-full border-2 border-white/25 pointer-events-none" />
          <div className="absolute top-8 left-12 w-2.5 h-2.5 bg-secondary/80 rotate-45 pointer-events-none" />
          <div className="absolute top-4 right-5 w-8  h-8  border-2 border-white/20 rotate-12 pointer-events-none" />

          {/* Label badge on image */}
          <div className="absolute top-4 right-4 bg-white/88 backdrop-blur-sm rounded-xl px-3 py-1.5 border border-white/50 shadow-lg">
            <span className="text-[9px] font-black uppercase tracking-widest text-primary">{label}</span>
          </div>

          {/* Count badge bottom-left */}
          <div className="absolute bottom-4 left-4 bg-white/88 backdrop-blur-sm rounded-2xl px-4 py-2.5 border border-white/40 shadow-lg">
            <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Amenities</p>
            <p className="text-sm font-black text-gray-900">{highlights.length}+ Features</p>
          </div>
        </div>

        {/* Glow under */}
        <div className={`absolute -bottom-3 left-6 right-6 h-6 blur-xl rounded-full -z-10
          ${index % 2 === 0 ? 'bg-secondary/12' : 'bg-primary/10'}`}
        />
      </div>

      {/* Content side */}
      <div className={`${flip ? 'lg:[direction:ltr]' : ''}`}>

        {/* Eyebrow */}
        <div className={`inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full border mb-5
          ${index % 2 === 0
            ? 'bg-secondary/8 border-secondary/20 text-secondary'
            : 'bg-primary/8 border-primary/18 text-primary'
          }`}
        >
          {label}
        </div>

        {/* Heading */}
        <h3
          className="font-black text-gray-900 leading-[1.1] tracking-tight mb-3"
          style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontFamily: 'Georgia, serif' }}
        >
          {heading}
        </h3>

        {/* Shimmer divider */}
        <div className="flex items-center gap-2 mb-5">
          <div className="h-px w-8 bg-secondary" />
          <span className="shimmer-text text-[9px] font-black uppercase tracking-[0.35em]">
            Golden Grove
          </span>
        </div>

        {/* Paragraph */}
        <p className="text-gray-500 text-[14.5px] leading-[1.8] mb-7">
          {body}
        </p>

        {/* Highlight list */}
        <ul className="space-y-2.5 mb-7">
          {highlights.map(h => (
            <li key={h} className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0
                ${index % 2 === 0 ? 'bg-secondary/10' : 'bg-primary/8'}`}
              >
                <CheckCircle2 size={12} className={index % 2 === 0 ? 'text-secondary' : 'text-primary'} />
              </div>
              <span className="text-[13.5px] font-semibold text-gray-700">{h}</span>
            </li>
          ))}
        </ul>

      </div>
    </div>
  )
}

export default function Amenities() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.06 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <style>{`
        @keyframes shimmer  { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes feat-in  { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }

        .shimmer-text {
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          background-clip:text;animation:shimmer 4s linear infinite;
        }

        .feature-row { animation: feat-in .7s cubic-bezier(.16,1,.3,1) both; }
      `}</style>

      <section ref={ref} className="relative bg-background overflow-hidden">

        {/* BG decorations */}
        <div className="pointer-events-none absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-secondary/4 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 rounded-full bg-primary/3 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.02]"
          style={{ backgroundImage:`radial-gradient(circle,var(--color-primary) 1px,transparent 1px)`, backgroundSize:'28px 28px' }}
        />

        {/* ── Section header ── */}
        <div className="relative z-10 px-5 sm:px-8 lg:px-20 pt-16 lg:pt-24 pb-16">
          <div className="max-w-6xl mx-auto text-center">

            <div className="inline-flex items-center gap-2 bg-primary/6 border border-primary/15 text-primary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-5">
              <Star size={10} className="fill-primary" />
              World-Class Amenities
            </div>

            <h2
              className="font-black text-gray-900 leading-tight tracking-tight mb-4"
              style={{ fontSize: 'clamp(1.9rem,3.8vw,3rem)' }}
            >
              60+ Features Designed{' '}
              <span className="shimmer-text" style={{ fontFamily: 'Georgia, serif' }}>for You</span>
            </h2>

            <p className="text-gray-400 text-[15px] max-w-xl mx-auto leading-relaxed">
              From lifestyle comforts to modern infrastructure — every detail at Golden Grove is thoughtfully curated for a refined way of living.
            </p>

            <div className="flex items-center justify-center gap-3 mt-5">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary" />
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary" />
            </div>
          </div>
        </div>

        {/* ── Feature rows ── */}
        <div className="relative z-10 px-5 sm:px-8 lg:px-20 pb-20 lg:pb-28">
          <div className="max-w-6xl mx-auto space-y-20 lg:space-y-28">
            {features.map((f, i) => (
              <FeatureRow key={f.label} feature={f} visible={visible} index={i} />
            ))}
          </div>
        </div>

        {/* ── Bottom all-amenities strip ── */}
        <div className="relative z-10 bg-white border-t border-gray-100 px-5 sm:px-8 lg:px-20 py-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-1">All Amenities</p>
                <p className="text-lg font-black text-gray-900">Every Amenity at Golden Grove</p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  'Badminton Court', 'Basket Ball Court', 'Mini Zip Line',
                  'Palm Sway', 'Story Hut', 'Panchayat Seating',
                  'Toddler Play', 'Traditional Kudil Seater', 'Pergola Seating',
                  'Open Air Fitness', 'Party Lawn', 'Dining Pavilion',
                ].map(a => (
                  <span
                    key={a}
                    className="text-[10px] font-semibold text-gray-500 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full hover:border-secondary/30 hover:text-secondary hover:bg-secondary/5 transition-all cursor-default"
                  >
                    {a}
                  </span>
                ))}
                <span className="text-[10px] font-bold text-secondary bg-secondary/8 border border-secondary/20 px-3 py-1.5 rounded-full">
                  <Star size={9} className="inline fill-secondary mr-1" />
                  + 48 more
                </span>
              </div>

            </div>
          </div>
        </div>

      </section>
    </>
  )
}