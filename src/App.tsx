import './App.css'

function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="site-header">
        <a className="wordmark" href="#">1kab1<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <p className="eyebrow">
            Cloud / Machine Learning / Software Engineering
          </p>

          <h1>
            From infrastructure<br />
            to intelligence.
          </h1>

          <div className="hero-bottom">
            <p className="intro">
              Exploring the intersection of cloud infrastructure,
              machine learning and software engineering through
              practical, tested and documented systems.
            </p>

            <div className="hero-links">
              <a href="#work">Explore selected work</a>
              <a href="https://github.com/1kab1">GitHub profile</a>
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
                with C++17, supported by automated tests and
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
            <p className="eyebrow">02 / Background</p>
            <h2>Engineering interests.</h2>
          </div>

          <div>
            <p>
              My interests span cloud-native infrastructure,
              applied machine learning and software development.
              I focus on building systems with reproducible
              workflows, reliable implementations and clear
              technical documentation.
            </p>

            <div className="expertise">
              <div>
                <h3>Cloud &amp; Infrastructure</h3>
                <p>Docker, Kubernetes, Terraform, CI/CD</p>
              </div>
              <div>
                <h3>Machine Learning</h3>
                <p>Python, Scikit-learn, MLflow, MLOps</p>
              </div>
              <div>
                <h3>Software Engineering</h3>
                <p>C++, Python, FastAPI, Git, automated testing</p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <p className="eyebrow">03 / Contact</p>
          <h2>Let's connect.</h2>
          <p>
            Explore my engineering work and connect through GitHub.
          </p>
          <a href="https://github.com/1kab1">github.com/1kab1</a>
        </section>
      </main>

      <footer>
        <span>2026 / Personal engineering portfolio</span>
        <a href="#">Back to top</a>
      </footer>
    </>
  )
}

export default App
