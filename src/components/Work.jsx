import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import eventuroxDemo from '../assets/videos/eventurox-demo.mp4'
import { useTheme } from '../useTheme.js'
import { readableAccent } from '../utils/color.js'

/* ─── SVG Mockup Previews ───────────────────────────────────────── */

/* ─── Mockup Previews (shown in the cursor-following hover card) ── */

function MockupOTO() {
  return (
    <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <rect width="360" height="200" fill="#ecfdf5"/>
      {/* Phone 1 — pickup on a simple map */}
      <rect x="44" y="8" width="104" height="184" rx="18" fill="#064e3b"/>
      <rect x="50" y="20" width="92" height="160" rx="12" fill="#f0fdf4"/>
      <path d="M50 70 C 80 60, 100 92, 142 80" fill="none" stroke="#bbf7d0" strokeWidth="9"/>
      <path d="M86 20 L 96 180" fill="none" stroke="#d1fae5" strokeWidth="7"/>
      <circle cx="94" cy="78" r="13" fill="#10b981" opacity="0.18"/>
      <circle cx="94" cy="78" r="6" fill="#10b981"/>
      <rect x="56" y="116" width="80" height="58" rx="9" fill="white" stroke="#d1fae5" strokeWidth="1"/>
      <rect x="64" y="125" width="40" height="5" rx="2" fill="#064e3b" opacity="0.55"/>
      <rect x="64" y="153" width="64" height="15" rx="7.5" fill="#10b981"/>
      <rect x="80" y="158" width="32" height="5" rx="2" fill="white" opacity="0.9"/>
      {/* Phone 2 — few-tap confirmation with large targets */}
      <rect x="212" y="8" width="104" height="184" rx="18" fill="#064e3b"/>
      <rect x="218" y="20" width="92" height="160" rx="12" fill="#f0fdf4"/>
      {/* Autorickshaw glyph */}
      <rect x="244" y="38" width="40" height="24" rx="8" fill="#facc15"/>
      <rect x="250" y="43" width="14" height="10" rx="2" fill="#064e3b" opacity="0.7"/>
      <circle cx="252" cy="64" r="5" fill="#064e3b"/>
      <circle cx="278" cy="64" r="5" fill="#064e3b"/>
      <rect x="234" y="82" width="60" height="6" rx="3" fill="#064e3b" opacity="0.55"/>
      <rect x="244" y="94" width="40" height="5" rx="2" fill="#10b981" opacity="0.55"/>
      {[0,1].map(i => (
        <rect key={i} x="228" y={110+i*26} width="72" height="20" rx="10" fill={i===0?'#10b981':'white'} stroke="#10b981" strokeWidth="1"/>
      ))}
      <rect x="248" y="117" width="32" height="6" rx="3" fill="white" opacity="0.9"/>
      <rect x="248" y="143" width="32" height="6" rx="3" fill="#10b981" opacity="0.7"/>
    </svg>
  )
}

function MockupCamAI() {
  return (
    <svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', display: 'block' }}>
      <rect width="360" height="200" fill="#0f0a1f"/>
      {/* Viewfinder */}
      <rect x="20" y="14" width="220" height="172" rx="14" fill="#1e1538"/>
      <path d="M20 150 L 80 104 L 120 130 L 170 88 L 240 140 L 240 172 Q 240 186 226 186 L 34 186 Q 20 186 20 172 Z" fill="#2e1f57"/>
      {/* Framing corners */}
      {[[34,28,1,1],[226,28,-1,1],[34,172,1,-1],[226,172,-1,-1]].map(([x,y,dx,dy],i) => (
        <path key={i} d={`M${x} ${y+dy*14} L${x} ${y} L${x+dx*14} ${y}`} fill="none" stroke="white" strokeWidth="1.5" opacity="0.55"/>
      ))}
      {/* Pose guide silhouette */}
      <g fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="4 3" strokeLinecap="round">
        <circle cx="130" cy="66" r="12"/>
        <path d="M130 78 L130 124 M130 92 L110 108 M130 92 L152 80 M130 124 L116 156 M130 124 L144 156"/>
      </g>
      {/* In-camera suggestion chip */}
      <rect x="34" y="34" width="86" height="18" rx="9" fill="#8b5cf6" opacity="0.9"/>
      <circle cx="45" cy="43" r="3.5" fill="white"/>
      <rect x="53" y="40" width="56" height="6" rx="3" fill="white" opacity="0.85"/>
      {/* Preset strip */}
      <rect x="256" y="14" width="88" height="172" rx="14" fill="#17102c"/>
      <rect x="268" y="26" width="44" height="5" rx="2" fill="white" opacity="0.45"/>
      {['#8b5cf6','#f59e0b','#06b6d4','#ec4899'].map((c,i) => (
        <g key={i}>
          <rect x="268" y={40+i*34} width="64" height="26" rx="7" fill={c} opacity={i===0?0.9:0.28}
            stroke={i===0?'white':'none'} strokeWidth="1.2"/>
          <rect x="274" y={50+i*34} width="28" height="5" rx="2" fill="white" opacity={i===0?0.9:0.5}/>
        </g>
      ))}
    </svg>
  )
}

function MockupEventurox() {
  return (
    <video
      src={eventuroxDemo}
      autoPlay muted loop playsInline
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }}
    />
  )
}


/* ─── Project Data ──────────────────────────────────────────────── */

const PROJECTS = [
  {
    id: 6, number: '01',
    title: 'Eventurox',
    category: 'Agency Website · Live',
    client: 'Event U Rox',
    year: '2024',
    role: 'Product Designer',
    tools: 'Figma',
    duration: 'Live',
    url: 'https://www.eventurox.in/',
    video: eventuroxDemo,
    mockup: MockupEventurox,
    tagline: 'The digital home for an experiential events agency — designed to show, not just tell, what 15 years of concerts and corporate events looks like.',
    overview: 'Event U Rox is an experiential events agency that plans and runs large-scale corporate events, conferences, trade shows, brand activations, and concerts for enterprise clients like TCS, Oracle, Amazon, Airbus, and Bosch — but their old website didn\'t reflect any of that. I designed a new site that leads with visual proof over claims: a bold, editorial "Featured" section puts real event photography front and center, backed by a scrollable showcase of past work, with services organised into clear categories (MICE, exhibitions, brand activations, artist management) so enterprise buyers can quickly find what\'s relevant to them.',
    outcome: 'Eventurox.in is live and now serves as the agency\'s primary digital presence, representing 15 years in the industry, 75+ brands served, and 3,500+ experiences delivered.',
    metrics: [
      { value: '15 yrs', label: 'Agency track record showcased' },
      { value: '75+', label: 'Brand clients featured' },
      { value: '3,500+', label: 'Past experiences represented' },
    ],
    accent: '#f59e0b',
  },
  {
    id: 7, number: '02',
    title: 'OTO',
    category: 'Mobile App · Mobility',
    client: 'Personal Project',
    year: 'Concept',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    hideFields: ['Duration'],
    mockup: MockupOTO,
    tagline: 'An autorickshaw booking app for villages, designed so that someone using a smartphone for the first time can book a ride in a few taps.',
    problem: 'In villages, autorickshaws are the everyday way to get around, yet booking one is still largely informal. Mainstream ride-hailing apps aren\'t built for these places: they assume city users who are comfortable with smartphones and long, text-heavy flows. Many of the people OTO is for are using a smartphone for the very first time.',
    approach: 'I started with people, not screens. I interviewed villagers and local autorickshaw drivers to understand how rides are booked today and where the current process lets each side down. Those conversations set the brief: a booking flow that takes only a few taps and asks nothing of first-time smartphone users that they can\'t do with confidence. I kept the path short, the choices clear and the language familiar, so the app feels like the way people already get a ride rather than something new to learn.',
    outcome: 'OTO is a booking experience shaped by research with both riders and drivers. It shows my approach to designing for underserved users: understand the real-world habit first, then remove every step that stands between the user and the outcome they want.',
    metrics: [
      { value: '2', label: 'Sides of the ride researched: villagers & local drivers' },
      { value: 'Few-tap', label: 'Booking flow, from opening the app to a booked ride' },
      { value: 'First-time', label: 'Smartphone users as the design benchmark' },
    ],
    accent: '#10b981',
  },
  {
    id: 8, number: '03',
    title: 'CamAI',
    category: 'Mobile App · AI',
    client: 'Personal Project',
    year: 'Concept',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    hideFields: ['Duration'],
    mockup: MockupCamAI,
    tagline: 'An AI camera app that suggests poses and presets based on where you are, without ever leaving the camera.',
    problem: 'Getting a good photo often means leaving the camera: looking elsewhere for pose ideas, then switching to a separate editor to find a look that suits the scene. Each switch breaks the moment, and the guidance people need lives outside the place where the photo is actually taken.',
    approach: 'I designed a single capture-to-edit flow where suggestions come to the user. Pose and preset suggestions are based on the user\'s location and surroundings and appear directly in the camera, so the user never has to leave it to get help. In-camera suggestions can easily get in the way, so I tested prototypes with users to tune when suggestions appear and how they are presented.',
    outcome: 'CamAI puts context-aware AI inside the moment of capture. Prototype testing shaped the timing and presentation of suggestions, keeping the camera fast and uncluttered while still helping users get a better shot.',
    metrics: [
      { value: '0', label: 'App switches needed to get pose & preset ideas' },
      { value: '2', label: 'Context signals behind suggestions: location & surroundings' },
      { value: 'Tested', label: 'Suggestion timing tuned through user prototype testing' },
    ],
    accent: '#8b5cf6',
  },
]

/* ─── Floating Preview (cursor-following stacked cards) ─────────── */

function FloatingPreview({ hoveredProject }) {
  const cursorX = useMotionValue(-500)
  const cursorY = useMotionValue(-500)
  const springX = useSpring(cursorX, { stiffness: 160, damping: 24, mass: 0.6 })
  const springY = useSpring(cursorY, { stiffness: 160, damping: 24, mass: 0.6 })

  useEffect(() => {
    const onMove = (e) => {
      cursorX.set(e.clientX + 32)
      cursorY.set(e.clientY - 100)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [cursorX, cursorY])

  return (
    <motion.div
      className="floating-preview"
      style={{
        position: 'fixed',
        left: springX,
        top: springY,
        width: 300,
        height: 200,
        pointerEvents: 'none',
        zIndex: 200,
      }}
    >
      <AnimatePresence mode="wait">
        {hoveredProject && (() => {
          const Mockup = hoveredProject.mockup
          return (
            <motion.div
              key={hoveredProject.id}
              initial={{ opacity: 0, scale: 0.88, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%', height: '100%',
                borderRadius: '14px', overflow: 'hidden',
                border: `1px solid ${hoveredProject.accent}33`,
                boxShadow: '0 24px 64px rgba(0,0,0,0.85), 0 4px 16px rgba(0,0,0,0.5)',
                background: 'var(--color-bg)',
                position: 'relative',
              }}
            >
              <Mockup />
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '0.6rem 0.85rem',
                background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 100%)',
              }}>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.68rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)', letterSpacing: '0.01em' }}>
                  {hoveredProject.title}
                </p>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.58rem', color: hoveredProject.accent, letterSpacing: '0.06em', marginTop: '1px' }}>
                  {hoveredProject.category}
                </p>
              </div>
            </motion.div>
          )
        })()}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Work Listing ──────────────────────────────────────────────── */

function ProjectRow({ project, index, onClick, onHover }) {
  const [hovered, setHovered] = useState(false)

  const handleEnter = () => { setHovered(true); onHover(project) }
  const handleLeave = () => { setHovered(false); onHover(null) }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.06 + index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="project-row"
      style={{
        position: 'relative',
        padding: '2.25rem 0',
        cursor: 'pointer',
        borderBottom: '1px solid var(--color-border)',
        '--pr-accent': project.accent,
      }}
    >
      {/* Accent bar */}
      <motion.div
        animate={{ scaleY: hovered ? 1 : 0, opacity: hovered ? 1 : 0 }}
        initial={{ scaleY: 0, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute', left: 0, top: 0, bottom: 0,
          width: '2px', background: project.accent,
          transformOrigin: 'bottom', borderRadius: '0 2px 2px 0',
        }}
      />

      <div className="project-row-content" style={{ paddingLeft: '1.75rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div className="project-row-head" style={{ display: 'flex', alignItems: 'baseline', gap: '1.75rem', marginBottom: '0.55rem' }}>
            <span className="project-row-number" style={{
              fontSize: '0.6rem', letterSpacing: '0.12em',
              fontFamily: "'Inter', sans-serif", fontWeight: 500, flexShrink: 0,
              color: hovered ? project.accent : 'var(--color-text-tertiary)',
              transition: 'color 0.3s',
            }}>
              {project.number}
            </span>
            <motion.h2
              className="project-row-title"
              animate={{ x: hovered ? 8 : 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 'clamp(1.35rem, 5vw, 3rem)',
                fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1,
                color: hovered ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                transition: 'color 0.3s',
              }}
            >
              {project.title}
            </motion.h2>
          </div>
          <p className="project-row-meta" style={{
            marginLeft: 'calc(1.75rem + 2.25rem)',
            fontSize: '0.75rem', fontFamily: "'Inter', sans-serif", letterSpacing: '0.02em',
            color: hovered ? 'var(--color-text-secondary)' : 'var(--color-text-tertiary)',
            transition: 'color 0.3s',
          }}>
            {project.category} &nbsp;·&nbsp; {project.client} &nbsp;·&nbsp; {project.year}
          </p>
        </div>

        <motion.div
          className="project-row-arrow"
          animate={{ x: hovered ? 5 : 0, borderColor: hovered ? project.accent : 'var(--color-border)' }}
          transition={{ duration: 0.35 }}
          style={{
            flexShrink: 0, width: '42px', height: '42px',
            border: '1px solid var(--color-border)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
            stroke={hovered ? project.accent : 'var(--color-text-tertiary)'}
            strokeWidth="2" style={{ transition: 'stroke 0.3s' }}
          >
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </motion.div>
      </div>
    </motion.div>
  )
}

function WorkListing({ onSelect }) {
  const [hoveredProject, setHoveredProject] = useState(null)

  return (
    <>
      <FloatingPreview hoveredProject={hoveredProject} />

      <motion.div
        key="listing"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, y: -16, transition: { duration: 0.35 } }}
        style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 4rem) clamp(1rem, 4vw, 2.5rem) 7rem' }}
      >
        {/* Header */}
        <div className="work-header" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3.5rem' }}>
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: '0.62rem', letterSpacing: '0.16em', textTransform: 'uppercase',
                color: 'var(--color-text-tertiary)', fontFamily: "'Inter', sans-serif",
                fontWeight: 600, marginBottom: '0.75rem',
              }}
            >
              Selected Work
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{
                fontFamily: "'Caveat', cursive",
                fontSize: 'clamp(2.75rem, 6vw, 5rem)',
                color: 'var(--color-text-primary)', lineHeight: 0.95, margin: 0,
              }}
            >
              Case Studies
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                color: 'var(--color-text-secondary)',
                marginTop: '0.4rem', fontWeight: 400,
              }}
            >
              Research-led design for web and mobile products.
            </motion.p>
          </div>
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            style={{
              fontSize: '0.7rem', color: 'var(--color-text-tertiary)',
              fontFamily: "'Inter', sans-serif", letterSpacing: '0.06em',
              paddingBottom: '0.4rem',
            }}
          >
            0{PROJECTS.length} projects
          </motion.span>
        </div>

        <div className="work-list-divider" style={{ height: '1px', background: 'var(--color-border)' }} />

        {PROJECTS.map((project, i) => (
          <ProjectRow
            key={project.id}
            project={project}
            index={i}
            onClick={() => onSelect(project.id)}
            onHover={setHoveredProject}
          />
        ))}
      </motion.div>
    </>
  )
}

/* ─── Case Study ────────────────────────────────────────────────── */

function Divider() {
  return <div style={{ height: '1px', background: 'var(--color-border)', margin: '0 2.5rem' }} />
}

function SectionLabel({ text, accent }) {
  const { theme } = useTheme()
  return (
    <p style={{
      fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase',
      color: readableAccent(accent, theme), fontWeight: 600, marginBottom: '2rem',
      fontFamily: "'Inter', sans-serif",
    }}>
      {text}
    </p>
  )
}

function NextProjectBanner({ project, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: 'pointer', padding: '5rem 2.5rem 7rem', maxWidth: '1100px', margin: '0 auto' }}
    >
      <p style={{
        fontSize: '0.58rem', letterSpacing: '0.16em', textTransform: 'uppercase',
        color: 'var(--color-text-tertiary)', fontWeight: 600, marginBottom: '1.25rem',
        fontFamily: "'Inter', sans-serif",
      }}>
        Next Project
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <motion.h3
          animate={{ x: hovered ? 10 : 0, color: hovered ? 'var(--color-text-primary)' : 'var(--color-text-tertiary)' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(1.75rem, 4.5vw, 3.5rem)',
            fontWeight: 400, letterSpacing: '-0.025em',
          }}
        >
          {project.title}
        </motion.h3>
        <motion.div
          animate={{ x: hovered ? 6 : 0, borderColor: hovered ? project.accent : 'var(--color-border)' }}
          transition={{ duration: 0.35 }}
          style={{
            flexShrink: 0, width: '48px', height: '48px',
            border: '1px solid var(--color-border)', borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
            stroke={hovered ? project.accent : 'var(--color-text-tertiary)'}
            strokeWidth="1.75" style={{ transition: 'stroke 0.3s' }}
          >
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </motion.div>
      </div>
    </div>
  )
}

function CaseStudyView({ project, onBack, onNext, nextProject }) {
  const { theme } = useTheme()
  const accentText = readableAccent(project.accent, theme)
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [project.id])

  return (
    <motion.div
      key={project.id}
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, transition: { duration: 0.3 } }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Back */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2.5rem clamp(1rem, 4vw, 2.5rem) 0' }}>
        <button
          onClick={onBack}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
            color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif",
            fontSize: '0.78rem', letterSpacing: '0.04em', transition: 'color 0.2s',
          }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--color-text-primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-secondary)'}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M5 12l7 7M5 12l7-7"/>
          </svg>
          All Work
        </button>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2rem, 4.5vw, 4.5rem) clamp(1rem, 4vw, 2.5rem) clamp(1.5rem, 4vw, 4rem)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: accentText, fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>
            {project.number} / 0{PROJECTS.length}
          </span>
          <span style={{ fontSize: '0.6rem', color: 'var(--color-text-tertiary)', fontFamily: "'Inter', sans-serif", letterSpacing: '0.06em' }}>
            {project.year}
          </span>
        </div>
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(3rem, 8vw, 7rem)',
          fontWeight: 400, color: 'var(--color-text-primary)',
          letterSpacing: '-0.03em', lineHeight: 0.92, marginBottom: '2.5rem',
        }}>
          {project.title}
        </h1>
        <p style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: 'clamp(1.1rem, 2.4vw, 1.65rem)',
          color: 'var(--color-text-secondary)', fontWeight: 400,
          lineHeight: 1.45, marginBottom: project.url ? '2rem' : 0,
        }}>
          {project.tagline}
        </p>
        {project.video && (
          <video
            src={project.video}
            autoPlay muted loop playsInline
            style={{
              width: '100%', display: 'block', borderRadius: '12px',
              border: '1px solid var(--color-border)',
              marginBottom: '2rem',
            }}
          />
        )}
        {project.url && (
          <span className="border-beam-wrap" style={{ '--beam-radius': '6px', '--beam-color': project.accent }}>
            <a
              href={project.url} target="_blank" rel="noopener noreferrer"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.65rem 1.4rem',
                background: `${project.accent}18`,
                border: `1px solid ${project.accent}55`,
                borderRadius: '6px',
                color: accentText,
                fontFamily: "'Inter', sans-serif",
                fontSize: '0.78rem', fontWeight: 500,
                letterSpacing: '0.04em',
                textDecoration: 'none',
                transition: 'background 0.2s, border-color 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = `${project.accent}28`; e.currentTarget.style.borderColor = project.accent }}
              onMouseLeave={e => { e.currentTarget.style.background = `${project.accent}18`; e.currentTarget.style.borderColor = `${project.accent}55` }}
            >
              View Live Site
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                <polyline points="15 3 21 3 21 9"/>
                <line x1="10" y1="14" x2="21" y2="3"/>
              </svg>
            </a>
          </span>
        )}
      </div>

      <Divider />

      {/* Overview */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2rem, 4vw, 3.5rem) clamp(1rem, 4vw, 2.5rem)' }}>
        <div className="cs-four-col" style={{ display: 'grid', gap: '2.5rem' }}>
          {[
            { label: 'Role', value: project.role },
            { label: 'Client', value: project.client },
            { label: 'Duration', value: project.duration },
            { label: 'Tools', value: project.tools },
          ].filter(({ label }) => !(project.hideFields || []).includes(label)).map(({ label, value }) => (
            <div key={label}>
              <p style={{ fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', fontWeight: 600, marginBottom: '0.65rem', fontFamily: "'Inter', sans-serif" }}>{label}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.55 }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {project.overview ? (
        <>
          {/* Overview */}
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)' }}>
            <SectionLabel text="The Project" accent={project.accent} />
            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.9 }}>
              {project.overview}
            </p>
          </div>

          <Divider />
        </>
      ) : (
        <>
          {/* Challenge */}
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)' }}>
            <SectionLabel text="The Challenge" accent={project.accent} />
            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.9 }}>
              {project.problem}
            </p>
          </div>

          <Divider />

          {/* Approach */}
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)' }}>
            <SectionLabel text="The Approach" accent={project.accent} />
            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.9 }}>
              {project.approach}
            </p>
          </div>

          <Divider />
        </>
      )}

      {/* Outcome */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: 'clamp(2.5rem, 5vw, 5rem) clamp(1rem, 4vw, 2.5rem)' }}>
        <SectionLabel text="Outcome" accent={project.accent} />
        <div className="cs-metrics" style={{ display: 'grid', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {project.metrics.map(({ value, label }) => (
            <div key={label} style={{
              padding: '2.25rem 2rem',
              border: '1px solid var(--color-border)',
              borderRadius: '14px',
              background: 'var(--color-bg-subtle)',
            }}>
              <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: 'clamp(2rem, 4.5vw, 3.25rem)', color: accentText, fontWeight: 400, lineHeight: 1, marginBottom: '0.85rem' }}>{value}</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--color-text-tertiary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>{label}</p>
            </div>
          ))}
        </div>
        <p style={{ fontSize: '0.975rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.9 }}>
          {project.outcome}
        </p>
      </div>

      <Divider />

      {nextProject && <NextProjectBanner project={nextProject} onClick={onNext} />}
    </motion.div>
  )
}


/* ─── Root ──────────────────────────────────────────────────────── */

export default function Work() {
  const [activeId, setActiveId] = useState(null)

  const active = activeId !== null ? PROJECTS.find(p => p.id === activeId) : null
  const activeIndex = active ? PROJECTS.indexOf(active) : -1
  const next = active ? PROJECTS[(activeIndex + 1) % PROJECTS.length] : null

  const handleSelect = (id) => { window.scrollTo({ top: 0, behavior: 'instant' }); setActiveId(id) }
  const handleBack = () => { window.scrollTo({ top: 0, behavior: 'instant' }); setActiveId(null) }

  return (
    <AnimatePresence mode="wait">
      {!active ? (
        <main key="listing" style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: '64px' }}>
          <WorkListing onSelect={handleSelect} />
        </main>
      ) : (
        <main key={active.id} style={{ minHeight: '100vh', background: 'var(--color-bg)', paddingTop: '64px' }}>
          <CaseStudyView
            project={active}
            onBack={handleBack}
            onNext={() => handleSelect(next.id)}
            nextProject={next}
          />
        </main>
      )}
    </AnimatePresence>
  )
}
