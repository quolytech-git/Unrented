import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import RouteTransition from './components/RouteTransition'
import HomePage from './pages/HomePage'
import WorkPage from './pages/WorkPage'
import CaseStudyPage from './pages/CaseStudyPage'
import ServicesPage from './pages/ServicesPage'
import StudioPage from './pages/StudioPage'
import BlogsPage from './pages/BlogsPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'
import PricingPage from './pages/PricingPage'
import BuildersPage from './pages/BuildersPage'
import BuilderProfilePage from './pages/BuilderProfilePage'
import DevelopersPage from './pages/DevelopersPage'
import SupportPage from './pages/SupportPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <LoadingScreen />
      <RouteTransition />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/unrented" element={<HomePage />} />
        <Route path="/unrented/" element={<HomePage />} />

        <Route path="/work" element={<WorkPage />} />
        <Route path="/unrented/work" element={<WorkPage />} />

        <Route path="/work/:slug" element={<CaseStudyPage />} />
        <Route path="/unrented/work/:slug" element={<CaseStudyPage />} />

        <Route path="/services" element={<ServicesPage />} />
        <Route path="/unrented/services" element={<ServicesPage />} />

        <Route path="/studio" element={<StudioPage />} />
        <Route path="/unrented/studio" element={<StudioPage />} />

        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/unrented/blogs" element={<BlogsPage />} />

        <Route path="/contact" element={<ContactPage />} />
        <Route path="/unrented/contact" element={<ContactPage />} />

        <Route path="/legal" element={<LegalPage />} />
        <Route path="/unrented/legal" element={<LegalPage />} />

        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/unrented/pricing" element={<PricingPage />} />

        <Route path="/builders" element={<BuildersPage />} />
        <Route path="/unrented/builders" element={<BuildersPage />} />

        <Route path="/u/:handle" element={<BuilderProfilePage />} />
        <Route path="/unrented/u/:handle" element={<BuilderProfilePage />} />

        <Route path="/developers" element={<DevelopersPage />} />
        <Route path="/unrented/developers" element={<DevelopersPage />} />

        <Route path="/support" element={<SupportPage />} />
        <Route path="/unrented/support" element={<SupportPage />} />

        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  )
}
