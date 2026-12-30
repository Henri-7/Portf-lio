import type { ReactNode } from 'react'
import { Arrow } from './Icons'
import type { Project } from '../data/projects'

export function ExternalLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">
    {children}<Arrow /><span className="sr-only"> (abre em nova aba)</span>
  </a>
}

export function ProjectVisual({ project }: { project: Project }) {
  return <div className="project-visual">
    {project.image
      ? <img src={project.image} alt={project.imageAlt} width="1425" height="990" loading="lazy" decoding="async" />
      : <p>Captura de tela ainda não disponibilizada.</p>}
  </div>
}
