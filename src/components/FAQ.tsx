'use client'

import { useState, useRef, useEffect } from 'react'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What type of property is Golden Grove?',
    a: 'Golden Grove by Pressana Infra offers premium residential villa plots in a high-growth location at Nanjundapuram, Coimbatore — inside a fully gated community with 60+ world-class amenities.',
  },
  {
    q: 'What plot sizes are available at Golden Grove?',
    a: 'Golden Grove offers plot sizes ranging from 3 cents to 6 cents, suitable for individual homes, villas, and family estates. There are 254 units spread across 14.45 acres.',
  },
  {
    q: 'Is Golden Grove DTCP / RERA approved?',
    a: 'Yes. Golden Grove is fully DTCP and RERA approved, ensuring complete legal compliance and a transparent, hassle-free ownership experience.',
  },
  {
    q: 'Can NRIs invest in Golden Grove plots?',
    a: 'Absolutely. NRI buyers are welcome to invest in Golden Grove. Our dedicated team provides end-to-end assistance — from documentation to construction guidance — for a completely smooth experience.',
  },
  {
    q: 'What are Concierge Plots at Golden Grove?',
    a: "Concierge Plots are a first-of-its-kind concept in India, offered exclusively at Golden Grove by Pressana Infra. These plots come with premium lifestyle services and personalised support, enabling a refined living experience from day one.",
  },
  {
    q: 'What is the major location advantage of Golden Grove?',
    a: 'Golden Grove is strategically located at Nanjundapuram, offering easy daily connectivity to Podanur, Ukkadam, Town Hall, Ramanathapuram, and Avinashi Road — placing you at the heart of Coimbatore\'s fastest-growing corridor.',
  },
]

function FAQItem({ q, a, isOpen, onToggle }: { q:string; a:string; isOpen:boolean; onToggle:()=>void }) {
  const bodyRef = useRef<HTMLDivElement>(null)

  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-primary/30 shadow-md shadow-primary/6' : 'border-gray-100 hover:border-gray-200'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left bg-white hover:bg-gray-50/50 transition-colors"
      >
        <span className="font-bold text-[15px] text-gray-800 pr-4">{q}</span>
        <span className={`shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-0' : 'bg-gray-100 text-gray-500'}`}>
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <div
        ref={bodyRef}
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? `${bodyRef.current?.scrollHeight}px` : '0px' }}
      >
        <div className="px-6 pb-5 pt-0">
          <div className="h-px bg-gray-100 mb-4" />
          <p className="text-[14px] text-gray-500 leading-relaxed">{a}</p>
        </div>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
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
        @keyframes faq-in { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .faq-item { animation: faq-in .55s ease both; }
        .faq-item:nth-child(1) { animation-delay:.05s; }
        .faq-item:nth-child(2) { animation-delay:.12s; }
        .faq-item:nth-child(3) { animation-delay:.19s; }
        .faq-item:nth-child(4) { animation-delay:.26s; }
        .faq-item:nth-child(5) { animation-delay:.33s; }
        .faq-item:nth-child(6) { animation-delay:.40s; }
        .faq-hidden { opacity:0; }
        @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .shimmer-text {
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text; -webkit-text-fill-color:transparent;
          background-clip:text; animation:shimmer 4s linear infinite;
        }
      `}</style>

      <section ref={ref} className="relative bg-background py-12 lg:py-20 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* BG */}
        <div className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full bg-secondary/4 blur-3xl" />

        <div className="w-full">

          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/8 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-5">
              FAQ
            </div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.7rem)] font-black text-gray-900 leading-tight tracking-tight mb-3">
              Got{' '}
              <span className="text-secondary" style={{ fontFamily: 'Georgia, serif' }}>Questions?</span>
            </h2>
            <p className="text-gray-400 text-[15px]">Everything you need to know about Golden Grove.</p>
            <div className="flex items-center justify-center gap-3 mt-5">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary" />
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary" />
            </div>
          </div>

          {/* Accordion */}
          <div className={`space-y-3 ${!visible ? 'faq-hidden' : ''}`}>
            {faqs.map((faq, i) => (
              <div key={i} className={`faq-item ${!visible ? 'opacity-0' : ''}`}>
                <FAQItem
                  q={faq.q}
                  a={faq.a}
                  isOpen={openIndex === i}
                  onToggle={() => setOpenIndex(openIndex === i ? null : i)}
                />
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}