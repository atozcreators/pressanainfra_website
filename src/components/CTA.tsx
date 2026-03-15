'use client'

import { useState } from 'react'
import { Phone, User, Mail, Languages, CheckCircle2, Loader2, ArrowRight, ShieldCheck } from 'lucide-react'

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    language: 'english',
    consent: true,
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.phone) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 900))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  return (
    <>
      <style>{`
        @keyframes float-up   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes float-down { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)}  }
        @keyframes spin-slow  { to{transform:rotate(360deg)} }
        @keyframes cta-fade   { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer    { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes success-in { from{opacity:0;transform:scale(.9)} to{opacity:1;transform:scale(1)} }

        .anim-float-up   { animation: float-up   5s ease-in-out infinite; }
        .anim-float-down { animation: float-down 6s ease-in-out infinite; }
        .anim-spin-slow  { animation: spin-slow  28s linear infinite; }
        .cta-left   { animation: cta-fade .65s cubic-bezier(.16,1,.3,1) both; }
        .cta-right  { animation: cta-fade .65s cubic-bezier(.16,1,.3,1) .12s both; }
        .success-in { animation: success-in .5s cubic-bezier(.16,1,.3,1) both; }

        .shimmer-text {
          background: linear-gradient(90deg,#e8c08a 0%,#fff 40%,#e8c08a 60%,#d4a96a 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        .form-input {
          background: rgba(255,255,255,0.07);
          border: 1.5px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          color: white;
          transition: border-color .2s, background .2s;
          outline: none;
          width: 100%;
          padding: 12px 14px 12px 42px;
          font-size: 13.5px;
        }
        .form-input::placeholder { color: rgba(255,255,255,0.35); }
        .form-input:focus {
          border-color: var(--color-secondary);
          background: rgba(255,255,255,0.11);
        }
        .form-input option { background: #1a1a1a; color: white; }
        .form-select {
          background: rgba(255,255,255,0.07);
          border: 1.5px solid rgba(255,255,255,0.12);
          border-radius: 14px;
          color: white;
          transition: border-color .2s, background .2s;
          outline: none;
          width: 100%;
          padding: 12px 14px 12px 42px;
          font-size: 13.5px;
          appearance: none;
          cursor: pointer;
        }
        .form-select:focus {
          border-color: var(--color-secondary);
          background: rgba(255,255,255,0.11);
        }
        .form-select option { background: #101010; color: white; }
      `}</style>

      <section className="relative bg-primary py-16 lg:py-24 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* ── Background decorations ── */}
        <div className="anim-spin-slow pointer-events-none absolute -top-28 -right-28 w-[500px] h-[500px] rounded-full border-2 border-dashed border-secondary/80" />
        <div className="anim-spin-slow pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full border-2 border-dashed border-secondary/60" style={{ animationDirection:'reverse' }} />
        <div className="anim-float-up  pointer-events-none absolute top-8  left-10  w-12 h-12 rounded-full border-2 border-white/30" />
        <div className="               pointer-events-none absolute top-16 left-24  w-3  h-3  bg-secondary/60 rotate-45" />
        <div className="anim-float-down pointer-events-none absolute top-10 right-16 w-9  h-9  border-2 border-white/30 rotate-45" />
        <div className="               pointer-events-none absolute top-6  right-10  w-2  h-2  rounded-full bg-white/30" />
        <div className="anim-float-up  pointer-events-none absolute bottom-12 right-[22%] w-8 h-8 rounded-full border border-secondary/60" />
        <div className="               pointer-events-none absolute bottom-10 left-[35%] w-2.5 h-2.5 bg-secondary/50 rotate-12" />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{ backgroundImage:`radial-gradient(circle,white 1px,transparent 1px)`, backgroundSize:'28px 28px' }}
        />

        {/* ══════ MAIN LAYOUT ══════ */}
        <div className="relative z-10 max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">

          {/* ── LEFT: Copy ── */}
          <div className="cta-left text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/18 text-white/75 text-[10px] font-bold uppercase tracking-[0.28em] px-4 py-2 rounded-full mb-6">
              Limited Plots Available
            </div>

            <h2
              className="font-black text-white leading-[1.06] tracking-tight mb-4"
              style={{ fontSize: 'clamp(2rem,4.2vw,3.4rem)' }}
            >
              You&apos;re One Step{' '}
              <br className="hidden sm:block" />
              Closer to Your{' '}
              <span className="shimmer-text" style={{ fontFamily: 'Georgia, serif' }}>
                Dream Plot.
              </span>
            </h2>

            <div className="flex items-center justify-center lg:justify-start gap-3 mb-5">
              <div className="h-px w-10 bg-secondary/60" />
              <span className="text-secondary text-[10px] font-bold uppercase tracking-[0.35em]">
                Golden Grove · Pressana Infra
              </span>
            </div>

            <p className="text-white/55 text-[14.5px] leading-relaxed max-w-md mx-auto lg:mx-0 mb-8">
              Book your exclusive site visit today and experience the lifestyle that Golden Grove promises — before plots run out.
            </p>

            {/* Phone CTA */}
            <a
              href="tel:+916384444700"
              className="inline-flex items-center gap-3 bg-white/8 hover:bg-white/14 border border-white/15 text-white font-semibold text-sm px-6 py-3.5 rounded-2xl transition-all duration-200 mb-8"
            >
              <div className="w-7 h-7 rounded-lg bg-secondary/25 flex items-center justify-center">
                <Phone size={13} className="text-secondary" />
              </div>
              +91 63844 44700
            </a>

            {/* Trust badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {['DTCP Approved', 'RERA Approved', 'Gated Community'].map(label => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold text-white/50 bg-white/6 border border-white/10 px-3 py-1.5 rounded-full uppercase tracking-wider"
                >
                  <ShieldCheck size={9} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Inline form card ── */}
          <div className="cta-right">
            <div className="relative bg-white/5 border border-white/12 rounded-3xl overflow-hidden shadow-2xl shadow-black/20 backdrop-blur-sm">

              {/* Form card top accent line */}
              <div className="h-1 w-full bg-gradient-to-r from-secondary via-secondary/60 to-transparent" />

              <div className="px-6 sm:px-8 py-8">

                {/* Form header */}
                <div className="mb-7">
                  <p className="text-white font-black text-lg leading-tight mb-1">
                    Enquire Now
                  </p>
                  <p className="text-white/45 text-[13px]">
                    Fill in your details and our team will reach out shortly.
                  </p>
                </div>

                {submitted ? (
                  /* ── Success state ── */
                  <div className="success-in flex flex-col items-center justify-center py-10 text-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-secondary/20 border-2 border-secondary/40 flex items-center justify-center">
                      <CheckCircle2 size={28} className="text-secondary" />
                    </div>
                    <div>
                      <p className="text-white font-black text-lg">Thank You!</p>
                      <p className="text-white/50 text-sm mt-1">
                        We&apos;ll contact you soon to schedule your site visit.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSubmitted(false); setFormData({ name:'', phone:'', email:'', language:'english', consent:true }) }}
                      className="text-secondary text-sm font-bold underline underline-offset-2 hover:text-secondary/70 transition-colors"
                    >
                      Submit another enquiry
                    </button>
                  </div>
                ) : (
                  /* ── Form fields ── */
                  <div className="space-y-4">

                    {/* Name */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <User size={15} className="text-secondary/70" />
                      </div>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Full Name *"
                        className="form-input"
                      />
                    </div>

                    {/* Phone */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Phone size={15} className="text-secondary/70" />
                      </div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Phone Number *"
                        className="form-input"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <Mail size={15} className="text-secondary/70" />
                      </div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Email Address"
                        className="form-input"
                      />
                    </div>

                    {/* Language */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                        <Languages size={15} className="text-secondary/70" />
                      </div>
                      <select
                        name="language"
                        value={formData.language}
                        onChange={handleChange}
                        className="form-select"
                      >
                        <option value="english">English</option>
                        <option value="tamil">Tamil</option>
                        <option value="telugu">Telugu</option>
                        <option value="kannada">Kannada</option>
                      </select>
                    </div>

                    {/* Consent */}
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative mt-0.5 shrink-0">
                        <input
                          type="checkbox"
                          name="consent"
                          checked={formData.consent}
                          onChange={handleChange}
                          className="sr-only"
                        />
                        <div className={`w-4.5 h-4.5 w-[18px] h-[18px] rounded-md border-2 flex items-center justify-center transition-all ${formData.consent ? 'bg-secondary border-secondary' : 'border-white/25 bg-white/5'}`}>
                          {formData.consent && (
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] text-white/40 leading-relaxed">
                        I authorise Pressana Infra & its representatives to contact me via Email / SMS / WhatsApp / Call. This will override DND/NDNC.
                      </span>
                    </label>

                    {/* Submit */}
                    <button
                      onClick={handleSubmit}
                      disabled={isSubmitting || !formData.name || !formData.phone}
                      className="group relative w-full inline-flex items-center justify-center gap-3 bg-secondary text-white font-bold text-sm py-4 rounded-2xl overflow-hidden shadow-xl shadow-secondary/30 hover:shadow-2xl hover:shadow-secondary/40 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-300 mt-1"
                    >
                      <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin relative" />
                          <span className="relative">Submitting…</span>
                        </>
                      ) : (
                        <>
                          <span className="relative">Submit Enquiry</span>
                          <span className="relative w-7 h-7 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition-colors">
                            <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </>
                      )}
                    </button>

                  </div>
                )}
              </div>
            </div>

            {/* Card glow */}
            <div className="absolute -bottom-4 left-8 right-8 h-8 bg-secondary/15 blur-2xl rounded-full -z-10" />
          </div>

        </div>
      </section>
    </>
  )
}