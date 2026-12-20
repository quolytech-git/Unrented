import { Link } from 'react-router-dom'

// Shown next to every form that collects personal data.
export default function PrivacyNote({ children }) {
  return (
    <p className="privacy-note">
      {children} <Link to="/legal#privacy">Privacy Policy</Link>
    </p>
  )
}
