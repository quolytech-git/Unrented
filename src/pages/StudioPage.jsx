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
          <span className="eyebrow subpage-eyebrow">[ ABOUT UNRENTED ]</span>
          <h1 className="display-section">
            Unrented<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Tools you own, not rent. Unrented is the open-source part of
            quolytech.com, for teams done paying monthly rent for basic
            software. Our first tools are coming soon.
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
