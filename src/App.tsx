import ScrollProgress from './components/ScrollProgress'
import useScrollReveal from './hooks/useScrollReveal'
import './App.css'
import ProjectShowcase from './components/ProjectShowcase'
import { profile, expertise } from './data/profile'
import ProfessionalBackground from './components/ProfessionalBackground'

function App() {
  useScrollReveal()

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <ScrollProgress />
      <header id="top" className="site-header">
        <a className="wordmark" href="#top" aria-label="Kabeer. Portfolio home">Kabeer<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">Expertise</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero">
<div className="hero-portrait">
  <div className="portrait-orbit orbit-one" aria-hidden="true" />
  <div className="portrait-orbit orbit-two" aria-hidden="true" />
  <img
    src="/images/portrait.webp"
    alt="Portrait of Kabeer Altamash Mahboob"
    width={720}
    height={720}
    fetchPriority="high"
  />
</div>
          <p className="eyebrow">
            Cloud / Machine Learning / Software Engineering
          </p>

          <h1>Kabeer Altamash<br />Mahboob</h1>

          <p className="hero-specialization">
            Cloud engineering, machine learning and data analytics.
          </p>

          <div className="hero-bottom">
            <p className="intro">{profile.introduction}</p>

            <div className="hero-links">
              <a href="#work">Explore selected work</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="section-heading">
            <span className="eyebrow">01 / Portfolio</span>
            <h2>Selected work</h2>
            <p>Engineering projects, implementation and results.</p>
          </div>



          <ProjectShowcase />
        </section>

        <section id="about" className="about-section">
          <div>
            <p className="eyebrow">02 / Technical background</p>
            <h2>Technical expertise</h2>
          </div>

          <div>
            <p>
              My engineering interests combine cloud-native
              infrastructure, applied machine learning, business
              intelligence and software development. I focus on
              reproducible workflows, reliable implementations
              and clear technical documentation.
            </p>

            <div className="expertise">
              {expertise.map((item) => (
                <div key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.technologies}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ProfessionalBackground />

        <section id="contact" className="contact-section">
          <p className="eyebrow">07 / Contact</p>
          <h2>Let's connect.</h2>

          <p>
            Open to professional connections and opportunities
            in cloud engineering, machine learning, data analytics
            and software development.
          </p>

          <div className="contact-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>

          <p className="contact-location">{profile.location}</p>
        </section>
      </main>

      <footer>
        <span>2026 / {profile.name}</span>
        <a href="#top">Back to top</a>
      </footer>
    </>
  )
}

export default App
