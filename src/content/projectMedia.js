/**
 * Collect a project's visual media (cover, gallery images, flow and screen
 * shots) from its content, for previews such as the case-study side panel.
 * @returns {{ src: string, alt: string, kind: 'image' | 'phone' }[]}
 */
export function projectMedia(project, max = 10) {
  const out = []
  if (project.cover) out.push({ src: project.cover.src, alt: project.cover.alt, kind: 'image' })
  for (const s of project.sections || []) {
    if (s.type === 'gallery') s.images.forEach(i => out.push({ src: i.src, alt: i.alt, kind: 'image' }))
    if (s.type === 'deck') s.slides.slice(0, 1).forEach(i => out.push({ src: i.src, alt: i.alt, kind: 'image' }))
    if (s.type === 'flow') s.steps.forEach(i => out.push({ src: i.src, alt: i.alt, kind: 'phone' }))
    if (s.type === 'screens') s.screens.forEach(i => out.push({ src: i.src, alt: i.alt, kind: 'phone' }))
  }
  // Interleave phones and wide images so the preview keeps changing shape.
  const wide = out.filter(m => m.kind === 'image'), tall = out.filter(m => m.kind === 'phone')
  const mixed = []
  while (wide.length || tall.length) {
    if (wide.length) mixed.push(wide.shift())
    if (tall.length) mixed.push(tall.shift())
  }
  return mixed.slice(0, max)
}

/** Section labels in the order the case study renders them (incl. Outcome). */
export function projectSections(project) {
  const labels = project.sections
    ? project.sections.map(s => s.label)
    : project.overview ? ['The project'] : ['Challenge', 'Approach']
  return project.metrics?.length ? [...labels, 'Outcome'] : labels
}
