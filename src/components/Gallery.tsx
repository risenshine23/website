import type { KeyboardEvent } from 'react'
import { projects } from '../content/projects'
import { useGalleryAutoplay } from '../hooks/useGalleryAutoplay'
import { ProjectPhoto } from './ProjectPhoto'
import { SectionHeading } from './SectionHeading'

export function Gallery() {
  const track = useGalleryAutoplay()
  const canLoop = projects.length > 1

  function onKeyDown(event: KeyboardEvent<HTMLUListElement>) {
    if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    const [first, second] = Array.from(event.currentTarget.children)
    if (!first || !second) return
    event.preventDefault()
    const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
    event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -step : step })
  }

  return (
    <>
      <div className="container">
        <SectionHeading id="showcase-heading" title="Our work" />
      </div>
      <ul className="gallery-track" id="project-photos" role="list" aria-label="Project photos"
        ref={track} tabIndex={0} onKeyDown={onKeyDown}>
        {projects.map(project => (
          <li key={project.image}><ProjectPhoto project={project} /></li>
        ))}
        {canLoop && projects.map(project => (
          <li key={`repeat-${project.image}`} className="gallery-repeat" aria-hidden="true">
            <ProjectPhoto project={project} decorative />
          </li>
        ))}
      </ul>
    </>
  )
}
