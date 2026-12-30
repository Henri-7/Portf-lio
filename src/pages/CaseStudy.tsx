import { Link, useParams } from 'react-router-dom'
import { projectKinds, projects } from '../data/projects'
import { Arrow } from '../components/Icons'
import { ExternalLink, ProjectVisual } from '../components/UI'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  const project = projects.find(item => item.slug === slug)
  if (!project) return <NotFound />

  const sections = project.sections.map((section, index) => ({ ...section, id: 'detalhe-' + (index + 1) }))
  const technologies = [...new Set([...project.technologies, ...(project.cardTechnologies ?? [])])]

  return <main id="main" className="case-page" tabIndex={-1}>
    <header className="case-hero container">
      <Link className="text-link case-back" to="/#projetos"><Arrow direction="left" />Voltar aos projetos</Link>
      <div className="case-heading">
        <div>
          <p className="project-kind">{projectKinds[project.group]}</p>
          <h1>{project.name}</h1>
          <p className="case-intro">{project.introduction}</p>
          {project.live && <ExternalLink href={project.live} className="button button-primary">Acessar site</ExternalLink>}
        </div>
        <dl className="case-facts">
          <div><dt>Categoria</dt><dd>{project.category}</dd></div>
          <div><dt>Estado do projeto</dt><dd>{project.status}</dd></div>
        </dl>
      </div>
    </header>

    <div className="case-body container">
      <nav className="case-navigation" aria-label="Seções do estudo de caso">
        {sections.map(section => <Link key={section.id} to={'#' + section.id}>{section.title}</Link>)}
        {project.image && <Link to="#galeria">Galeria de telas</Link>}
        <Link to="#tecnologias">Tecnologias</Link>
      </nav>

      <div className="case-content">
        {sections.map(section => <section key={section.id} id={section.id} className="case-section">
          <h2>{section.title}</h2>
          {section.text && <p>{section.text}</p>}
          {section.items && <ul className="case-features">{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>)}

        {project.image && <section id="galeria" className="case-section case-gallery">
          <h2>Galeria de telas</h2>
          <figure>
            <ProjectVisual project={project} />
            <figcaption>
              <span>Página inicial{project.slug === 'duo-rp' ? ' da agência' : ''}</span>
              <ExternalLink href={project.image} className="text-link">Abrir captura</ExternalLink>
            </figcaption>
          </figure>
        </section>}

        <section id="tecnologias" className="case-section">
          <h2>Tecnologias</h2>
          <ul className="tags">{technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
        </section>
      </div>
    </div>

    <div className="next-project">
      <div className="container case-end">
        <Link className="project-next" to="/#projetos">Ver outros projetos<Arrow direction="right" /></Link>
        <Link className="button button-primary" to="/#contato">Conversar sobre um projeto<Arrow /></Link>
      </div>
    </div>
  </main>
}
