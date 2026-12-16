import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import RouteTransition from './components/RouteTransition'
import SubscribePopup from './components/SubscribePopup'
import UnrentedAssistant from './components/UnrentedAssistant'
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
import AuthPage from './pages/AuthPage'
import AdminPage from './pages/AdminPage'
import SubmitProjectPage from './pages/SubmitProjectPage'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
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
  const location = useLocation()

  return (
    <>
      <LoadingScreen />
      <RouteTransition />
      <SubscribePopup />
      <UnrentedAssistant />
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          style={{ willChange: 'transform, opacity' }}
        >
          <ScrollToTop />
          <Routes location={location}>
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

            <Route path="/login" element={<AuthPage />} />
            <Route path="/signup" element={<AuthPage />} />
            <Route path="/unrented/login" element={<AuthPage />} />
            <Route path="/unrented/signup" element={<AuthPage />} />

            <Route path="/admin" element={<AdminPage />} />
            <Route path="/unrented/admin" element={<AdminPage />} />

            <Route path="/submit" element={<SubmitProjectPage />} />
            <Route path="/apply" element={<SubmitProjectPage />} />
            <Route path="/unrented/submit" element={<SubmitProjectPage />} />
            <Route path="/unrented/apply" element={<SubmitProjectPage />} />

            <Route path="*" element={<HomePage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
      <Footer />
    </>
  )
}
