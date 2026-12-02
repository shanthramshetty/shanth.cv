import otoCover from '../assets/images/oto/cover.webp'
import nawWebTopup from '../assets/images/nawpay/web-topup.webp'
import eventuroxHome from '../assets/images/eventurox/home.webp'
import nexaDashboard from '../assets/images/nexahr/dashboard-lifecycle.webp'

/* Project art used where a project has no photo (slides, case-study cover fallback). */

export function MockupOTO() {
  return (
    <img
      src={otoCover} alt=""
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center 40%' }}
    />
  )
}

export function MockupNawPay() {
  return (
    <img
      src={nawWebTopup} alt=""
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center top' }}
    />
  )
}

export function MockupCamAI() {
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

export function MockupEventurox() {
  return (
    <img
      src={eventuroxHome} alt=""
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'center' }}
    />
  )
}

export function MockupNexaHR() {
  return (
    <img
      src={nexaDashboard} alt=""
      style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover', objectPosition: 'left top' }}
    />
  )
}
