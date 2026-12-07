import './LogoMarquee.css'

const CLIENT_LOGOS = [
  { id: 'halden', label: 'halden', style: 'halden' },
  { id: 'norra', label: 'NORRA/LABS', style: 'norra' },
  { id: 'pulse', label: 'Pulse', style: 'pulse' },
  { id: 'orbit', label: 'ORBIT RECORDS', style: 'orbit' },
  { id: 'ember', label: 'ember', style: 'ember' },
  { id: 'fieldnote', label: 'FIELDNOTE', style: 'fieldnote' },
  { id: 'kiln', label: 'Kiln&Co', style: 'kiln' },
  { id: 'vela', label: 'VELA', style: 'vela' },
]

function LogoTrack() {
  return (
    <div className="marquee-track">
      {CLIENT_LOGOS.map((logo) => (
        <div key={logo.id} className="marquee-cell">
          <span className={`client-mark client-mark--${logo.style}`}>
            {logo.style === 'pulse' && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                <circle cx="8" cy="8" r="2.2" fill="currentColor" />
              </svg>
            )}
            {logo.style === 'orbit' && (
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <ellipse
                  cx="8"
                  cy="8"
                  rx="6.8"
                  ry="3.2"
                  transform="rotate(-24 8 8)"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <circle cx="8" cy="8" r="1.8" fill="currentColor" />
              </svg>
            )}
            {logo.label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function LogoMarquee() {
  return (
    <section id="trusted-logos" className="marquee-section">
      <div className="container">
        <div className="marquee-header">
          <span className="eyebrow marquee-eyebrow">
            [ TRUSTED BY 40+ AMBITIOUS BRANDS ]
          </span>
        </div>

        <div className="marquee-viewport">
          <div className="marquee-rail">
            <LogoTrack />
            <LogoTrack aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  )
}
