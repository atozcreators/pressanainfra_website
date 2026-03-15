'use client'

import { MapPin, ArrowRight, Clock, ShieldCheck, Trees, Home, Maximize2, MapPinned, LandPlot, Building } from 'lucide-react'
import { useState } from "react"
import EnquireModal from './enquire-modal'

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <>
      <style>{`
        @keyframes float-up   { 0%,100%{transform:translateY(0)}   50%{transform:translateY(-10px)} }
        @keyframes float-down { 0%,100%{transform:translateY(0)}   50%{transform:translateY(9px)}  }
        @keyframes float-lr   { 0%,100%{transform:translateX(0)}   50%{transform:translateX(7px)}  }
        @keyframes spin-slow  { to{transform:rotate(360deg)}  }
        @keyframes spin-rev   { to{transform:rotate(-360deg)} }
        @keyframes pulse-ring { 0%,100%{opacity:.35;transform:scale(1)} 50%{opacity:.65;transform:scale(1.05)} }
        @keyframes fade-up    { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }

        .anim-float-up   { animation: float-up   5s ease-in-out infinite; }
        .anim-float-down { animation: float-down 6s ease-in-out infinite; }
        .anim-float-lr   { animation: float-lr   4s ease-in-out infinite; }
        .anim-spin-slow  { animation: spin-slow  28s linear infinite; }
        .anim-spin-rev   { animation: spin-rev   18s linear infinite; }
        .anim-pulse-ring { animation: pulse-ring  3s ease-in-out infinite; }

        .fade-up-1{animation:fade-up .6s ease both;}
        .fade-up-2{animation:fade-up .6s ease .1s both;}
        .fade-up-3{animation:fade-up .6s ease .2s both;}
        .fade-up-4{animation:fade-up .6s ease .3s both;}
        .fade-up-5{animation:fade-up .6s ease .4s both;}
        .fade-up-6{animation:fade-up .6s ease .5s both;}

        .shimmer-text{
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          background-clip:text;
          animation:shimmer 4s linear infinite;
        }
        .glass-card{
          background:rgba(255,255,255,0.82);
          backdrop-filter:blur(14px);
          -webkit-backdrop-filter:blur(14px);
        }
        .glass-dark{
          background:rgba(88,126,89,0.90);
          backdrop-filter:blur(14px);
          -webkit-backdrop-filter:blur(14px);
        }
      `}</style>

      <section className="relative min-h-screen bg-background overflow-hidden">

        {/* ── Full page background blobs ── */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-secondary/6 blur-3xl" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: `radial-gradient(circle, var(--color-primary) 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />

        {/* ════ MAIN LAYOUT ════ */}
        <div className="relative z-10 flex flex-col lg:grid lg:grid-cols-[1fr_1fr] xl:grid-cols-[1fr_1.08fr] min-h-screen gap-0 lg:gap-8 xl:gap-12 items-center px-5 sm:px-8 lg:px-12 xl:px-20 pt-24 pb-12">

          {/* ══════════════════════════════════════
              LEFT — text content
          ══════════════════════════════════════ */}
          <div className="relative flex flex-col justify-center py-8 lg:py-0 max-w-xl mx-auto lg:mx-0 w-full">

            {/* Ghost letter depth */}
            <span
              className="pointer-events-none absolute -top-4 -left-4 text-[16rem] font-black text-primary/[0.035] leading-none select-none hidden lg:block"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              G
            </span>

            <div className="relative z-10">

              {/* Eyebrow */}
              <div className="fade-up-1 inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary text-[11px] font-bold uppercase tracking-[0.22em] px-4 py-2 rounded-full mb-7">
                <MapPin size={10} className="shrink-0" />
                Nanjundapuram · Coimbatore
              </div>

              {/* Headline */}
              <h1 className="fade-up-2 tracking-tight leading-[1.06]">
                <span className="block text-[clamp(0.7rem,1.8vw,1.1rem)] font-semibold text-gray-400 uppercase tracking-[0.35em] mb-2">
                  Bespoke
                </span>
                <span
                  className="block text-[clamp(2.8rem,5.5vw,4.6rem)] font-black text-gray-900"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  Lifestyle
                </span>
                <span className="block text-[clamp(1.6rem,3.2vw,2.8rem)] font-light text-gray-600 -mt-1">
                  Living Plots
                </span>
              </h1>

              {/* Shimmer divider */}
              <div className="fade-up-3 flex items-center gap-3 my-6">
                <div className="h-px w-10 bg-gradient-to-r from-secondary to-transparent" />
                <span className="shimmer-text text-[10px] font-black uppercase tracking-[0.4em]">
                  by Pressana Infra
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-secondary/40 to-transparent" />
              </div>

              {/* Body */}
              <p className="fade-up-3 text-gray-500 text-[14.5px] leading-relaxed max-w-md">
                An exclusive gated community crafted for those who seek a refined way of living — where thoughtful design meets the serenity of Nanjundapuram.
              </p>

              {/* Coming soon */}
              <div className="fade-up-4 mt-5 inline-flex items-center gap-2.5 bg-secondary/8 border border-secondary/25 rounded-sm px-5 py-3">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inset-0 rounded-full bg-secondary opacity-50" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-secondary block" />
                </span>
                <Clock size={12} className="text-secondary" />
                <span className="text-secondary font-bold text-xs tracking-widest uppercase">Plots Coming Soon</span>
              </div>

              {/* CTAs */}
              <div className="fade-up-5 mt-8 flex flex-wrap items-center gap-3">
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                  <span className="relative">Book Site Visit</span>
                  <span className="relative w-7 h-7 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </button>
                <button className="btn btn-outline btn-primary border">
                  Get Early Access
                </button>
              </div>

              {/* Trust badges */}
              <div className="fade-up-6 mt-8 flex flex-wrap gap-2">
                {[
                  { label: 'DTCP Approved', icon: ShieldCheck },
                  { label: 'RERA Approved', icon: ShieldCheck },
                  { label: 'Gated Community', icon: Trees },
                ].map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary bg-primary/8 border border-primary/18 px-3 py-1.5 rounded-xl"
                  >
                    <Icon size={11} />
                    {label}
                  </span>
                ))}
              </div>

            </div>
          </div>

          {/* ══════════════════════════════════════
              RIGHT — IMAGE CARD (visible on all screens)
          ══════════════════════════════════════ */}
          <div className="fade-up-2 relative w-full max-w-[520px] mx-auto lg:mx-0 lg:ml-auto py-4 lg:py-10">

            {/* Outer decorative rings — behind card */}
            <div className="anim-spin-slow absolute inset-0 m-auto w-[calc(100%+80px)] h-[calc(100%+80px)] rounded-[2.5rem] border-2 border-dashed border-primary/12 pointer-events-none" />
            <div className="anim-spin-rev absolute inset-0 m-auto w-[calc(100%+48px)] h-[calc(100%+48px)] rounded-[2.5rem] border border-secondary/18 pointer-events-none" />

            {/* ── THE CARD ── */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/15 border border-white/80">

              {/* Image */}
              <div className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=900&q=85"
                  alt="Golden Grove plots"
                  className="w-full h-full object-cover"
                />

                {/* Gradient overlay bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                {/* Subtle primary tint */}
                <div className="absolute inset-0 bg-primary/8 mix-blend-multiply" />

                {/* ── Scattered shapes ON the image ── */}

                {/* Top-left cluster */}
                <div className="anim-float-up absolute top-5 left-5 w-12 h-12 rounded-full border-2 border-white/30" />
                <div className="absolute top-12 left-14 w-3 h-3 bg-secondary/80 rotate-45" />
                <div className="absolute top-4 left-16 w-2 h-2 rounded-full bg-white/50" />

                {/* Top-right cluster */}
                <div className="anim-float-down absolute top-6 right-6 w-9 h-9 border-2 border-white/25 rotate-45" />
                <div className="absolute top-14 right-5 w-2.5 h-2.5 rounded-full bg-secondary/60" />
                <div className="absolute top-4 right-16 w-4 h-4 rounded-full border border-white/40" />

                {/* Mid-right */}
                <div className="anim-float-lr absolute top-[40%] right-4 w-8 h-8 rounded-full bg-white/10 border border-white/30" />
                <div className="absolute top-[48%] right-12 w-3 h-3 bg-secondary/50 rotate-12" />

                {/* Rotating ring in center of image */}
                <div className="absolute top-[30%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 pointer-events-none">
                  <div className="anim-spin-slow w-full h-full rounded-full border border-dashed border-white/20" />
                  <div className="anim-pulse-ring absolute inset-3 rounded-full border border-white/15" />
                </div>

                {/* Bottom scattered dots */}
                <div className="absolute bottom-[30%] left-8 w-2 h-2 rounded-full bg-white/40" />
                <div className="absolute bottom-[35%] left-20 w-1.5 h-1.5 rounded-full bg-secondary/60" />
                <div className="absolute bottom-[28%] right-10 w-2 h-2 rounded-full bg-white/30" />

                {/* ── Floating glass cards INSIDE card ── */}

                {/* Top-right stat */}
                <div className="anim-float-down absolute top-5 right-5 glass-card !bg-background rounded-2xl shadow-lg border border-white/50 px-4 py-3">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Building size={10} className="text-secondary" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-secondary">Size</span>
                  </div>
                  <p className="text-2xl font-black text-gray-900 leading-none">254 <span className="text-sm font-semibold text-gray-400">Units</span></p>
                </div>

                {/* Bottom-left stat */}
                <div className="anim-float-up absolute bottom-5 left-5 glass-card !bg-background rounded-2xl shadow-lg border border-white/50 px-4 py-3">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <MapPinned size={10} className="text-secondary" />
                    <span className="text-[9px] font-bold uppercase tracking-wider text-secondary">Total Area</span>
                  </div>
                  <p className="text-2xl font-black text-primary leading-none">14.45 <span className="text-sm font-semibold text-gray-400">Acres</span></p>
                </div>

                {/* Bottom-center location pill */}
                <div className="anim-float-lr absolute bottom-5 right-0 -translate-x-1/4 !bg-background glass-card rounded-full shadow-lg border border-white/50 px-4 py-2 flex items-center gap-2 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <span className="text-[10px] font-bold text-gray-800">Nanjundapuram</span>
                </div>

                {/* Top-left status badge */}
                <div className="absolute top-5 left-5 !bg-primary glass-dark rounded-xl px-3 py-2 border border-white/20 shadow-lg">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <Maximize2 size={10} className="text-white/70" />
                    <span className="text-[8px] font-bold text-white/70 uppercase tracking-wider">Plot Sizes</span>
                  </div>
                  <p className="text-xs font-black text-white">3 to 6 Cents</p>
                </div>

              </div>{/* end image */}

              {/* ── Card footer strip ── */}
              <div className="bg-white px-5 py-4 flex items-center justify-between border-t border-gray-100">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-0.5">Project</p>
                  <p className="text-sm font-black text-gray-900">Golden Grove · Pressana Infra</p>
                </div>
                <div className="flex items-center gap-1.5 bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
                  <MapPin size={10} className="text-primary" />
                  <span className="text-[10px] font-bold text-primary">Coimbatore</span>
                </div>
              </div>

            </div>{/* end card */}

            {/* Shadow accent beneath card */}
            <div className="absolute -bottom-3 left-4 right-4 h-6 bg-primary/15 blur-xl rounded-full -z-10" />

          </div>
        </div>
      </section>

      <EnquireModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  )
}