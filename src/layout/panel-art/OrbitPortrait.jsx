import profileImg from '../../assets/images/profile.webp'

const RING_TEXT = 'creative design is an art · ux designer · bengaluru · '

/** About page art: portrait inside slowly rotating circular text. */
export default function OrbitPortrait() {
  return (
    <div className="orbit" aria-hidden="true">
      <svg viewBox="0 0 400 400" className="orbit-ring">
        <defs>
          <path id="orbit-path" d="M200,200 m-160,0 a160,160 0 1,1 320,0 a160,160 0 1,1 -320,0" />
        </defs>
        <text className="orbit-text">
          <textPath href="#orbit-path" textLength="1000">{RING_TEXT.repeat(2)}</textPath>
        </text>
      </svg>
      <img src={profileImg} alt="" className="orbit-photo" />
    </div>
  )
}
