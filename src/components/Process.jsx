import { processSteps } from '../data/process.js'
import useReveal from '../hooks/useReveal.js'
import { ArrowRightIcon } from './Icons.jsx'
import '../styles/Process.css'

// "How I work" section: four connected steps.
// Desktop: a horizontal line joins the step numbers.
// Mobile: it becomes a vertical timeline (see Process.css).
export default function Process() {
  const ref = useReveal()

  return (
    <section className="section process" id="process">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">How I work</p>
            <h2 className="section-title">From an idea to a working digital solution.</h2>
            <p className="section-subtitle">
              Every successful digital product starts with understanding the problem. I take a
              thoughtful approach to turning business needs and ideas into practical digital
              solutions.
            </p>
          </div>
        </div>

        {/* The "reveal" class makes the line draw in and the cards appear one by one */}
        <ol ref={ref} className="process__steps reveal">
          {processSteps.map((step, index) => (
            <li
              key={step.title}
              className="process-step"
              // Used in CSS to stagger the animation of each card
              style={{ '--step': index }}
            >
              <div className="process-step__marker">
                <span className="process-step__number">{String(index + 1).padStart(2, '0')}</span>
              </div>

              <div className="process-step__card">
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
                <p className="process-step__outcome">
                  <span className="process-step__outcome-dot" aria-hidden="true" />
                  {step.outcome}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="process__cta">
          <p>Ready to start with step one?</p>
          <a href="#contact" className="btn btn-secondary">
            Tell me about your project <ArrowRightIcon />
          </a>
        </div>
      </div>
    </section>
  )
}
