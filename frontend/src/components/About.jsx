import React from 'react'
import styles from './About.module.css'

const stats = [
  { value: '1+', label: 'Years Experience' },
  { value: '3+', label: 'Certifications' },
  { value: '2', label: 'Roles Held' },
  { value: '100%', label: 'Commitment' },
]

const experience = [
  {
    role: 'Junior Web Developer',
    company: 'Tech Studio Academy',
    period: 'November 2025 – Present',
    points: [
      'Contributed to development and maintenance of responsive website designs.',
      'Led design of the company website, resulting in a 10% increase in online sales.',
      'Reduced system downtime by 20% through troubleshooting and resolving software issues.',
      'Co-created an automated reporting system saving the team ~15 hours/week.',
    ],
  },
  {
    role: 'Graphic Designer (Internship)',
    company: 'Mworld Focal Ventures',
    period: 'May 2024 – August 2025',
    points: [
      'Collaborated with clients to tailor design projects to specific needs.',
      'Used Adobe Illustrator to create illustrations, posters, and logos.',
      'Produced marketing materials — flyers, brochures, and brand identities.',
      'Applied color theory principles to deliver visually effective designs.',
    ],
  },
]

export default function About() {
  return (
    <section id="about" className={`${styles.about} section`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageBg}>
              <div className={styles.imageFrame}>
                <img src="/profile.jpg" alt="Olawole Temitope" className={styles.profilePhoto} />
                <div className={styles.imageAccent} />
              </div>
              <div className={styles.floatingTag}>
                <svg width="18" height="18" fill="none" stroke="var(--accent)" strokeWidth="2" viewBox="0 0 24 24">
                  <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
                </svg>
                React Developer
              </div>
            </div>
          </div>

          <div className={styles.contentCol}>
            <span className="section-label">About Me</span>
            <h2 className="section-title">
              Building the web,<br /><span className={styles.accent}>one component</span> at a time
            </h2>
            <p className={styles.bio}>
              I'm Olawole Temitope, a Front-End Developer based in Lagos, Nigeria, specialising in
              Software Engineering and Machine Learning. I'm passionate about applying programming
              skills to real-world problems and turning complex challenges into clean, elegant user experiences.
            </p>
            <p className={styles.bio}>
              Currently a Junior Web Developer at Tech Studio Academy, I've contributed to responsive
              web design, company-wide systems, and automation tools. I hold certifications in Cloud
              Computing, Agile Development, and DevOps from Coursera/Credly.
            </p>

            <div className={styles.expList}>
              {experience.map(job => (
                <div key={job.role} className={styles.expItem}>
                  <div className={styles.expHeader}>
                    <div>
                      <span className={styles.expRole}>{job.role}</span>
                      <span className={styles.expCompany}> · {job.company}</span>
                    </div>
                    <span className={styles.expPeriod}>{job.period}</span>
                  </div>
                  <ul className={styles.expPoints}>
                    {job.points.map((p, i) => <li key={i}>{p}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <a href="/resume.pdf" download="Olawole_Temitope_CV.pdf" className={styles.resumeBtn}>
              Download CV
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.stats}>
          {stats.map(s => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
