import useReveal from '../hooks/useReveal.js'
import '../styles/About.css'

export default function About() {
  const ref = useReveal()

  return (
    <section className="section about" id="about">
      <div ref={ref} className="about__inner container reveal">
        <div className="about__intro">
          <p className="eyebrow">About me</p>
          <h2 className="section-title">
            Turning ideas into functional, user-focused products.
          </h2>
        </div>

        <div className="about__text">
          <p className="about__lead">
            I'm Nwankwere Samuel, a frontend engineer and web developer passionate about building modern,
            responsive and user-focused digital experiences. I've gained practical experience
            contributing to real-world platforms, developing web interfaces, building dashboards and
            creating independent projects.
          </p>
          <p>
            My work spans React, JavaScript, WordPress and modern web technologies, with experience
            using Git, GitHub and deployment platforms to take projects from development to
            production.
          </p>
          <p>
            I'm constantly learning, refining my skills and exploring better ways to solve problems
            through technology. I enjoy turning ideas into functional products and I'm always looking
            for opportunities to grow, collaborate and build meaningful digital experiences.
          </p>
        </div>
      </div>
    </section>
  )
}
