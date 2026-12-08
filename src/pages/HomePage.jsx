import Hero from '../components/Hero'
import LogoMarquee from '../components/LogoMarquee'
import FilmReelSection from '../components/FilmReelSection'
import StudioIntro from '../components/StudioIntro'
import FeaturedWork from '../components/FeaturedWork'
import ServicesSection from '../components/ServicesSection'
import AboutSection from '../components/AboutSection'
import StudioMethod from '../components/StudioMethod'
import TestimonialsSection from '../components/TestimonialsSection'
import RecognitionSection from '../components/RecognitionSection'
import SavingsTickerSection from '../components/SavingsTickerSection'
import AudienceSwitcherSection from '../components/AudienceSwitcherSection'
import FaqSection from '../components/FaqSection'
import CtaBanner from '../components/CtaBanner'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LogoMarquee />
      <FilmReelSection />
      <StudioIntro />
      <FeaturedWork />
      <ServicesSection />
      <AboutSection />
      <StudioMethod />
      <TestimonialsSection />
      <RecognitionSection />
      <SavingsTickerSection />
      <AudienceSwitcherSection />
      <FaqSection />
      <CtaBanner />
    </main>
  )
}
