import { skillGroups, workflow } from '../data/skills.js'
import useReveal from '../hooks/useReveal.js'
import {
  BranchIcon,
  CloudUploadIcon,
  CodeIcon,
  LayersIcon,
  LayoutIcon,
  SparkleIcon,
} from './Icons.jsx'
import '../styles/Skills.css'

// Icon shown next to each category title (matched by title in src/data/skills.js)
const groupIcons = {
  Languages: CodeIcon,
  'Frameworks & Libraries': LayersIcon,
  'Version Control': BranchIcon,
  'Deployment & Hosting': CloudUploadIcon,
  CMS: LayoutIcon,
  'AI Tools & Workflows': SparkleIcon,
}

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
              The languages, frameworks and platforms I use to build, manage and ship websites, plus
              the AI tools that support my workflow.
            </p>
          </div>
        </div>

        <div ref={groupsRef} className="skills__groups reveal">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.title]
            return (
              <div key={group.title} className="skill-group">
                <div className="skill-group__header">
                  {Icon && (
                    <span className="skill-group__icon">
                      <Icon />
                    </span>
                  )}
                  <div>
                    <h3 className="skill-group__title">{group.title}</h3>
                    <p className="skill-group__note">{group.note}</p>
                  </div>
                </div>
                <ul className="skill-group__list">
                  {group.items.map((item) => (
                    <li key={item} className="tag">
                      {item}
                    </li>
                  ))}
                </ul>
                {group.description && (
                  <p className="skill-group__description">{group.description}</p>
                )}
              </div>
            )
          })}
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
