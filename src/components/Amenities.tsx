'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Dumbbell, Trees, Users, Waves, ShieldCheck, Zap,
  Car, Wifi, Star, Leaf, Music, Coffee
} from 'lucide-react'

const amenities = [
  { icon: Dumbbell,   label: 'Open Air Fitness Zone',    desc: 'Modern outdoor gym equipment'   },
  { icon: Trees,      label: 'Panchatatva Walking Track', desc: 'Nature-inspired walking paths'  },
  { icon: Users,      label: 'Party Lawn',               desc: 'Exclusive event spaces'          },
  { icon: Waves,      label: 'Koi & Lily Pond',          desc: 'Serene water features'           },
  { icon: ShieldCheck,label: 'Gated Security',           desc: '24/7 surveillance & guards'      },
  { icon: Zap,        label: 'Underground Electricity',  desc: 'Clutter-free infrastructure'     },
  { icon: Car,        label: 'Wide Internal Roads',      desc: '30 & 40 ft internal roads'       },
  { icon: Wifi,       label: 'Smart Infrastructure',     desc: 'High-speed connectivity ready'   },
  { icon: Star,       label: 'Badminton Court',          desc: 'Professional sports court'       },
  { icon: Leaf,       label: 'Senior Activity Lawn',     desc: 'Dedicated senior wellness zone'  },
  { icon: Music,      label: 'Kids Play Area',           desc: 'Safe & fun play zones'           },
  { icon: Coffee,     label: 'Dining Pavilion',          desc: 'Outdoor dining & socialising'    },
]

export default function Amenities() {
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
        @keyframes card-pop {
          from { opacity:0; transform:translateY(24px) scale(.97); }
          to   { opacity:1; transform:translateY(0)    scale(1);   }
        }
        .amenity-card { animation: card-pop .5s ease both; }
        .amenity-card:nth-child(1)  { animation-delay: .05s; }
        .amenity-card:nth-child(2)  { animation-delay: .10s; }
        .amenity-card:nth-child(3)  { animation-delay: .15s; }
        .amenity-card:nth-child(4)  { animation-delay: .20s; }
        .amenity-card:nth-child(5)  { animation-delay: .25s; }
        .amenity-card:nth-child(6)  { animation-delay: .30s; }
        .amenity-card:nth-child(7)  { animation-delay: .35s; }
        .amenity-card:nth-child(8)  { animation-delay: .40s; }
        .amenity-card:nth-child(9)  { animation-delay: .45s; }
        .amenity-card:nth-child(10) { animation-delay: .50s; }
        .amenity-card:nth-child(11) { animation-delay: .55s; }
        .amenity-card:nth-child(12) { animation-delay: .60s; }
        .amenity-hidden { opacity:0; }
      `}</style>

      <section ref={ref} className="relative bg-background py-12 lg:py-20 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* BG decoration */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/4 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-64 h-64 rounded-full bg-secondary/5 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.022]"
          style={{ backgroundImage:`radial-gradient(circle,var(--color-primary) 1px,transparent 1px)`, backgroundSize:'28px 28px' }}
        />

        <div className="w-full">

          {/* Section header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/6 border border-primary/15 text-primary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-5">
              <Star size={10} />
              World-Class Amenities
            </div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.7rem)] font-black text-gray-900 leading-tight tracking-tight mb-3">
              60+ Features Designed{' '}
              <span className="text-secondary" style={{ fontFamily: 'Georgia, serif' }}>for You</span>
            </h2>
            <p className="text-gray-400 text-[15px] max-w-lg mx-auto">
              From lifestyle comforts to modern infrastructure — every detail at Golden Grove is thoughtfully curated.
            </p>
            {/* Divider */}
            <div className="flex items-center justify-center gap-3 mt-5">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary" />
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary" />
            </div>
          </div>

          {/* Amenities grid */}
          <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 ${!visible ? 'amenity-hidden' : ''}`}>
            {amenities.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className={`amenity-card group bg-white border border-gray-100 rounded-2xl p-5 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/8 hover:-translate-y-1 transition-all duration-300 cursor-default ${!visible ? 'opacity-0' : ''}`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center mb-3 group-hover:bg-secondary/10 group-hover:scale-110 transition-all duration-300">
                  <Icon size={18} className="text-primary group-hover:text-secondary transition-colors" />
                </div>
                <p className="text-sm font-bold text-gray-800 leading-snug mb-1">{label}</p>
                <p className="text-[11px] text-gray-400">{desc}</p>
              </div>
            ))}
          </div>

          {/* More amenities hint */}
          <div className="text-center mt-10">
            <span className="inline-flex items-center gap-2 text-secondary text-sm font-bold bg-secondary/8 border border-secondary/20 px-5 py-2.5 rounded-full">
              <Star size={12} className="fill-secondary" />
              + 48 more exclusive amenities inside the community
            </span>
          </div>

        </div>
      </section>
    </>
  )
}