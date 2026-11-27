import { site, navLinks } from '../data/site.js'
import '../styles/Footer.css'

// Worked out once when the page loads, so the copyright year stays current.
const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <p className="footer__copy">
          © {year} {site.name}. Built with React and Vite.
        </p>

        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#top">Back to top ↑</a>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  )
}
