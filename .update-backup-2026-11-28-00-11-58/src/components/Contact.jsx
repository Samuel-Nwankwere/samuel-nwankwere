import { site } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon,WhatsAppIcon } from './Icons.jsx'
import '../styles/Contact.css'

// The three contact options. `external` links open in a new tab.
const contactLinks = [
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <MailIcon />,
    external: false,
  },
  {
    label: 'WhatsApp',
    value: site.whatsappDisplay,
    href: site.whatsapp,
    icon: <WhatsAppIcon />,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'Nwankwere Samuel',
    href: site.linkedin,
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    label: 'GitHub',
    value: 'Samuel-Nwankwere',
    href: site.github,
    icon: <GitHubIcon />,
    external: true,
  },
]

export default function Contact() {
  const ref = useReveal()

  return (
    <section className="section contact" id="contact">
      <div ref={ref} className="container reveal">
        <div className="contact__panel">
          <div className="contact__intro">
            <p className="eyebrow">Contact</p>
            <h2 className="contact__title">Let's build something together.</h2>
            <p className="section-subtitle">
              Have a project, a role or an idea you'd like to talk about? Send me a message. I'm
              always happy to connect.
            </p>
            <a href={`mailto:${site.email}`} className="btn btn-primary contact__button">
              Send me an email
            </a>
          </div>

          <ul className="contact__links">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="contact-link"
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                >
                  <span className="contact-link__icon">{link.icon}</span>
                  <span className="contact-link__text">
                    <span className="contact-link__label">{link.label}</span>
                    <span className="contact-link__value">{link.value}</span>
                  </span>
                  <span className="contact-link__arrow">
                    <ArrowUpRightIcon />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
