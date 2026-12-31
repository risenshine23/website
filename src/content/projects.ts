import gallery from './gallery.json'

export type Project = {
  image: string
  alt: string
  position: string
}

export const projects: Project[] = gallery.projects
