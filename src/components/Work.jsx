import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import eventuroxDemo from '../assets/videos/eventurox-demo.mp4'
import { useTheme } from '../useTheme.js'
import { readableAccent } from '../utils/color.js'
import CaseStudySections from './CaseStudySections'
import otoCover from '../assets/images/oto/cover.webp'
import otoArchitecture from '../assets/images/oto/architecture.webp'
import otoFindCall1 from '../assets/images/oto/find-call-1.webp'
import otoFindCall2 from '../assets/images/oto/find-call-2.webp'
import otoFindCall3 from '../assets/images/oto/find-call-3.webp'
import otoFamily from '../assets/images/oto/family.webp'
import otoDriverAvailability from '../assets/images/oto/driver-availability.webp'
import otoEdgeCases from '../assets/images/oto/edge-cases.webp'
import otoReviewGaps from '../assets/images/oto/review-gaps.webp'
import otoDsColour from '../assets/images/oto/ds-colour.webp'
import otoDsType from '../assets/images/oto/ds-type.webp'
import otoDsContrast from '../assets/images/oto/ds-contrast.webp'
import otoDsStates from '../assets/images/oto/ds-states.webp'

/* ─── Mockup Previews (shown in the cursor-following hover card) ── */

function MockupOTO() {
  return (
    <img
      src={otoCover} alt=""
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center 40%' }}
    />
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
    year: '2026',
    role: 'UX Designer',
    tools: 'Figma · FigJam',
    mockup: MockupOTO,
    cover: { src: otoCover, alt: 'Three OTO passenger screens: nearby drivers with a Call now button, a verified driver profile, and a driver on the way' },
    overviewFields: [
      { label: 'Role', value: 'UX Designer' },
      { label: 'Platform', value: 'iOS & Android · Passenger and Driver apps' },
      { label: 'Scope', value: '69 screens · Design system · Viability study' },
      { label: 'Tools', value: 'Figma · FigJam' },
    ],
    tagline: 'A village taxi network for rural Kerala. Passengers find a local driver who is free right now and book the ride in one phone call.',
    sections: [
      {
        type: 'text',
        label: 'The Story',
        heading: 'Why can\'t a village find a ride?',
        body: [
          'It\'s 5:20 AM in a village near Changanassery, Kerala. Mary\'s 71-year-old mother has a 7:30 appointment at Kottayam Medical College, and the first bus near their lane comes after eight. Her brother used to drive them, but he now works in Dubai.',
          'Ride-hailing apps don\'t come out this far, so Mary works through every number she knows. The auto driver she usually calls doesn\'t answer, twice. An old taxi number is switched off.',
          'Meanwhile Rajesh, a local auto driver, is sitting at the junction 1.2 km away with an empty seat. He has had no calls in two hours, and no way to tell anyone he is free.',
          'I told the problem through Rajesh, a driver persona, so both sides of the market stayed in view from the first frame. OTO was designed under the working title Village Taxi Connect, which is the name you\'ll see in the screens below.',
        ],
      },
      {
        type: 'stats',
        label: 'Why It Keeps Happening',
        heading: 'It isn\'t one bad morning.',
        body: 'Fewer buses, older villages, families working abroad, apps that stop at the town limit, and drivers nobody can see. Desk research showed the problem is structural, and growing.',
        items: [
          { value: '35k → 7k', label: 'Private buses in Kerala, 2011 to 2024', source: 'CPPR' },
          { value: 'Half', label: 'Of daily bus riders lost, 2013 to 2023', source: 'Kerala MVD via CPPR' },
          { value: '17.5%', label: 'Of rural Keralites are 60 or older', source: 'IAR 2023' },
          { value: '14 / 370', label: 'Kerala auto stands that list any phone number', source: 'Rentech' },
        ],
      },
      {
        type: 'quote',
        label: 'Problem Statement',
        body: 'Passengers in rural Kerala, many of them older people or relatives booking for them, have no reliable way to find a local auto or taxi that is free right now. Meanwhile, nearby drivers sit idle with no way to show they are available.',
        quote: 'How might we connect a passenger to a nearby, available driver in one phone call?',
        cite: 'Rural Kerala · starting in Kottayam',
      },
      {
        type: 'pairs',
        label: 'The Solution',
        heading: 'Find a nearby driver. Call directly. Ride.',
        body: 'Two simple companion apps, one for passengers and one for drivers. There is no dispatch and no commission: the fare is agreed on the call. Every blocker from that bad morning maps to a feature.',
        items: [
          { problem: 'Nobody knows which village drivers are free.', feature: 'Online / Away toggle', detail: 'Drivers mark themselves available, so passengers only see drivers who can come now.' },
          { problem: 'Booking apps need dense driver supply.', feature: 'Direct phone call', detail: 'No dispatch engine. The passenger calls the driver and they agree the fare together.' },
          { problem: 'Children working abroad can\'t drive their parents.', feature: 'Call for someone else', detail: 'A relative finds a driver for Amma and shares the driver\'s details with her.' },
          { problem: 'Older users, Malayalam speakers, weak networks.', feature: 'Malayalam-first and light', detail: 'Language is chosen first, villages can be picked by hand, there\'s a slow-network state, and touch targets are 48px.' },
          { problem: 'Getting into a stranger\'s car.', feature: 'Verified drivers', detail: 'Drivers upload documents for approval. Passengers see ratings and trip counts.' },
          { problem: 'A call that rings out leaves you stuck.', feature: '“Did you get a ride?”', detail: 'When the passenger returns from the call, one question closes the loop. If it failed, they can try the next driver straight away.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Architecture',
        heading: 'Two apps, one network',
        body: 'Passengers find and call a nearby driver. Drivers register once, then simply stay available. I mapped every screen across both apps, 69 in total, before detailing any single flow.',
        images: [
          { src: otoArchitecture, alt: 'Information architecture of the passenger app and driver app, with screen counts per section' },
        ],
      },
      {
        type: 'gallery',
        label: 'Passenger Flow',
        heading: 'From home to a ride',
        body: 'Fourteen steps, most of them a single tap. The call itself happens in the phone\'s own dialer, so it works on a weak signal and needs no app literacy mid-ride. When the passenger comes back, the app asks one question: did you get a ride?',
        images: [
          { src: otoFindCall1, alt: 'Wireframes: home, vehicle type, passenger count, finding drivers and slow network', caption: 'Home, vehicle type, passenger count, plus the loading and slow-network states.' },
          { src: otoFindCall2, alt: 'Wireframes: driver list, driver profile, call confirmation, calling, and did you get a ride', caption: 'Driver list, profile, call confirmation, calling, and the return-to-app check.' },
          { src: otoFindCall3, alt: 'Wireframes: no ride try another driver, ride confirmed, and rating', caption: 'Closing the loop: try another driver, ride confirmed, or rate the driver.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Built for How Villages Work',
        heading: 'Booking for family, and staying visible',
        body: 'A son in Dubai or a daughter in Kochi can find a driver for Amma and share the driver\'s details with her. On the other side, drivers switch between Online, Offline and Away, so they can be found without giving up their stand or their regular customers.',
        images: [
          { src: otoFamily, alt: 'Wireframes for calling a driver on behalf of a family member and sharing the driver details', caption: 'Call for someone else: who needs the ride, their details, and sharing the driver via WhatsApp or SMS.' },
          { src: otoDriverAvailability, alt: 'Driver home wireframes showing Online, Offline and Away states', caption: 'Driver home: one switch between Online, Offline and Away, with today\'s calls, rides and rating.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Edge Cases',
        heading: 'When things go wrong',
        body: 'Every failure state gives one clear next step: no drivers nearby, a driver who doesn\'t answer, no signal, a location that can\'t be found. After reviewing my own first pass, I added screens for gaps in the original brief, including help and emergency, reporting a problem, expiring documents and blocking prank callers. That brought the total to 28 edge-case screens.',
        images: [
          { src: otoEdgeCases, alt: 'Passenger edge-case wireframes: no drivers available, no suitable vehicle, driver unavailable, driver busy', caption: 'Passenger edge cases, each ending in one clear action.' },
          { src: otoReviewGaps, alt: 'Wireframes added after review: optional sign-in, report a problem, help and emergency, family members, rate later', caption: 'Added after review: the gaps in the original brief.' },
        ],
      },
      {
        type: 'gallery',
        label: 'Design System',
        heading: 'Dark-first, with one yellow action per screen',
        body: 'A shared foundation for both apps. Auto Yellow is reserved for the one action that matters on each screen, green for anything live, and charcoal for everything else. Text is never smaller than 16px, touch targets are 48px, contrast meets WCAG AA in both themes, and every style is set in Malayalam as well as English.',
        columns: 2,
        images: [
          { src: otoDsColour, alt: 'Colour usage guidance: yellow for the one action, green for live status', caption: 'Colour usage: about 85% charcoal, 10% yellow, 5% green.' },
          { src: otoDsType, alt: 'Typography: Outfit, Atkinson Hyperlegible and Noto Sans Malayalam', caption: 'Outfit for headings, Atkinson Hyperlegible for names, numbers and plates, Noto Sans Malayalam alongside both.' },
          { src: otoDsContrast, alt: 'Contrast ratios for text and colour pairs', caption: 'Contrast checked in both themes.' },
          { src: otoDsStates, alt: 'Component states for the primary Call driver button', caption: 'Every component state defined, from focus to loading and error.' },
        ],
      },
      {
        type: 'columns',
        label: 'Positioning',
        heading: 'Not another Uber. A phone book of village drivers who are free right now.',
        body: 'City apps need lots of drivers in one place. A village has a few, and people already know them by name. I compared OTO with Uber, Ola, Rapido and Kerala Savaari, and was explicit about where the big apps are still stronger.',
        columns: [
          {
            title: 'Only in OTO',
            items: [
              { title: 'Designed for low density', body: 'Shows the few drivers near a village, by place and landmark, instead of waiting for a match that never comes.' },
              { title: 'Call first, no dispatch', body: 'One phone call books the ride. It works on a weak network, and it\'s how villagers already book.' },
              { title: 'Call for someone else', body: 'Family members anywhere can find a driver for a parent and share the details.' },
              { title: 'Your own drivers', body: 'Saved drivers, verified badges and service areas build trust with people you see again.' },
            ],
          },
          {
            title: 'Where the big apps are stronger',
            items: [
              { title: 'Scale and supply', body: 'Millions of drivers in cities. OTO only works where enough local drivers sign up.' },
              { title: 'Live tracking and in-app pay', body: 'OTO has no live map or in-app payment by design. The ride happens offline.' },
              { title: 'Support and safety tooling', body: 'Big apps run support desks and SOS features. OTO relies on verification and ratings.' },
              { title: 'Fare certainty', body: 'App-set fares avoid haggling. OTO fares are agreed on the call.' },
            ],
          },
        ],
      },
      {
        type: 'text',
        label: 'Business Model',
        heading: 'A directory, not a dispatcher',
        body: [
          'I also tested whether the idea stands up as a business. OTO never sets or collects the fare. That keeps it out of payments, and out of the “my pay got cut” complaint that drove drivers away from Kerala\'s own Savaari app, even at 8% commission.',
          'Instead, drivers pay a small flat subscription to be listed, after a 30-day free trial. That follows the zero-commission model Namma Yatri has proven nationally with more than 1 crore users. Passengers search and call for free. Leaving out live GPS, in-app payments and a dispatch engine keeps the product lean to build and cheap to run.',
          'My verdict: viable as a lean, subscription-funded village directory, but it needs a paid pilot to set the price before it earns a full build.',
        ],
      },
    ],
    outcome: 'OTO is a complete low-fidelity product specification: 69 screens across a passenger app and a driver app, backed by a design system and a business viability study. The next step is to prove it in the field, starting at one stand: interview 10 to 15 drivers at the Changanassery and Kottayam stands, run a one-week trip diary with families (including relatives abroad), and test the Malayalam call flow with passengers over 60.',
    metrics: [
      { value: '69', label: 'Screens across the passenger and driver apps' },
      { value: '28', label: 'Edge cases designed, from no signal to prank callers' },
      { value: '1 call', label: 'From finding a driver to a booked ride' },
    ],
    accent: '#22A45D',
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
        {project.cover && (
          <img
            src={project.cover.src}
            alt={project.cover.alt}
            width="1600" height="900"
            fetchPriority="high"
            style={{
              width: '100%', height: 'auto', display: 'block', borderRadius: '12px',
              border: '1px solid var(--color-border)',
              marginTop: '2.5rem',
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
          {(project.overviewFields || [
            { label: 'Role', value: project.role },
            { label: 'Client', value: project.client },
            { label: 'Duration', value: project.duration },
            { label: 'Tools', value: project.tools },
          ]).filter(({ label }) => !(project.hideFields || []).includes(label)).map(({ label, value }) => (
            <div key={label}>
              <p style={{ fontSize: '0.58rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-tertiary)', fontWeight: 600, marginBottom: '0.65rem', fontFamily: "'Inter', sans-serif" }}>{label}</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', fontFamily: "'Inter', sans-serif", lineHeight: 1.55 }}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {project.sections ? (
        <CaseStudySections sections={project.sections} accent={project.accent} />
      ) : project.overview ? (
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
