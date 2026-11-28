import { site } from '../data/site.js'
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from './Icons.jsx'
import '../styles/Hero.css'

// Who I build for (shown under the introduction)
const audiences = ['Individuals', 'Startups', 'Small businesses', 'Organisations']

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="eyebrow">Hello, I'm</p>

          <h1 className="hero__name">{site.name}</h1>

          <p className="hero__role">
            {site.title}
           
          </p>
           <span className="hero__role-detail">Websites · Web applications · WordPress</span>
          <p className="hero__intro">
            I help businesses and individuals turn ideas into functional digital experiences. From a
            business website to a custom web application, I focus on understanding the problem,
            choosing the right approach and building solutions that work.
          </p>

          <div className="hero__audience">
            <span className="hero__audience-label">I work with</span>
            <ul>
              {audiences.map((audience) => (
                <li key={audience}>{audience}</li>
              ))}
            </ul>
          </div>

          <div className="hero__actions">
            <a href="#contact" className="btn btn-primary">
              Start a project <ArrowRightIcon />
            </a>
            <a href="#projects" className="btn btn-secondary">
              View my work
            </a>
          </div>

          <div className="hero__social">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <GitHubIcon size={18} />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <LinkedInIcon size={18} />
            </a>
            {/* Only shows once you add your WhatsApp number in src/data/site.js */}
            {site.whatsapp && (
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon size={18} />
              </a>
            )}
            <span className="hero__social-line" aria-hidden="true" />
            <a href={`mailto:${site.email}`} className="hero__email">
              {site.email}
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__photo">
            {site.profileImage ? (
              <img src={site.profileImage} alt={`Portrait of ${site.name}`} width="440" height="540" />
            ) : (
              // Shown until a profile picture is added in src/data/site.js
              <span className="hero__photo-initials" aria-hidden="true">
                {site.initials}
              </span>
            )}
          </div>
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            Open to opportunities
          </div>
        </div>
      </div>
    </section>
  )
}
