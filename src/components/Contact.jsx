import { site } from '../data/site.js'
import useReveal from '../hooks/useReveal.js'
import ContactForm from './ContactForm.jsx'
import { ArrowUpRightIcon, GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon } from './Icons.jsx'
import '../styles/Contact.css'

// Direct contact options. WhatsApp only appears once you add your
// number in src/data/site.js. `external` links open in a new tab.
const contactLinks = [
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: <MailIcon />,
    external: false,
  },
  site.whatsapp && {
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
].filter(Boolean) // removes WhatsApp if it isn't set

export default function Contact() {
  const ref = useReveal()

  return (
    <section className="section contact" id="contact">
      <div ref={ref} className="container reveal">
        <div className="contact__panel">
          <div className="contact__intro">
            <p className="eyebrow">Start a project</p>
            <h2 className="contact__title">Have a project in mind? Let's talk.</h2>
            <p className="contact__text">
              Whether you have a clear project brief or just an idea you're exploring, I'd love to
              hear about it. Tell me a little about what you need, and let's see how we can bring it
              to life.
            </p>
          </div>

          <div className="contact__form">
            <ContactForm />
          </div>

          <div className="contact__direct">
            <p className="contact__direct-label">Prefer to reach out directly?</p>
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
      </div>
    </section>
  )
}
