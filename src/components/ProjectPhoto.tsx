import { photo } from '../content/business'
import type { Project } from '../content/projects'

export function ProjectPhoto({ project, decorative = false }: { project: Project; decorative?: boolean }) {
  return (
    <img className="project-photo" src={photo(project.image)} alt={decorative ? '' : project.alt}
      width="443" height="590" loading="lazy" style={{ objectPosition: project.position }} />
  )
}
