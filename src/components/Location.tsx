'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Train, ShoppingBag, GraduationCap, Heart,
  MapPin, Clock, Navigation, Search
} from 'lucide-react'

/* ── Tab data ── */
const tabs = [
  {
    key: 'connectivity', icon: Train, label: 'Connectivity', color: 'primary',
    items: [
      { name: 'Trichy Road, L&T Bypass',        time: '5 min',  dist: '2 km'   },
      { name: 'Podanur Railway Station',          time: '8 min',  dist: '3 km'   },
      { name: 'Podanur Bus Stand',                time: '8 min',  dist: '3 km'   },
      { name: 'Coimbatore Railway Station',       time: '20 min', dist: '9 km'   },
      { name: 'Coimbatore International Airport', time: '25 min', dist: '12 km'  },
      { name: 'Ukkadam & Singanallur Bus Stands', time: '15 min', dist: '6 km'   },
    ],
  },
  {
    key: 'shopping', icon: ShoppingBag, label: 'Shopping', color: 'secondary',
    items: [
      { name: 'Brookfields Mall',        time: '12 min', dist: '5 km' },
      { name: 'Fun Republic Mall',       time: '15 min', dist: '6 km' },
      { name: 'Prozone Mall',            time: '18 min', dist: '7 km' },
      { name: 'PVR / Cinepolis Cinemas', time: '12 min', dist: '5 km' },
      { name: 'Kovai Kondattam Park',    time: '20 min', dist: '9 km' },
      { name: 'VOC Park & Zoo',          time: '18 min', dist: '8 km' },
    ],
  },
  {
    key: 'education', icon: GraduationCap, label: 'Education', color: 'primary',
    items: [
      { name: 'Rathinam College of Arts',         time: '10 min', dist: '7 km'   },
      { name: 'Karpagam Medical College',         time: '10 min', dist: '7 km'   },
      { name: 'Nirmala College for Women',        time: '10 min', dist: '7 km'   },
      { name: 'PSG College of Technology',        time: '15 min', dist: '9.6 km' },
      { name: 'Sri Krishna College of Engg.',     time: '20 min', dist: '8 km'   },
      { name: 'Karpagam Inst. of Technology',     time: '15 min', dist: '8.7 km' },
    ],
  },
  {
    key: 'healthcare', icon: Heart, label: 'Healthcare', color: 'secondary',
    items: [
      { name: "St. Mary's Hospital",        time: '2 min',  dist: '0.5 km' },
      { name: 'GEM Hospital',               time: '10 min', dist: '4 km'   },
      { name: 'Coimbatore Kidney Centre',   time: '10 min', dist: '4 km'   },
      { name: 'KG Hospital',                time: '15 min', dist: '6 km'   },
      { name: 'Coimbatore Medical College', time: '15 min', dist: '7 km'   },
      { name: 'PSG Hospitals',              time: '20 min', dist: '9 km'   },
    ],
  },
]

/* ── Table data ── */
const tableRows = [
  { name: "St. Mary's Hospital",               type: 'Hospital',        dist: '0.5 km', time: '2 mins'  },
  { name: 'Rathinam College of Arts & Science', type: 'College',         dist: '7 km',   time: '10 mins' },
  { name: 'Karpagam Medical College',           type: 'Medical College', dist: '7 km',   time: '10 mins' },
  { name: 'Nirmala College for Women',          type: 'College',         dist: '7 km',   time: '10 mins' },
  { name: 'GEM Hospital',                       type: 'Hospital',        dist: '4 km',   time: '10 mins' },
  { name: 'Coimbatore Kidney Centre',           type: 'Hospital',        dist: '4 km',   time: '10 mins' },
  { name: 'Brookfields Mall',                   type: 'Shopping',        dist: '5 km',   time: '12 mins' },
  { name: 'PVR / Cinepolis Cinemas',            type: 'Shopping',        dist: '5 km',   time: '12 mins' },
  { name: 'Sri Ramakrishna College',            type: 'College',         dist: '10 km',  time: '15 mins' },
  { name: 'PSG College of Technology',          type: 'Engineering',     dist: '9.6 km', time: '15 mins' },
  { name: 'Karpagam Inst. of Technology',       type: 'Engineering',     dist: '8.7 km', time: '15 mins' },
  { name: 'KG Hospital',                        type: 'Hospital',        dist: '6 km',   time: '15 mins' },
  { name: 'CMCH Hospital',                      type: 'Hospital',        dist: '7 km',   time: '15 mins' },
  { name: 'Fun Republic Mall',                  type: 'Shopping',        dist: '6 km',   time: '15 mins' },
  { name: 'Podanur Railway Station',            type: 'Transport',       dist: '3 km',   time: '8 mins'  },
  { name: 'Sri Krishna College of Engg.',       type: 'Engineering',     dist: '8 km',   time: '20 mins' },
  { name: 'Coimbatore Railway Station',         type: 'Transport',       dist: '9 km',   time: '20 mins' },
  { name: 'PSG Hospitals',                      type: 'Hospital',        dist: '9 km',   time: '20 mins' },
  { name: 'Prozone Mall',                       type: 'Shopping',        dist: '7 km',   time: '18 mins' },
  { name: 'Coimbatore Airport',                 type: 'Transport',       dist: '12 km',  time: '25 mins' },
]

const typeMeta: Record<string, { badge: string; dot: string }> = {
  College:          { badge: 'bg-primary/10 text-primary border-primary/20',           dot: 'bg-primary'       },
  'Medical College':{ badge: 'bg-secondary/10 text-secondary border-secondary/20',     dot: 'bg-secondary'     },
  Engineering:      { badge: 'bg-primary/10 text-primary border-primary/20',           dot: 'bg-primary'       },
  Hospital:         { badge: 'bg-red-50 text-red-600 border-red-200',                  dot: 'bg-red-500'       },
  Shopping:         { badge: 'bg-amber-50 text-amber-700 border-amber-200',            dot: 'bg-amber-500'     },
  Transport:        { badge: 'bg-sky-50 text-sky-700 border-sky-200',                  dot: 'bg-sky-500'       },
}

const timeColor = (t: string) => {
  const m = parseInt(t)
  if (m <= 5)  return 'bg-emerald-50 text-emerald-700'
  if (m <= 15) return 'bg-primary/8 text-primary'
  return 'bg-secondary/8 text-secondary'
}

const types = ['All', 'College', 'Medical College', 'Engineering', 'Hospital', 'Shopping', 'Transport']

export default function Location() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible]   = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [filter, setFilter]     = useState('All')
  const [search, setSearch]     = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.08 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  const filtered = tableRows.filter(r => {
    const matchType   = filter === 'All' || r.type === filter
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) ||
                        r.type.toLowerCase().includes(search.toLowerCase())
    return matchType && matchSearch
  })

  const tab = tabs[activeTab]

  return (
    <>
      <style>{`
        @keyframes loc-fade  { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes tab-slide { from{opacity:0;transform:translateX(12px)} to{opacity:1;transform:translateX(0)} }
        @keyframes shimmer   { 0%{background-position:-200% center} 100%{background-position:200% center} }
        @keyframes row-in    { from{opacity:0;transform:translateX(-6px)} to{opacity:1;transform:translateX(0)} }

        .loc-show   { animation: loc-fade  .6s cubic-bezier(.16,1,.3,1) both; }
        .tab-show   { animation: tab-slide .3s  cubic-bezier(.16,1,.3,1) both; }
        .loc-hidden { opacity:0; }

        .shimmer-text {
          background:linear-gradient(90deg,var(--color-secondary) 0%,#d4a96a 40%,var(--color-secondary) 60%,#c4893a 100%);
          background-size:200% auto;
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
          background-clip:text;animation:shimmer 4s linear infinite;
        }

        /* ── Scrollable tbody trick ── */
        .scroll-table         { border-collapse: separate; border-spacing: 0; width: 100%; }
        .scroll-table thead   { display: table; width: 100%; table-layout: fixed; }
        .scroll-table thead th{
          position: sticky; top: 0; z-index: 2;
          background: #fafafa;
          font-size: 10.5px; font-weight: 800;
          text-transform: uppercase; letter-spacing: .14em;
          color: #9ca3af;
          padding: 13px 18px;
          border-bottom: 2px solid #f1f5f9;
        }
        .scroll-table tbody {
          display: block;
          max-height: 420px;
          overflow-y: auto;
          scrollbar-width: thin;
          scrollbar-color: var(--color-secondary) #f1f5f9;
        }
        .scroll-table tbody::-webkit-scrollbar       { width: 5px; }
        .scroll-table tbody::-webkit-scrollbar-track { background: #f8fafc; border-radius: 9px; }
        .scroll-table tbody::-webkit-scrollbar-thumb { background: var(--color-secondary); border-radius: 9px; }
        .scroll-table tbody tr {
          display: table; width: 100%; table-layout: fixed;
          animation: row-in .3s ease both;
        }
        .scroll-table tbody tr td {
          padding: 13px 18px;
          font-size: 13px;
          color: #374151;
          border-bottom: 1px solid #f8fafc;
          vertical-align: middle;
        }
        .scroll-table tbody tr:hover td { background: #fafafa; }
        .scroll-table tbody tr:last-child td { border-bottom: none; }

        /* row stagger */
        .scroll-table tbody tr:nth-child(1)  { animation-delay:.02s }
        .scroll-table tbody tr:nth-child(2)  { animation-delay:.04s }
        .scroll-table tbody tr:nth-child(3)  { animation-delay:.06s }
        .scroll-table tbody tr:nth-child(4)  { animation-delay:.08s }
        .scroll-table tbody tr:nth-child(5)  { animation-delay:.10s }
        .scroll-table tbody tr:nth-child(6)  { animation-delay:.12s }
        .scroll-table tbody tr:nth-child(7)  { animation-delay:.14s }
        .scroll-table tbody tr:nth-child(8)  { animation-delay:.16s }
        .scroll-table tbody tr:nth-child(9)  { animation-delay:.18s }
        .scroll-table tbody tr:nth-child(10) { animation-delay:.20s }
      `}</style>

      <section ref={ref} className="relative bg-background py-16 lg:py-24 px-5 sm:px-8 lg:px-20 overflow-hidden">

        {/* BG */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-56 bg-primary/3 blur-3xl rounded-full" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-80 h-80 rounded-full bg-secondary/4 blur-3xl" />

        <div className={`max-w-6xl mx-auto ${!visible ? 'loc-hidden' : 'loc-show'}`}>

          {/* ── Section header ── */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-secondary/8 border border-secondary/20 text-secondary text-[10px] font-bold uppercase tracking-[0.25em] px-4 py-2 rounded-full mb-5">
              <MapPin size={10} />
              Prime Location
            </div>
            <h2
              className="font-black text-gray-900 leading-tight tracking-tight mb-3"
              style={{ fontSize: 'clamp(1.8rem,3.5vw,2.8rem)' }}
            >
              Seamlessly{' '}
              <span className="shimmer-text" style={{ fontFamily: 'Georgia, serif' }}>Connected</span>
            </h2>
            <p className="text-gray-400 text-[15px] max-w-lg mx-auto">
              Everything you need is minutes away from Golden Grove, Nanjundapuram.
            </p>
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-secondary" />
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-secondary" />
            </div>
          </div>

          {/* ══ TOP — Map + Tab Cards ══ */}
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 lg:gap-8 mb-10 items-stretch">

            {/* Map */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl shadow-primary/10 border border-gray-100 min-h-[340px]">
              <iframe
                title="Golden Grove Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3916.5!2d76.9855!3d11.0168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDAxJzAwLjUiTiA3NsKwNTknMDcuOCJF!5e0!3m2!1sen!2sin!4v1"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 bg-white/92 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100 px-4 py-3 z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse shrink-0" />
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Location</p>
                    <p className="text-sm font-black text-gray-900">Nanjundapuram, Coimbatore</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tab pill nav + card */}
            <div className="flex flex-col gap-3">
              {/* Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                {tabs.map((t, i) => {
                  const Icon = t.icon
                  const active = i === activeTab
                  return (
                    <button
                      key={t.key}
                      onClick={() => setActiveTab(i)}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl border transition-all duration-200
                        ${active
                          ? t.color === 'primary'
                            ? 'bg-primary text-white border-primary shadow-md shadow-primary/20'
                            : 'bg-secondary text-white border-secondary shadow-md shadow-secondary/20'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'
                        }`}
                    >
                      <Icon size={11} />
                      {t.label}
                    </button>
                  )
                })}
              </div>

              {/* Tab card */}
              <div
                key={activeTab}
                className="tab-show bg-white border border-gray-100 rounded-3xl shadow-lg shadow-primary/5 overflow-hidden flex-1"
              >
                {/* Card header */}
                <div className={`px-5 py-4 flex items-center gap-3 border-b border-gray-100 ${tab.color === 'primary' ? 'bg-primary/4' : 'bg-secondary/4'}`}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${tab.color === 'primary' ? 'bg-primary/12' : 'bg-secondary/12'}`}>
                    <tab.icon size={16} className={tab.color === 'primary' ? 'text-primary' : 'text-secondary'} />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">Category</p>
                    <p className="text-sm font-black text-gray-900">{tab.label}</p>
                  </div>
                  <span className={`ml-auto text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${tab.color === 'primary' ? 'text-primary bg-primary/8 border-primary/20' : 'text-secondary bg-secondary/8 border-secondary/20'}`}>
                    {tab.items.length} places
                  </span>
                </div>

                {/* Items */}
                <div className="divide-y divide-gray-50">
                  {tab.items.map((item, i) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between px-5 py-3.5 hover:bg-gray-50/60 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors
                          ${tab.color === 'primary' ? 'bg-primary/6 group-hover:bg-primary/12' : 'bg-secondary/6 group-hover:bg-secondary/12'}`}>
                          <Navigation size={11} className={tab.color === 'primary' ? 'text-primary' : 'text-secondary'} />
                        </div>
                        <span className="text-[13px] font-semibold text-gray-700">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2.5 shrink-0 ml-3">
                        <div className="flex items-center gap-1 text-[11px] text-gray-400 font-medium">
                          <MapPin size={9} className="text-secondary" />
                          {item.dist}
                        </div>
                        <div className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full
                          ${tab.color === 'primary' ? 'text-primary bg-primary/8' : 'text-secondary bg-secondary/8'}`}>
                          <Clock size={9} />
                          {item.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ══ BOTTOM — Scrollable Datatable ══ */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-primary/6 overflow-hidden">

            {/* Table toolbar */}
            <div className="px-6 py-5 border-b border-gray-100">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">

                {/* Title */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-gray-400 mb-0.5">Proximity Guide</p>
                  <p className="text-lg font-black text-gray-900">
                    Nearby Institutions &amp; Places
                    <span className="ml-2 text-sm font-semibold text-gray-400">({filtered.length} results)</span>
                  </p>
                </div>

                {/* Search */}
                <div className="relative">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search places…"
                    className="pl-9 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all w-48 placeholder:text-gray-400 text-gray-700"
                  />
                </div>
              </div>

              {/* Filter pills */}
              <div className="flex items-center gap-1.5 flex-wrap mt-4">
                {types.map(t => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full border transition-all duration-150
                      ${filter === t
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'
                      }`}
                  >
                    {t !== 'All' && (
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${typeMeta[t]?.dot ?? 'bg-gray-400'}`} />
                    )}
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* ── Scrollable table ── */}
            <div className="overflow-x-auto">
              <table className="scroll-table">
                <thead>
                  <tr>
                    <th style={{ width:'44%' }} className="text-left">Institution / Place</th>
                    <th style={{ width:'22%' }} className="text-left">Type</th>
                    <th style={{ width:'17%' }} className="text-left">Distance</th>
                    <th style={{ width:'17%' }} className="text-left">Travel Time</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-12 text-gray-400 text-sm">
                        No results found for &quot;{search}&quot;
                      </td>
                    </tr>
                  ) : (
                    filtered.map((row, i) => {
                      const meta = typeMeta[row.type] ?? { badge: 'bg-gray-100 text-gray-600 border-gray-200', dot: 'bg-gray-400' }
                      return (
                        <tr key={i}>
                          {/* Name */}
                          <td>
                            <div className="flex items-center gap-2.5">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${meta.dot}`} />
                              <span className="font-semibold text-gray-800">{row.name}</span>
                            </div>
                          </td>

                          {/* Type badge */}
                          <td>
                            <span className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-full border ${meta.badge}`}>
                              {row.type}
                            </span>
                          </td>

                          {/* Distance */}
                          <td>
                            <div className="flex items-center gap-1.5">
                              <MapPin size={11} className="text-secondary shrink-0" />
                              <span className="font-bold text-gray-700 text-[13px]">{row.dist}</span>
                            </div>
                          </td>

                          {/* Time */}
                          <td>
                            <div className={`inline-flex items-center gap-1.5 text-[12px] font-bold px-3 py-1 rounded-full ${timeColor(row.time)}`}>
                              <Clock size={10} />
                              {row.time}
                            </div>
                          </td>
                        </tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Table footer */}
            <div className="px-6 py-3.5 border-t border-gray-100 flex items-center justify-between bg-gray-50/60">
              <p className="text-[12px] text-gray-400">
                Showing <span className="font-bold text-gray-600">{filtered.length}</span> of{' '}
                <span className="font-bold text-gray-600">{tableRows.length}</span> places
              </p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-semibold text-gray-400">&lt; 5 min</span>
                <span className="w-2 h-2 rounded-full bg-primary ml-2" />
                <span className="text-[10px] font-semibold text-gray-400">5–15 min</span>
                <span className="w-2 h-2 rounded-full bg-secondary ml-2" />
                <span className="text-[10px] font-semibold text-gray-400">&gt; 15 min</span>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}