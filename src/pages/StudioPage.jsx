import StudioIntro from '../components/StudioIntro'
import AboutSection from '../components/AboutSection'
import StudioMethod from '../components/StudioMethod'
import RecognitionSection from '../components/RecognitionSection'
import CtaBanner from '../components/CtaBanner'
import './Pages.css'

export default function StudioPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ ABOUT KONTRA ]</span>
          <h1 className="display-section">
            Studio<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Founded in Lisbon in 2014. A senior team of strategists, designers,
            and motion directors building brands that refuse to blend in.
          </p>
        </div>
      </section>

      <StudioIntro />
      <AboutSection />
      <StudioMethod />
      <RecognitionSection />
      <CtaBanner />
    </main>
  )
}
