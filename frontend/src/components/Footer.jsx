import React from 'react'
import styles from './Footer.module.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.logo}>
          <span className={styles.logoMark}>OT</span>
          <span>Olawole Temitope</span>
        </div>
        <p className={styles.copy}>
          © {year} Olawole Temitope. Built with React & ❤️
        </p>
        <div className={styles.links}>
          <a href="https://github.com/biggie1977" target="_blank" rel="noopener noreferrer" className={styles.link}>GitHub</a>
          <a href="https://linkedin.com/in/olawole-temitope-9a546636b/" target="_blank" rel="noopener noreferrer" className={styles.link}>LinkedIn</a>
          <a href="mailto:olawoletemitope93@gmail.com" className={styles.link}>Email</a>
        </div>
      </div>
    </footer>
  )
}
