import { site } from "../data/site.js";
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, WhatsAppIcon } from "./Icons.jsx";
import "../styles/Hero.css";

const roles = ["Frontend Developer", "Web Developer", "WordPress Developer"];

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="eyebrow">Hello, I'm</p>

          <h1 className="hero__name">{site.name}</h1>

          <ul className="hero__roles" aria-label="Professional title">
            {roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <p className="hero__intro">
            I build modern, responsive and user-focused websites and interfaces
            with React, JavaScript and WordPress, from first idea to live
            deployment.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              View my projects <ArrowRightIcon />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact me
            </a>
          </div>

          <div className="hero__social">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={18} />
            </a>
            <span className="hero__social-line" aria-hidden="true" />
            <a href={`mailto:${site.email}`} className="hero__email">
              {site.email}
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__photo">
            {site.profileImage ? (
              <img
                src={site.profileImage}
                alt={`Portrait of ${site.name}`}
                width="440"
                height="540"
              />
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
  );
}
