import { motion, useReducedMotion } from 'framer-motion'
import profileImg from '../../assets/images/profile.webp'
import { EMAIL, LINKEDIN } from '../../config/site'
import { EXPERIENCE, CAPABILITIES, TOOLS, EDUCATION, CERTS } from './about.content'

/** About: resume content laid out as labelled rows. */

function Row({ label, children, delay = 0 }) {
  const reduce = useReducedMotion()
  return (
    <motion.section
      className="about-row"
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      <h2 className="mono about-label">{label}</h2>
      <div className="about-content">{children}</div>
    </motion.section>
  )
}

export default function About() {
  return (
    <div className="about">
      <motion.h1
        className="about-title"
        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        Designer first,<br />engineer by training.
      </motion.h1>

      <Row label="Info">
        <div className="about-info">
          <div>
            <p className="about-lead">
              Hi, I’m Shanthram, a UX designer in Bengaluru with a software engineering background
              and 3+ years designing AI, fintech and healthcare apps.
            </p>
            <p className="about-p">
              I turn user research into tested prototypes and developer-ready specifications that
              shorten handoff and reduce rework, and I lean on design systems, WCAG 2.1 accessibility
              and usability-tested flows to help teams ship faster.
            </p>
          </div>
          <img src={profileImg} alt="Portrait of Shanthram Shetty" className="about-photo" width="1364" height="768" />
        </div>
      </Row>

      <Row label="Experience">
        <ol className="about-list">
          {EXPERIENCE.map(e => (
            <li key={e.when} className="about-exp">
              <span className="mono about-when">{e.when}</span>
              <div>
                <p className="about-strong">{e.role} <span>· {e.org}</span></p>
                <p className="about-p about-p-sm">{e.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Row>

      <Row label="Capabilities">
        <ul className="about-grid">
          {CAPABILITIES.map(c => <li key={c}>{c}</li>)}
        </ul>
      </Row>

      <Row label="Tools">
        <ul className="about-grid">
          {TOOLS.map(t => <li key={t}>{t}</li>)}
        </ul>
      </Row>

      <Row label="Education">
        <ul className="about-list">
          {EDUCATION.map(e => (
            <li key={e.title}>
              <p className="about-strong">{e.title}</p>
              <p className="about-p about-p-sm">{e.org}</p>
            </li>
          ))}
        </ul>
      </Row>

      <Row label="Certifications">
        <ul className="about-list about-list-tight">
          {CERTS.map(c => <li key={c} className="about-strong">{c}</li>)}
        </ul>
      </Row>

      <Row label="Let’s talk">
        <a className="about-link about-link-big" href={`mailto:${EMAIL}`}>{EMAIL} <span aria-hidden="true">↗</span></a>
      </Row>

      <Row label="Social">
        <a className="about-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      </Row>
    </div>
  )
}
