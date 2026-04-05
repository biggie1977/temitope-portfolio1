import React, { useState } from 'react'
import styles from './Projects.module.css'

const projects = [
  {
    id: 1,
    title: 'Crypto Tracker',
    description: 'A real-time cryptocurrency tracker with live market data from the CoinGecko API. Features interactive 7-day price charts, detailed coin pages with market cap & volume, and dynamic routing for individual coins.',
    tags: ['React', 'JavaScript', 'CoinGecko API', 'Recharts', 'CSS', 'Vite'],
    github: 'https://github.com/biggie1977/crypto-project',
    demo: 'https://crypto-project-rho-ten.vercel.app/',
    color: '#f7931a',
    icon: '🪙',
  },
  {
    id: 2,
    title: 'MovieTee',
    description: 'A movie discovery app built with React and Vite. Browse movies, view details, and explore popular titles with a clean, responsive UI powered by a movie database API.',
    tags: ['React', 'JavaScript', 'CSS', 'Vite', 'Movie API'],
    github: 'https://github.com/biggie1977/MovieTee',
    demo: 'https://biggie1977.github.io/MovieTee/',
    color: '#e50914',
    icon: '🎬',
  },
  {
    id: 3,
    title: 'Modern UX/UI Website',
    description: 'A sleek, modern landing page built with React and Vite showcasing advanced UI/UX design principles — smooth animations, responsive layouts, and polished visual components.',
    tags: ['React', 'JavaScript', 'CSS', 'Vite'],
    github: 'https://github.com/biggie1977/modern-ux-ui-website',
    demo: 'https://modern-ux-ui-website-seven.vercel.app/',
    color: '#6c63ff',
    icon: '✨',
  },
  {
    id: 4,
    title: '0T Food Delivery',
    description: 'A food delivery landing page built with HTML, CSS, and JavaScript. Features a full menu showcase, testimonials, and a clean multi-section layout with responsive design.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/biggie1977/0T-Food',
    demo: 'https://tems-food.vercel.app/',
    color: '#ff6b35',
    icon: '🍔',
  },
  {
    id: 5,
    title: 'BMI Calculator',
    description: 'A Body Mass Index calculator built with Next.js and TypeScript. Enter your height and weight to instantly calculate your BMI and get a health category result with a clean UI using Tailwind CSS.',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/biggie1977/Bmi-cal',
    demo: null,
    color: '#00b894',
    icon: '⚖️',
  },
  {
    id: 6,
    title: 'Game Drive',
    description: 'A browser-based driving game built with vanilla JavaScript. Navigate through obstacles and test your reflexes in this fun, interactive game deployed on Vercel.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/biggie1977/Game-Drive',
    demo: 'https://game-drive-kappa.vercel.app/',
    color: '#fdcb6e',
    icon: '🚗',
  },
]

export default function Projects() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="projects" className={`${styles.projects} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Projects</span>
          <h2 className="section-title">Things I've built</h2>
          <p className={styles.subtitle}>
            A selection of real projects from my GitHub — each one live and linked.
          </p>
        </div>

        <div className={styles.grid}>
          {projects.map(project => (
            <div
              key={project.id}
              className={`${styles.card} ${hovered === project.id ? styles.cardHovered : ''}`}
              onMouseEnter={() => setHovered(project.id)}
              onMouseLeave={() => setHovered(null)}
              style={{ '--accent-color': project.color }}
            >
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>{project.icon}</span>
                <div className={styles.cardLinks}>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} title="View Code">
                    <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                  </a>
                  {project.demo && (
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.iconBtn} title="Live Preview">
                      <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDesc}>{project.description}</p>

              <div className={styles.cardTags}>
                {project.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>

              {project.demo && (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className={styles.previewBtn}>
                  Live Preview
                  <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M7 17L17 7M7 7h10v10"/>
                  </svg>
                </a>
              )}
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <a href="https://github.com/biggie1977" target="_blank" rel="noopener noreferrer" className={styles.allProjectsBtn}>
            View All Projects on GitHub
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
