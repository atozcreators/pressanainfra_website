'use client'

import { ArrowRight, Phone } from 'lucide-react'

interface CTAProps {
  onEnquireClick: () => void
}

export default function CTA({ onEnquireClick }: CTAProps) {
  return (
    <>
      <style>{`
        @keyframes float-up   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes float-down { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)}  }
        @keyframes spin-slow  { to{transform:rotate(360deg)} }
        @keyframes cta-fade   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .anim-float-up   { animation: float-up   5s ease-in-out infinite; }
        .anim-float-down { animation: float-down 6s ease-in-out infinite; }
        .anim-spin-slow  { animation: spin-slow  28s linear infinite; }
        .cta-content     { animation: cta-fade   .7s ease both; }
        .shimmer-text {
          background:linear-gradient(90deg,#e8c08a 0%,#fff 40%,#e8c08a 60%,#d4a96a 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text; animation:shimmer 4s linear infinite;
        }
      `}</style>

      <section className="relative bg-primary py-12 lg:py-20 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* Decorative rings */}
        <div className="anim-spin-slow pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full border-2 border-dashed border-white/8" />
        <div className="anim-spin-slow pointer-events-none absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-white/6" style={{ animationDirection:'reverse' }} />

        {/* Geometric shapes */}
        <div className="anim-float-up  pointer-events-none absolute top-8  left-8  w-12 h-12 rounded-full border-2 border-white/15" />
        <div className="               pointer-events-none absolute top-14 left-20 w-3  h-3  bg-secondary/60 rotate-45" />
        <div className="anim-float-down pointer-events-none absolute top-6 right-16 w-9 h-9 border-2 border-white/12 rotate-45" />
        <div className="               pointer-events-none absolute top-4  right-8  w-2  h-2  rounded-full bg-white/30" />
        <div className="               pointer-events-none absolute bottom-8 left-1/3 w-2 h-2 rounded-full bg-secondary/50" />
        <div className="anim-float-up  pointer-events-none absolute bottom-10 right-1/4 w-8 h-8 rounded-full border border-white/15" />

        {/* Dot grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage:`radial-gradient(circle,white 1px,transparent 1px)`, backgroundSize:'28px 28px' }}
        />

        {/* Content */}
        <div className="cta-content relative z-10 max-w-3xl mx-auto text-center">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-6">
            Limited Plots Available
          </div>

          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-black text-white leading-[1.08] tracking-tight mb-3">
            You&apos;re One Step Closer{' '}
            <br className="hidden sm:block" />
            to Your{' '}
            <span className="shimmer-text" style={{ fontFamily: 'Georgia, serif' }}>Dream Plot.</span>
          </h2>

          <div className="flex items-center justify-center gap-3 my-6">
            <div className="h-px w-10 bg-white/20" />
            <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.35em]">Golden Grove · Pressana Infra</span>
            <div className="h-px w-10 bg-white/20" />
          </div>

          <p className="text-white/60 text-[15px] leading-relaxed max-w-lg mx-auto mb-10">
            Book your exclusive site visit today and experience the lifestyle that Golden Grove promises — before plots run out.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onEnquireClick}
              className="group relative inline-flex items-center gap-3 bg-secondary text-white font-bold text-sm px-8 py-4 rounded-2xl overflow-hidden shadow-xl shadow-secondary/40 hover:shadow-2xl hover:shadow-secondary/50 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <span className="relative">Book Site Visit</span>
              <span className="relative w-7 h-7 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>

            <a
              href="tel:+916384444700"
              className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/18 border border-white/20 text-white font-semibold text-sm px-7 py-4 rounded-2xl transition-all duration-200"
            >
              <Phone size={14} />
              +91 63844 44700
            </a>
          </div>

          {/* Mini trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            {['DTCP Approved', 'RERA Approved', 'Gated Community', '254 Plots'].map(label => (
              <span key={label} className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">
                {label} ·
              </span>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}