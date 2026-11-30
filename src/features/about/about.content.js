/** About page content, taken from the resume. Edit here to update the page. */

/**
 * My journey, told as chapters. `level` drives the life line: higher = a high
 * point, lower = a low. `kind` is 'start' | 'up' | 'down' | 'turn' | 'now'.
 * Add a childhood chapter (or any highs and lows) by adding entries here.
 */
export const JOURNEY = [
  {
    when: 'Student years',
    title: 'Learning to build',
    story: 'A Bachelor of Computer Applications at Mangalore University, then a Master of Computer Applications at VTU. This is where I learned to build software from the ground up.',
    level: 0, kind: 'start',
  },
  {
    when: 'Jan – Sep 2021',
    title: 'First real apps',
    place: 'Software Engineer Intern · Luminar Technolab',
    story: 'I built Flutter and Java mobile apps from wireframes and wired them to REST APIs. It was my first time turning designs into something people could actually hold.',
    level: 1, kind: 'up',
  },
  {
    when: 'Jan – Dec 2022',
    title: 'Engineering, by the spec',
    place: 'Software Engineer Trainee · NeST Digital',
    story: 'Desktop apps in WPF, C# and XAML built from system specifications, with Node.js and PostgreSQL integration behind them. Solid engineering, one spec at a time.',
    level: 1, kind: 'up',
  },
  {
    when: 'Dec 2022 – May 2024',
    title: 'Switching sides',
    place: 'UX Designer · Freelance',
    story: 'I moved from building what was specified to designing what gets built. Working with multiple clients, I took projects from discovery to developer handoff, and ran usability tests on prototypes before anything was built.',
    level: 2, kind: 'turn',
  },
  {
    when: 'Apr 2024 – now',
    title: 'Designing at scale',
    place: 'UX Designer · 7EDGE, Bengaluru',
    story: 'AI, fintech and healthcare products: an AI application end to end, top-up flows for a whole payments network, a shared design system, and dashboards that help people reach decisions faster.',
    level: 3, kind: 'up',
  },
  {
    when: 'Now',
    title: 'Still building, still curious',
    story: 'Side projects like OTO and CamAI, and this Post Office. The engineer in me still builds; the designer decides what is worth building.',
    level: 3.4, kind: 'now',
  },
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
