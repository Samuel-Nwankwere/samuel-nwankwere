import { skillGroups, workflow } from '../data/skills.js'
import useReveal from '../hooks/useReveal.js'
import '../styles/Skills.css'

export default function Skills() {
  const groupsRef = useReveal()
  const workflowRef = useReveal()

  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Technologies &amp; tools</p>
            <h2 className="section-title">What I work with</h2>
            <p className="section-subtitle">
              The languages, frameworks and platforms I use to build, manage and ship websites.
            </p>
          </div>
        </div>

        <div ref={groupsRef} className="skills__groups reveal">
          {skillGroups.map((group) => (
            <div key={group.title} className="skill-group">
              <h3 className="skill-group__title">{group.title}</h3>
              <p className="skill-group__note">{group.note}</p>
              <ul className="skill-group__list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div ref={workflowRef} className="workflow reveal">
          <h3 className="workflow__heading">From code to production</h3>
          <ol className="workflow__steps">
            {workflow.map((step, index) => (
              <li key={step.title} className="workflow__step">
                <span className="workflow__index">{index + 1}</span>
                <div>
                  <h4 className="workflow__title">{step.title}</h4>
                  <p className="workflow__text">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
