import './App.css'
import { profile, expertise } from './data/profile'
import ProfessionalBackground from './components/ProfessionalBackground'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#">Kabeer<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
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
              <a href={profile.github}>GitHub</a>
              <a href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>

        <section id="work" className="work-section">
          <div className="section-heading">
            <span className="eyebrow">01 / Portfolio</span>
            <h2>Selected work</h2>
            <p>Engineering projects, implementation and results.</p>
          </div>

          <article className="featured-project">
            <div className="project-content">
              <p className="eyebrow">01 / Cloud &amp; Machine Learning</p>

              <h3>CloudML Ops</h3>

              <p>
                An end-to-end MLOps platform for customer churn
                prediction, covering model training, experiment
                tracking, API serving, container orchestration
                and operational monitoring.
              </p>

              <dl className="project-metrics">
                <div>
                  <dt>Automated tests</dt>
                  <dd>58</dd>
                </div>
                <div>
                  <dt>Code coverage</dt>
                  <dd>70.02%</dd>
                </div>
                <div>
                  <dt>ROC-AUC</dt>
                  <dd>0.8434</dd>
                </div>
              </dl>

              <p className="technology">
                Python / MLflow / FastAPI / Kubernetes /
                Terraform / Prometheus / Grafana
              </p>

              <div className="project-links">
                <a href="https://github.com/1kab1/cloudml-ops">
                  Source code
                </a>
                <a href="https://github.com/1kab1/cloudml-ops/releases/tag/v1.0.0">
                  Release v1.0.0
                </a>
              </div>
            </div>

            <figure className="project-visual">
              <img
                src="/images/projects/grafana-dashboard.png"
                alt="CloudML Ops Grafana dashboard displaying live Kubernetes API metrics"
                loading="lazy"
              />
              <figcaption>
                Fig. 01. Operational monitoring from the local
                Kubernetes deployment.
              </figcaption>
            </figure>
          </article>

          <article className="secondary-project">
            <p className="eyebrow">02 / Software Engineering</p>
            <div>
              <h3>MiniLang</h3>
              <p>
                A custom programming language interpreter built
                with C++17, supported by 16 automated tests and
                multi-platform continuous integration.
              </p>
              <p className="technology">
                C++17 / Language Design / Automated Testing
              </p>
            </div>
            <a href="https://github.com/1kab1?tab=repositories">
              Explore repositories
            </a>
          </article>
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
            <a href={profile.linkedin}>LinkedIn</a>
            <a href={profile.github}>GitHub</a>
          </div>

          <p className="contact-location">{profile.location}</p>
        </section>
      </main>

      <footer>
        <span>2026 / {profile.name}</span>
        <a href="#">Back to top</a>
      </footer>
    </>
  )
}

export default App
