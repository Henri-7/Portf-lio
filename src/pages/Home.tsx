import { Link } from 'react-router-dom'
import { Arrow } from '../components/Icons'
import { ExternalLink, ProjectVisual } from '../components/UI'
import { projectKinds, projects } from '../data/projects'
import { site } from '../data/site'

const services = [
  { title: 'Sites e experiências digitais', text: 'Sites e interfaces responsivas que conectam identidade, conteúdo e facilidade de uso.' },
  { title: 'Sistemas sob medida', text: 'Soluções desenvolvidas a partir das necessidades de cada projeto, transformando processos e ideias em funcionalidades.' },
  { title: 'Backend e integração de dados', text: 'Regras de negócio, APIs, autenticação e bancos de dados que sustentam o funcionamento das aplicações.' },
]

export default function Home() {
  return <main id="main" tabIndex={-1}>
    <section id="inicio" className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Henrique Rodrigues</h1>
        <p className="hero-role">{site.role}</p>
        <p className="hero-intro">Desenvolvo aplicações web e interfaces com foco em usabilidade. Curso Ciência da Computação na UNIFRAN.</p>
        <Link className="button button-primary" to="/#projetos">Ver projetos<Arrow direction="down" /></Link>
      </div>
      <figure className="hero-cards" aria-label="Cartão de visita de Henrique Rodrigues">
        <img className="hero-card hero-card-front" src="/images/hr-cartao-frente.png" width="824" height="458" alt="Frente do cartão com o monograma HR." />
        <img className="hero-card hero-card-back" src="/images/hr-cartao-verso.png" width="824" height="458" alt="Verso do cartão. Henrique Rodrigues, desenvolvedor de sites e sistemas. Telefone (35) 98475-2062." />
      </figure>
    </section>

    <section id="sobre" className="about section-space" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="about-content">
          <h2 id="about-title">Sobre mim</h2>
          <p>Sou desenvolvedor de software e busco oportunidades em tecnologia e projetos web para aplicar e ampliar meus conhecimentos.</p>
          <div className="education">
            <h3>Ciência da Computação</h3>
            <p>Universidade de Franca (UNIFRAN)</p>
            <span>Graduação em andamento</span>
          </div>
        </div>
        <div className="about-portrait">
          <img src="/images/henrique-960.webp" srcSet="/images/henrique-480.webp 480w, /images/henrique-960.webp 960w" sizes="(max-width: 660px) min(84vw, 272px), (max-width: 900px) 34vw, 296px" alt="Henrique Rodrigues, de óculos e camiseta verde." width="960" height="1286" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>

    <section id="projetos" className="projects-section container" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projetos</h2>
        <span className="section-cut" aria-hidden="true" />
      </div>
      <div className="project-grid">
        {projects.map(project => {
          const title = project.listingTitle ?? project.name
          return <article key={project.slug} className={project.featured ? 'project-card project-card--featured' : 'project-card'} aria-labelledby={project.slug + '-title'}>
            <ProjectVisual project={project} />
            <div className="project-card-body">
              <span className="project-kind">{projectKinds[project.group]}</span>
              <h3 className="project-name" id={project.slug + '-title'}>{title}</h3>
              <p className="project-summary">{project.summary}</p>
              <div className="project-card-actions">
                <Link to={'/projetos/' + project.slug} className="button button-primary project-action">
                  Ver projeto<span className="sr-only"> {title}</span><Arrow />
                </Link>
                {project.live && <ExternalLink href={project.live} className="text-link project-live">
                  Acessar site<span className="sr-only"> de {title}</span>
                </ExternalLink>}
              </div>
            </div>
          </article>
        })}
      </div>
    </section>

    <section id="atuacao" className="services section-space container" aria-labelledby="services-title">
      <div className="section-heading">
        <h2 id="services-title">Atuação</h2>
        <span className="section-cut" aria-hidden="true" />
      </div>
      <ul className="service-list">
        {services.map(service => <li className="service-item" key={service.title}>
          <h3>{service.title}</h3>
          <p>{service.text}</p>
        </li>)}
      </ul>
    </section>

    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <h2 id="contact-title">Vamos conversar</h2>
        <div className="contact-links">
          <ExternalLink href={site.whatsapp.url} className="contact-link">WhatsApp</ExternalLink>
          {site.email && <a href={'mailto:' + site.email} className="contact-link"><span>{site.email}</span><Arrow /></a>}
          {site.linkedin && <ExternalLink href={site.linkedin} className="contact-link">LinkedIn</ExternalLink>}
          {site.resume && <a href={site.resume} className="contact-link" download><span>Baixar currículo</span><Arrow direction="down" /></a>}
        </div>
      </div>
    </section>
  </main>
}
