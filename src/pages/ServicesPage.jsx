import ServicesSection from '../components/ServicesSection'
import StudioMethod from '../components/StudioMethod'
import FaqSection from '../components/FaqSection'
import CtaBanner from '../components/CtaBanner'
import { SERVICES } from '../data/services'
import ActionButton from '../components/ActionButton'
import './Pages.css'

export default function ServicesPage() {
  return (
    <main className="subpage">
      <section className="subpage-hero">
        <div className="container">
          <span className="eyebrow subpage-eyebrow">[ OWN YOUR STACK ]</span>
          <h1 className="display-section">
            Services<span className="accent-dot">.</span>
          </h1>
          <p className="subpage-lead">
            Every Unrented tool is free to clone and run yourself. Want a clean
            exit from HubSpot, Typeform, or Zapier? We handle setup, migration,
            and custom builds for a single flat scope.
          </p>
        </div>
      </section>

      <ServicesSection />

      <section className="subpage-section">
        <div className="container">
          <div className="services-matrix">
            {SERVICES.map((service) => (
              <div key={service.id} className="service-matrix-row">
                <div>
                  <span className="mono-label case-label">{service.badge}</span>
                  <h2 className="service-matrix-title">{service.title}</h2>
                </div>
                <p className="case-copy">{service.description}</p>
                <div className="service-matrix-meta">
                  <span className="mono-label">{service.timeline}</span>
                  <span className="mono-label service-matrix-price">
                    {service.price}
                  </span>
                </div>
                <ActionButton to="/unrented/contact" variant="dark">
                  GET STARTED
                </ActionButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StudioMethod />
      <FaqSection />
      <CtaBanner />
    </main>
  )
}
