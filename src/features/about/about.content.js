/** About page content, taken from the resume. Edit here to update the page. */
import sceneHero from '../../assets/images/journey/00-hero.webp'
import sceneLearning from '../../assets/images/journey/01-learning.webp'
import sceneFirstApps from '../../assets/images/journey/02-first-apps.webp'
import sceneSpec from '../../assets/images/journey/03-spec.webp'
import sceneSwitch from '../../assets/images/journey/04-switch.webp'
import sceneScale from '../../assets/images/journey/05-scale.webp'
import sceneNow from '../../assets/images/journey/06-now.webp'


/**
 * My journey, told as chapters. `level` drives the life line: higher = a high
 * point, lower = a low. `kind` is 'start' | 'up' | 'down' | 'turn' | 'now'.
 * `caption` and `image` (an anime scene) drive the left-panel story mode.
 * Add a childhood chapter (or any highs and lows) by adding entries here.
 */
/** Opening frame of the story mode, before the chapters. */
export const JOURNEY_INTRO = {
  when: 'Player one',
  title: 'Designer first, engineer by training',
  caption: 'Shanthram Shetty, UX designer in Bengaluru. This is the story so far.',
  image: sceneHero,
  level: 0, kind: 'start',
}

export const JOURNEY = [
  {
    when: 'Student years',
    title: 'Learning to build',
    image: sceneLearning,
    caption: 'BCA at Mangalore University, then an MCA at VTU. Learning to build software from the ground up.',
    story: 'A Bachelor of Computer Applications at Mangalore University, then a Master of Computer Applications at VTU. This is where I learned to build software from the ground up.',
    level: 0, kind: 'start',
  },
  {
    when: 'Jan – Sep 2021',
    title: 'First real apps',
    image: sceneFirstApps,
    caption: 'Flutter and Java apps built from wireframes. Designs became something people could hold.',
    place: 'Software Engineer Intern · Luminar Technolab',
    story: 'I built Flutter and Java mobile apps from wireframes and wired them to REST APIs. It was my first time turning designs into something people could actually hold.',
    level: 1, kind: 'up',
  },
  {
    when: 'Jan – Dec 2022',
    title: 'Engineering, by the spec',
    image: sceneSpec,
    caption: 'Desktop apps in WPF and C# at NeST Digital. Solid engineering, one spec at a time.',
    place: 'Software Engineer Trainee · NeST Digital',
    story: 'Desktop apps in WPF, C# and XAML built from system specifications, with Node.js and PostgreSQL integration behind them. Solid engineering, one spec at a time.',
    level: 1, kind: 'up',
  },
  {
    when: 'Dec 2022 – May 2024',
    title: 'Switching sides',
    image: sceneSwitch,
    caption: 'Went freelance as a UX designer. From building what was specified to designing what gets built.',
    place: 'UX Designer · Freelance',
    story: 'I moved from building what was specified to designing what gets built. Working with multiple clients, I took projects from discovery to developer handoff, and ran usability tests on prototypes before anything was built.',
    level: 2, kind: 'turn',
  },
  {
    when: 'Apr 2024 – now',
    title: 'Designing at scale',
    image: sceneScale,
    caption: 'AI, fintech and healthcare products at 7EDGE, plus a design system for the whole team.',
    place: 'UX Designer · 7EDGE, Bengaluru',
    story: 'AI, fintech and healthcare products: an AI application end to end, top-up flows for a whole payments network, a shared design system, and dashboards that help people reach decisions faster.',
    level: 3, kind: 'up',
  },
  {
    when: 'Now',
    title: 'Still building, still curious',
    image: sceneNow,
    caption: 'OTO, CamAI and this Post Office. Still learning, still building.',
    story: 'Side projects like OTO and CamAI, and this Post Office. The engineer in me still builds; the designer decides what is worth building.',
    level: 3.4, kind: 'now',
  },
]

export const EXPERIENCE = [
  { when: 'Apr 2024 – Now', role: 'UX Designer', org: '7EDGE, Bengaluru', note: 'AI, fintech and healthcare products, a shared design system, and data-heavy dashboards.' },
  { when: 'Dec 2022 – May 2024', role: 'UX Designer', org: 'Freelance', note: 'Web and mobile projects for multiple clients, from discovery to developer handoff.' },
  { when: 'Jan – Dec 2022', role: 'Software Engineer Trainee', org: 'NeST Digital', note: 'WPF, C# and XAML desktop apps; Node.js and PostgreSQL integration.' },
  { when: 'Jan – Sep 2021', role: 'Software Engineer Intern', org: 'Luminar Technolab', note: 'Flutter and Java mobile apps from wireframes, wired to REST APIs.' },
]

export const CAPABILITIES = [
  'UX & UI design', 'Interaction design', 'Prototyping', 'Design systems',
  'User research', 'Usability testing', 'Journey mapping', 'Information architecture',
  'Accessibility (WCAG 2.1)', 'Developer handoff', 'HTML, CSS, JavaScript', 'Flutter & Dart',
]

export const TOOLS = ['Figma', 'FigJam', 'Jira', 'Notion', 'Miro']

export const EDUCATION = [
  { title: 'Master of Computer Applications', org: 'Visvesvaraya Technological University' },
  { title: 'Bachelor of Computer Applications', org: 'Mangalore University' },
]

export const CERTS = ['Google UX Design Certificate', 'AWS Certified Cloud Practitioner', 'Cloud and DevOps Certification']
