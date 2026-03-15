import Header from "./components/Header"
import Hero from "./components/Hero"
import { useState } from 'react'
import EnquireModal from './components/enquire-modal'
import About from "./components/About"
import Amenities from "./components/Amenities"
import Location from "./components/Location"
import FAQ from "./components/FAQ"
import CTA from "./components/CTA"
import Footer from "./components/Footer"

export default function App() {
  const [isEnquireOpen, setIsEnquireOpen] = useState(false)

  const openEnquire = () => setIsEnquireOpen(true)
  const closeEnquire = () => setIsEnquireOpen(false)
  return (
    <div>
      <Header onEnquireClick={() => setIsEnquireOpen(true)} />
      <Hero />
      <About />
      <Amenities />
      <Location />
      <FAQ />
      <CTA onEnquireClick={openEnquire} />
      <Footer />

      <EnquireModal isOpen={isEnquireOpen} onClose={() => setIsEnquireOpen(false)} />
    </div>
  )
}