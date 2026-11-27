import { useState } from 'react'
import { projects, projectTypes } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import '../styles/Projects.css'

// Filter buttons: "All" plus one button per project type.
const filters = [
  { value: 'all', label: 'All' },
  { value: 'professional', label: projectTypes.professional },
  { value: 'personal', label: projectTypes.personal },
  { value: 'concept', label: 'Concept Projects' },
]

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all')

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.type === activeFilter)

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Projects I've worked on</h2>
            <p className="section-subtitle">
              Professional contributions to live platforms, a personal product and self-initiated
              website templates.
            </p>
          </div>

          <div className="projects__filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter.value}
                type="button"
                className={`projects__filter ${activeFilter === filter.value ? 'is-active' : ''}`}
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              // Keep the original number (01–06) even when filtered
              index={projects.indexOf(project)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
