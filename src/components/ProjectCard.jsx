import { projectTypes } from '../data/projects.js'
import useReveal from '../hooks/useReveal.js'
import { ArrowUpRightIcon, CheckIcon } from './Icons.jsx'

// One project card. Receives a single project object from src/data/projects.js
export default function ProjectCard({ project, index }) {
  const ref = useReveal()
  const { title, type, category, description, highlights, tags, image, liveUrl } = project

  // Shows "01", "02", ... above each title
  const number = String(index + 1).padStart(2, '0')

  return (
    <article ref={ref} className="project-card reveal">
      <div className="project-card__media">
        {image ? (
          <img
            src={image}
            alt={`Screenshot of the ${title} website`}
            width="1280"
            height="800"
            loading="lazy"
            decoding="async"
          />
        ) : (
          // Used when a project has no screenshot yet (e.g. GoalPro)
          <div className="project-card__preview" aria-hidden="true">
            <span className="project-card__preview-title">{title}</span>
            <ul className="project-card__preview-list">
              {project.previewItems?.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card__media-link"
            tabIndex={-1}
            aria-hidden="true"
          />
        )}
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className={`project-card__label project-card__label--${type}`}>
            {projectTypes[type]}
          </span>
          <span className="project-card__category">{category}</span>
        </div>

        <h3 className="project-card__title">
          <span className="project-card__number">{number}</span>
          {title}
        </h3>

        <p className="project-card__description">{description}</p>

        {highlights && highlights.length > 0 && (
          <ul className="project-card__highlights">
            {highlights.map((item) => (
              <li key={item}>
                <CheckIcon size={14} />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="project-card__footer">
          {tags.length > 0 && (
            <ul className="project-card__tags" aria-label="Technologies used">
              {tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-card__link"
            >
              Visit live site <ArrowUpRightIcon size={15} />
              <span className="visually-hidden"> for {title} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
