import { projects, additionalProjects } from '../data/projects'

function Architecture({ stages }: { stages: string[] }) {
  return <figure className="case-architecture"><figcaption>Architecture overview</figcaption><ol>{stages.map(stage => <li key={stage}>{stage}</li>)}</ol></figure>
}

export default function ProjectShowcase() {
  return (
    <>
      {projects.map((project, index) => (
        <article className="case-project" key={project.name}>
          <div className={`case-overview ${index % 2 ? 'case-reversed' : ''}`}>
            <div className="case-copy">
              <p className="eyebrow">{project.number} / {project.category}</p>
              <h3>{project.name}</h3>
              <p className="case-description">{project.description}</p>
              <dl className="case-metrics">{project.metrics.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}</dl>
              <p className="technology">{project.technologies}</p>
              <div className="project-links"><a href={project.url}>Source code</a>{project.links.map(link => <a key={link.label} href={link.url}>{link.label}</a>)}</div>
            </div>
            <div className="case-visual">
              {project.images.length ? <figure><a href={project.images[0].src}><img src={project.images[0].src} alt={project.images[0].caption} loading="lazy" /></a><figcaption>{project.images[0].caption}</figcaption></figure> : <Architecture stages={project.architecture} />}
            </div>
          </div>
          <details className="case-study"><summary>Technical case study</summary><div className="case-details">
            <section><h4>Implementation</h4><ul>{project.implementation.map(item => <li key={item}>{item}</li>)}</ul></section>
            <section><h4>Results and findings</h4><p>{project.findings}</p><h4>Scope and limitations</h4><p>{project.limitations}</p></section>
            {project.images.length > 0 && <Architecture stages={project.architecture} />}
            {project.images.slice(1).map(image => <figure key={image.src}><a href={image.src}><img src={image.src} alt={image.caption} loading="lazy" /></a><figcaption>{image.caption}</figcaption></figure>)}
          </div></details>
        </article>
      ))}
      <div className="additional-work">
        <p className="eyebrow">Project archive</p>
        <h3>Additional work</h3>

        {additionalProjects.map((project) => (
          <article className="archive-entry" key={project.name}>
            <div>
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <p className="technology">{project.technologies}</p>
            </div>

            <a href={project.url}>Source code</a>
          </article>
        ))}

        <a
          className="repository-link"
          href="https://github.com/1kab1?tab=repositories"
        >
          Browse all GitHub repositories
        </a>
      </div>
    </>
  )
}
