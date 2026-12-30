import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import axe from 'axe-core'
import App from '../App'
import { projectKinds, projects } from '../data/projects'

function open(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><App /></MemoryRouter>)
}

const sectionLabels = ['Início', 'Sobre mim', 'Projetos', 'Atuação', 'Contato']

describe('Navegação e conteúdo', () => {
  it('mantém a mesma ordem no conteúdo e na navegação e liga a abertura diretamente aos projetos', async () => {
    const user = userEvent.setup()
    open()
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getAllByRole('link').map(link => link.textContent)).toEqual(sectionLabels)
    expect(Array.from(screen.getByRole('main').children, section => section.id)).toEqual(['inicio', 'sobre', 'projetos', 'atuacao', 'contato'])
    const projects = screen.getByRole('link', { name: 'Ver projetos' })
    expect(projects.getAttribute('href')).toBe('/#projetos')
    await user.click(projects)
    await waitFor(() => expect(document.activeElement?.id).toBe('projetos'))
  })

  it('mantém o foco no menu mobile e o devolve ao botão após Escape', async () => {
    const user = userEvent.setup()
    open()
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(toggle)
    const dialog = screen.getByRole('dialog', { name: 'Menu de navegação' })
    const close = within(dialog).getByRole('button', { name: 'Fechar menu' })
    expect(toggle.getAttribute('aria-controls')).toBe(dialog.id)
    expect(toggle.getAttribute('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(close)
    expect(within(dialog).getAllByRole('link').map(link => link.textContent)).toEqual(sectionLabels)
    await user.tab({ shift: true })
    expect(document.activeElement).toBe(within(dialog).getByRole('link', { name: 'Contato' }))
    await user.tab()
    expect(document.activeElement).toBe(close)
    fireEvent(dialog, new Event('cancel', { cancelable: true }))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle)
  })

  it('fecha o menu mobile pela sobreposição ou pelo botão de fechar', async () => {
    const user = userEvent.setup()
    open()
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(toggle)
    await user.click(screen.getByRole('dialog', { name: 'Menu de navegação' }))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle)
    await user.click(toggle)
    await user.click(screen.getByRole('button', { name: 'Fechar menu' }))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(toggle)
  })

  it('navega por âncora, fecha o menu mobile e devolve o foco ao botão', async () => {
    const user = userEvent.setup()
    open()
    const scroll = vi.fn()
    screen.getByRole('region', { name: 'Atuação' }).scrollIntoView = scroll
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(toggle)
    const dialog = screen.getByRole('dialog', { name: 'Menu de navegação' })
    await user.click(within(dialog).getByRole('link', { name: 'Atuação' }))
    expect(toggle.getAttribute('aria-expanded')).toBe('false')
    const nav = screen.getByRole('navigation', { name: 'Navegação principal' })
    expect(within(nav).getByRole('link', { name: 'Atuação' }).getAttribute('aria-current')).toBe('location')
    await waitFor(() => expect(scroll).toHaveBeenCalled())
    expect(document.activeElement).toBe(toggle)
  })

  it('abre o estudo de caso e retorna à seção de projetos', async () => {
    const user = userEvent.setup()
    open()
    await user.click(screen.getByRole('link', { name: 'Ver projeto ALGORIX' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('ALGORIX')
    await waitFor(() => expect(document.title).toContain('ALGORIX'))
    await user.click(screen.getByRole('link', { name: 'Voltar aos projetos' }))
    await waitFor(() => expect(document.activeElement?.id).toBe('projetos'))
  })

  it('mantém informações ausentes e links não disponíveis fora das ações', () => {
    open()
    const whatsapp = screen.getByRole('link', { name: /WhatsApp/ })
    expect(whatsapp.getAttribute('href')).toBe('https://wa.me/5535984752062')
    expect(whatsapp.getAttribute('target')).toBe('_blank')
    expect(whatsapp.getAttribute('rel')).toContain('noopener')
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
    const linkedin = screen.getByRole('link', { name: /LinkedIn/ })
    expect(linkedin.getAttribute('href')).toBe('https://www.linkedin.com/in/henrique-rodrigues-a4194a351/')
    expect(linkedin.getAttribute('target')).toBe('_blank')
    expect(linkedin.querySelector('img')).toBeNull()
    expect(document.querySelector('form')).toBeNull()
  })

  it('apresenta os cinco projetos com categoria, captura e link para o estudo de caso', () => {
    open()
    const section = within(screen.getByRole('region', { name: 'Projetos' }))
    expect(section.getAllByRole('article')).toHaveLength(5)
    for (const project of projects) {
      const title = project.listingTitle ?? project.name
      const card = within(section.getByRole('article', { name: title }))
      expect(card.getByText(projectKinds[project.group])).toBeTruthy()
      expect(card.getByRole('img').getAttribute('src')).toBe(project.image)
      expect(card.getByRole('link', { name: 'Ver projeto ' + title }).getAttribute('href')).toBe('/projetos/' + project.slug)
      if (project.live) expect(card.getByRole('link', { name: /Acessar site/ }).getAttribute('href')).toBe(project.live)
    }
    expect(within(screen.getByRole('region', { name: 'Sobre mim' })).getByRole('img').getAttribute('src')).toBe('/images/henrique-960.webp')
  })

  it('preserva o destino do estudo de caso do professor Renato e a captura em tamanho original', async () => {
    const user = userEvent.setup()
    open()
    const renatoName = 'Portfólio Professor Dr. Renato Gonçalves Rocha'
    const listingTitle = 'Portfólio acadêmico — Renato Rocha'
    const renatoUrl = 'https://portfolio-professor-renato.vercel.app/'
    expect(screen.getByRole('heading', { level: 3, name: listingTitle })).toBeTruthy()
    await user.click(screen.getByRole('link', { name: 'Ver projeto ' + listingTitle }))
    expect(screen.getByRole('heading', { level: 1, name: renatoName })).toBeTruthy()
    await user.click(screen.getByRole('link', { name: 'Galeria de telas' }))
    await waitFor(() => expect(document.activeElement?.id).toBe('galeria'))
    const gallery = within(document.activeElement as HTMLElement)
    expect(gallery.getByRole('img', { name: /portfólio do professor Renato/i }).getAttribute('src')).toBe('/images/renato-rocha-home.webp')
    expect(gallery.getByRole('link', { name: /Abrir captura/ }).getAttribute('href')).toBe('/images/renato-rocha-home.webp')
    expect(screen.getByRole('link', { name: /Acessar site/ }).getAttribute('href')).toBe(renatoUrl)
  })

  it('abre a Barbearia Elite com o site correto e permite voltar à lista', async () => {
    const user = userEvent.setup()
    open()
    await user.click(screen.getByRole('link', { name: 'Ver projeto Barbearia Elite' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Barbearia Elite')
    expect(screen.getByRole('link', { name: /Acessar site/ }).getAttribute('href')).toBe('https://site-barbeiro-eight.vercel.app/')
    expect(screen.getByRole('link', { name: 'Ver outros projetos' }).getAttribute('href')).toBe('/#projetos')
    expect(document.querySelector('a[href*="github.com"]')).toBeNull()
  })

  it('apresenta a atuação em backend e os links do projeto Duo RP', async () => {
    const user = userEvent.setup()
    open()
    await user.click(screen.getByRole('link', { name: 'Ver projeto Duo RP' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Duo RP' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Minha atuação' })).toBeTruthy()
    expect(screen.getByText(/Atuei como desenvolvedor backend/)).toBeTruthy()
    expect(screen.getByRole('link', { name: /Acessar site/ }).getAttribute('href')).toBe('https://duorp.com.br/')
  })

  it('mantém o contexto do NeuroLab Digital no encerramento e retorna à lista', async () => {
    const user = userEvent.setup()
    open()
    await user.click(screen.getByRole('link', { name: 'Ver projeto NeuroLab Digital' }))
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('NeuroLab Digital')
    expect(screen.getByText('Projeto acadêmico publicado')).toBeTruthy()
    expect(screen.getByText(/As simulações não medem dopamina/)).toBeTruthy()
    expect(screen.getByRole('link', { name: /Acessar site/ }).getAttribute('href')).toBe('https://neurolab-digital.vercel.app/')
    expect(screen.queryByRole('link', { name: 'ALGORIX' })).toBeNull()
    await waitFor(() => expect(document.title).toContain('NeuroLab Digital'))
    await user.click(screen.getByRole('link', { name: 'Ver outros projetos' }))
    expect(screen.getAllByRole('article')).toHaveLength(5)
    await waitFor(() => expect(document.activeElement?.id).toBe('projetos'))
  })

  it('trata caminhos desconhecidos, inclusive projetos inexistentes', () => {
    open('/projetos/projeto-inexistente')
    expect(screen.getByRole('heading', { name: 'Página não encontrada' })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Voltar ao início' }).getAttribute('href')).toBe('/')
  })
})

describe('Acessibilidade estrutural', () => {
  for (const path of ['/', ...projects.map(project => '/projetos/' + project.slug), '/endereco-inexistente']) {
    it(`não apresenta violações detectáveis no DOM de ${path}`, async () => {
      const { container } = open(path)
      const result = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
      expect(result.violations.map(item => `${item.id}: ${item.description}`)).toEqual([])
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(container.querySelectorAll('a[href="#"]')).toHaveLength(0)
      expect(container.querySelectorAll('a[href*="github.com"]')).toHaveLength(0)
    })
  }
})
