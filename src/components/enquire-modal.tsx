'use client'

import { useState, useEffect } from 'react'
import { X, User, Mail, Phone, Languages, CalendarCheck, Loader2 } from 'lucide-react'

/**
 * ═══════════════════════════════════════════════
 *  SITE-WIDE COLOR TOKENS  — Charcoal + Copper
 *  Add these to your tailwind.config.js or globals.css
 * ═══════════════════════════════════════════════
 *
 *  --re-charcoal:   #1C1C1E   → headings, header bg
 *  --re-mid:        #3A3A3C   → body text
 *  --re-muted:      #8A8480   → placeholders, secondary labels
 *  --re-copper:     #B87333   → primary CTA, accents, icons
 *  --re-copper-lt:  #D4956A   → hover states, soft accents
 *  --re-bg:         #FAFAF9   → modal / page background
 *  --re-surface:    #FFFFFF   → input surfaces
 *  --re-border:     #E8E4E0   → dividers, input borders
 *
 *  FlyonUI / DaisyUI theme block:
 *    primary:   "#B87333"
 *    neutral:   "#1C1C1E"
 *    base-100:  "#FAFAF9"
 *    base-200:  "#F0ECE8"
 *    base-300:  "#E8E4E0"
 */

interface EnquireModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function EnquireModal({ isOpen, onClose }: EnquireModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    language: 'english',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async () => {
    if (!formData.name || !formData.email || !formData.phone) return
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    setIsSubmitting(false)
    alert('Thank you! We will schedule your site visit soon.')
    setFormData({ name: '', email: '', phone: '', language: 'english' })
    onClose()
  }

  const [visible, setVisible] = useState(isOpen)
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setVisible(true)

      // delay so browser paints initial state
      setTimeout(() => {
        setAnimate(true)
      }, 10)

    } else {
      setAnimate(false)

      const timer = setTimeout(() => {
        setVisible(false)
      }, 300)

      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (!visible) return null

  return (
    <>
      {/* ── Backdrop ── */}
      <div
        className={`fixed inset-0 z-40 backdrop-blur-[2px] transition-opacity duration-300
  ${animate ? "opacity-100 bg-[#1C1C1E]/40" : "opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* ── Modal wrapper ── */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className={`modal-content w-full max-w-md bg-[#FAFAF9] rounded-lg shadow-xl border border-[#E8E4E0]
  transform transition-all duration-300 ease-out
  ${animate
            ? "opacity-100 scale-100 translate-y-0"
            : "opacity-0 scale-95 translate-y-6"
          }`}>

          {/* ── Header ── */}
          <div className="modal-header bg-white px-6 pt-6 pb-5 border-b border-[#E8E4E0] rounded-t-lg">
            <div className="flex items-start justify-between w-full">
              <div className="flex items-center gap-3">
                {/* Copper accent bar */}
                <span className="w-1 h-12 rounded-full bg-primary shrink-0" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-primary mb-0.5">
                    Site Visit
                  </p>
                  <h3
                    id="modal-title"
                    className="modal-title text-lg font-semibold text-[#1C1C1E] leading-tight"
                  >
                    Book Your Appointment
                  </h3>

                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-px w-6 bg-secondary" />
                    <span className="shimmer-text text-[9px] font-black uppercase tracking-[0.3em]">
                      by Pressana Infra
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="btn btn-text btn-circle btn-sm text-[#8A8480] hover:bg-[#F0ECE8] hover:text-[#1C1C1E] transition-colors mt-0.5"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* ── Body ── */}
          <div className="modal-body px-6 py-5 space-y-4 bg-[#FAFAF9]">

            {/* Name */}
            <div className="space-y-1.5">
              <label
                htmlFor="field-name"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#3A3A3C]"
              >
                Full Name <span className="text-primary normal-case tracking-normal text-xs">*</span>
              </label>
              <div className="input bg-white border border-[#E8E4E0] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 rounded-sm transition-all">
                <User size={16} className="text-primary my-auto me-3 shrink-0" />
                <label className="sr-only" htmlFor="field-name">Full Name</label>
                <input
                  id="field-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Your full name"
                  className="grow bg-transparent text-[#1C1C1E] placeholder:text-[#8A8480]/70 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="field-email"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#3A3A3C]"
              >
                Email <span className="text-primary normal-case tracking-normal text-xs">*</span>
              </label>
              <div className="input bg-white border border-[#E8E4E0] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 rounded-sm transition-all">
                <Mail size={16} className="text-primary my-auto me-3 shrink-0" />
                <label className="sr-only" htmlFor="field-email">Email</label>
                <input
                  id="field-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="your@email.com"
                  className="grow bg-transparent text-[#1C1C1E] placeholder:text-[#8A8480]/70 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label
                htmlFor="field-phone"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#3A3A3C]"
              >
                Phone <span className="text-primary normal-case tracking-normal text-xs">*</span>
              </label>
              <div className="input bg-white border border-[#E8E4E0] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 rounded-sm transition-all">
                <Phone size={16} className="text-primary my-auto me-3 shrink-0" />
                <label className="sr-only" htmlFor="field-phone">Phone</label>
                <input
                  id="field-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="grow bg-transparent text-[#1C1C1E] placeholder:text-[#8A8480]/70 focus:outline-none text-sm"
                />
              </div>
            </div>

            {/* Language */}
            <div className="space-y-1.5">
              <label
                htmlFor="field-language"
                className="block text-[11px] font-semibold uppercase tracking-widest text-[#3A3A3C]"
              >
                Preferred Language
              </label>
              <div className="input bg-white border border-[#E8E4E0] focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10 rounded-sm transition-all">
                <Languages size={16} className="text-primary my-auto me-3 shrink-0" />
                <label className="sr-only" htmlFor="field-language">Preferred Language</label>
                <select
                  id="field-language"
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="grow bg-transparent text-[#1C1C1E] focus:outline-none text-sm cursor-pointer"
                >
                  <option value="english">English</option>
                  <option value="tamil">Tamil</option>
                  <option value="telugu">Telugu</option>
                  <option value="kannada">Kannada</option>
                </select>
              </div>
            </div>

          </div>

          {/* ── Footer ── */}
          <div className="modal-footer bg-white border-t border-[#E8E4E0] px-6 py-4 flex gap-3 rounded-b-lg">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-soft btn-secondary"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn btn-primary"
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 size={16} className="animate-spin" />
                  booking…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <CalendarCheck size={16} />
                  Book
                </span>
              )}
            </button>
          </div>

        </div>
      </div>
    </>
  )
}