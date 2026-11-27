import { services } from '../data/services.js'
import useReveal from '../hooks/useReveal.js'
import '../styles/Services.css'

export default function Services() {
  const ref = useReveal()

  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Services</p>
            <h2 className="section-title">How I can help</h2>
            <p className="section-subtitle">
              Practical web development work, focused on clean code and interfaces that work well on
              every screen.
            </p>
          </div>
        </div>

        <ol ref={ref} className="services__grid reveal">
          {services.map((service, index) => (
            <li key={service.title} className="service-card">
              <span className="service-card__number">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__text">{service.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
