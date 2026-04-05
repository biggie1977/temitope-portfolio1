import React from 'react'
import styles from './Skills.module.css'

const skillGroups = [
  {
    category: 'Frontend',
    skills: [
      { name: 'HTML5 / CSS3', level: 95 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'React.js', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'Bootstrap', level: 82 },
    ],
  },
  {
    category: 'Backend & Tools',
    skills: [
      { name: 'Node.js', level: 72 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'Adobe Illustrator', level: 78 },
      { name: 'Microsoft Office', level: 88 },
    ],
  },
]

const techBadges = [
  'HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript',
  'Node.js', 'Bootstrap', 'Git', 'GitHub', 'Adobe Illustrator',
  'Cloud Computing', 'Agile / Scrum', 'DevOps', 'REST APIs', 'Figma',
]

export default function Skills() {
  return (
    <section id="skills" className={`${styles.skills} section`}>
      <div className="container">
        <div className={styles.header}>
          <span className="section-label">Skills</span>
          <h2 className="section-title">
            Technologies I work with
          </h2>
        </div>

        <div className={styles.badges}>
          {techBadges.map(t => (
            <span key={t} className={styles.badge}>{t}</span>
          ))}
        </div>

        <div className={styles.groups}>
          {skillGroups.map(group => (
            <div key={group.category} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.category}</h3>
              <div className={styles.skillList}>
                {group.skills.map(skill => (
                  <div key={skill.name} className={styles.skill}>
                    <div className={styles.skillMeta}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel}>{skill.level}%</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{ '--fill': `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
