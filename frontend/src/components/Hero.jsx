import React, { useEffect, useRef } from 'react'
import styles from './Hero.module.css'

const roles = ['Front-End Developer', 'React Specialist', 'UI Engineer', 'Web Designer']

export default function Hero() {
  const roleRef = useRef(null)
  const roleIndex = useRef(0)
  const charIndex = useRef(0)
  const isDeleting = useRef(false)

  useEffect(() => {
    let timeout
    const type = () => {
      const current = roles[roleIndex.current]
      const el = roleRef.current
      if (!el) return

      if (isDeleting.current) {
        el.textContent = current.substring(0, charIndex.current - 1)
        charIndex.current--
        if (charIndex.current === 0) {
          isDeleting.current = false
          roleIndex.current = (roleIndex.current + 1) % roles.length
          timeout = setTimeout(type, 400)
          return
        }
        timeout = setTimeout(type, 60)
      } else {
        el.textContent = current.substring(0, charIndex.current + 1)
        charIndex.current++
        if (charIndex.current === current.length) {
          isDeleting.current = true
          timeout = setTimeout(type, 2000)
          return
        }
        timeout = setTimeout(type, 90)
      }
    }
    timeout = setTimeout(type, 600)
    return () => clearTimeout(timeout)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.grid} />
      <div className={`${styles.inner} container`}>
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for work
        </div>

        <h1 className={styles.heading}>
          Hi, I'm <span className={styles.name}>Olawole<br />Temitope</span>
        </h1>

        <p className={styles.role}>
          <span ref={roleRef} className={styles.typed} />
          <span className={styles.cursor}>|</span>
        </p>

        <p className={styles.bio}>
          I craft performant, pixel-perfect web experiences with a strong eye for
          design and a passion for clean, maintainable code.
        </p>

        <div className={styles.actions}>
          <button className={styles.primaryBtn} onClick={() => scrollTo('#projects')}>
            View Projects
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M7 17L17 7M7 7h10v10" />
            </svg>
          </button>
          <button className={styles.secondaryBtn} onClick={() => scrollTo('#contact')}>
            Get In Touch
          </button>
        </div>

        <div className={styles.socials}>
          {[
            { label: 'GitHub', href: 'https://github.com/biggie1977', icon: 'GH' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/olawole-temitope-9a546636b/', icon: 'LI' },
            { label: 'WhatsApp', href: 'https://wa.me/2349058499472', icon: 'WA' },
          ].map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink} title={s.label}>
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className={styles.scrollHint} onClick={() => scrollTo('#about')}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
