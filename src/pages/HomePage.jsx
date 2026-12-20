import Hero from '../components/Hero'
import FilmReelSection from '../components/FilmReelSection'
import StudioIntro from '../components/StudioIntro'
import FeaturedWork from '../components/FeaturedWork'
import ServicesSection from '../components/ServicesSection'
import AboutSection from '../components/AboutSection'
import StudioMethod from '../components/StudioMethod'
import RecognitionSection from '../components/RecognitionSection'
import FaqSection from '../components/FaqSection'
import CtaBanner from '../components/CtaBanner'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FilmReelSection />
      <StudioIntro />
      <FeaturedWork />
      <ServicesSection />
      <AboutSection />
      <StudioMethod />
      <RecognitionSection />
      <FaqSection />
      <CtaBanner />
    </main>
  )
}
