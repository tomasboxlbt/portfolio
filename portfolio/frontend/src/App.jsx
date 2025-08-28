
import React, { Suspense, lazy, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useTheme } from './lib/hooks/useTheme.js'
import { setAnalytics } from './lib/analytics.ts'
import { Navbar } from './components/ui/Navbar.jsx'
import { Footer } from './components/ui/Footer.jsx'

const Home = lazy(() => import('./routes/index.jsx'))
const Projects = lazy(() => import('./routes/Projects.jsx'))
const Services = lazy(() => import('./routes/Services.jsx'))
const About = lazy(() => import('./routes/About.jsx'))
const Contact = lazy(() => import('./routes/Contact.jsx'))
const NotFound = lazy(() => import('./routes/NotFound.jsx'))

export default function App() {
  const { theme } = useTheme()

  useEffect(() => {
    // Initialize analytics (disabled by default without ID)
    setAnalytics(import.meta.env.VITE_ANALYTICS_ID || '')
  }, [])

  return (
    <div data-theme={theme} className="app">
      <Navbar />
      <main id="main" tabIndex="-1">
        <Suspense fallback={<div className="loader" role="status" aria-live="polite">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
