import {
  experience,
  education,
  certifications,
  community,
  languages,
} from '../data/profile'

export default function ProfessionalBackground() {
  return (
    <>
      <section id="experience" className="editorial-section">
        <div className="editorial-heading">
          <p className="eyebrow">03 / Career</p>
          <h2>Experience</h2>
          <p>Professional work in analytics, technology and operations.</p>
        </div>

        <div className="editorial-content">
          {experience.map((job) => (
            <article className="experience-entry" key={job.company}>
              <p className="entry-date">{job.period}</p>
              <h3>{job.role}</h3>
              <div className="organization-brand">
  {job.company.includes('RD Hotels') && (
    <img
      className="organization-logo"
      src="/images/logos/rd-hotels.png"
      alt=""
      loading="lazy"
    />
  )}
  <p className="entry-organization">{job.company}</p>
</div>
              <p className="entry-location">{job.location}</p>
              <p className="entry-description">{job.description}</p>

              <ul className="responsibilities">
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="editorial-section">
        <div className="editorial-heading">
          <p className="eyebrow">04 / Academic background</p>
          <h2>Education</h2>
        </div>

        <div className="editorial-content">
          <article className="experience-entry">
            <p className="entry-date">{education.period}</p>
            <h3>{education.degree}</h3>
            <div className="organization-brand">
  <img
    className="organization-logo"
    src="/images/logos/bme_logo.png"
    alt=""
    loading="lazy"
  />
  <p className="entry-organization">{education.institution}</p>
</div>
            <p className="entry-location">{education.location}</p>

            <h4>Selected coursework</h4>

            <ul className="coursework">
              {education.coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-heading">
          <p className="eyebrow">05 / Credentials</p>
          <h2>Certifications</h2>
        </div>

        <div className="editorial-content">
          {certifications.map((certificate) => (
            <article className="credential" key={certificate.name}>
              <div>
                <h3>{certificate.name}</h3>
                <div className="organization-brand">
  <img
    className="organization-logo"
    src="/images/logos/aws-logo.png"
    alt=""
    loading="lazy"
  />
  <p>{certificate.issuer}</p>
</div>
              </div>
              <span className="entry-date">{certificate.year}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-section">
        <div className="editorial-heading">
          <p className="eyebrow">06 / Beyond engineering</p>
          <h2>Community</h2>
        </div>

        <div className="editorial-content">
          {community.map((item) => (
            <article className="experience-entry" key={item.organization}>
              <p className="entry-date">{item.period}</p>
              <h3>{item.role}</h3>
              <div className="organization-brand">
  {item.organization.includes('Google') && (
    <img
      className="organization-logo"
      src="/images/logos/gdsc-logo.png"
      alt=""
      loading="lazy"
    />
  )}
  {item.organization.includes('Mathematics') && (
    <img
      className="organization-logo"
      src="/images/logos/bme_logo.png"
      alt=""
      loading="lazy"
    />
  )}
  <p className="entry-organization">{item.organization}</p>
</div>
              <p className="entry-description">{item.description}</p>
            </article>
          ))}

          <div className="language-section">
            <h3>Languages</h3>

            {languages.map((language) => (
              <div className="language-row" key={language.name}>
                <span>{language.name}</span>
                <span>{language.level}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
