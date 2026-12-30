import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navigation } from '../data/site'
import { Arrow } from './Icons'

export default function Header() {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const brand = useRef<HTMLAnchorElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDialogElement>(null)
  const closer = useRef<HTMLButtonElement>(null)
  const header = useRef<HTMLElement>(null)
  const isHome = location.pathname === '/'

  function openMenu() {
    const dialog = menu.current
    if (!dialog || dialog.open) return
    dialog.showModal()
    setOpen(true)
    closer.current?.focus({ preventScroll: true })
  }

  const closeMenu = useCallback((restoreTo: HTMLElement | null = toggle.current) => {
    const dialog = menu.current
    if (!dialog?.open) return
    dialog.close()
    setOpen(false)
    restoreTo?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (!open) return
    const mobile = window.matchMedia('(max-width: 900px)')
    function onViewportChange(event: MediaQueryListEvent) {
      if (!event.matches) closeMenu(brand.current)
    }
    mobile.addEventListener('change', onViewportChange)
    return () => mobile.removeEventListener('change', onViewportChange)
  }, [open, closeMenu])

  useEffect(() => { closeMenu() }, [location.key, closeMenu])

  useEffect(() => {
    if (!isHome) return
    const sections = [...navigation].reverse().map(({ id }) => document.getElementById(id))
    let frame = 0
    function updateActive() {
      const { clientHeight, scrollHeight } = document.documentElement
      const atBottom = window.scrollY > 0 && window.scrollY + clientHeight >= scrollHeight - 2
      const readingLine = (header.current?.offsetHeight ?? 0) + 24
      const current = atBottom ? sections[0] : sections.find(section => section && section.getBoundingClientRect().top <= readingLine)
      setActive(current?.id ?? 'inicio')
    }
    function onScroll() {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateActive)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isHome])

  function keepFocusInMenu(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'Tab') return
    const first = closer.current
    const last = event.currentTarget.querySelector<HTMLAnchorElement>('.mobile-navigation a:last-child')
    const boundary = event.shiftKey ? first : last
    if (document.activeElement !== boundary) return
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next?.focus()
  }

  function navigationLinks(mobile: boolean) {
    return navigation.map(({ id, label }) => (
      <Link
        key={id}
        to={'/#' + id}
        state={mobile ? { returnFocusToMenu: true } : undefined}
        className={id === 'contato' ? 'nav-contact' : undefined}
        aria-current={isHome && active === id ? 'location' : undefined}
        onClick={() => {
          setActive(id)
          if (mobile) closeMenu()
        }}
      >
        {label}{id === 'contato' && <Arrow />}
      </Link>
    ))
  }

  return <header className="site-header" ref={header}>
    <div className="container header-inner">
      <Link to="/#inicio" className="brand" ref={brand} aria-label="Henrique Rodrigues — início" onClick={() => setActive('inicio')}>
        <img src="/images/hr-monograma.png" alt="" width="32" height="32" />
        <span>Henrique Rodrigues</span>
      </Link>
      <button id="mobile-menu-toggle" className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-haspopup="dialog" aria-label="Abrir menu" ref={toggle} onClick={openMenu}>
        <span /><span /><span />
      </button>
      <nav id="main-navigation" className="main-navigation" aria-label="Navegação principal">
        {navigationLinks(false)}
      </nav>
    </div>
    <dialog
      id="mobile-menu"
      className="mobile-menu"
      aria-label="Menu de navegação"
      ref={menu}
      onClick={event => { if (event.target === event.currentTarget) closeMenu() }}
      onCancel={event => { event.preventDefault(); closeMenu() }}
      onKeyDown={keepFocusInMenu}
    >
      <div className="mobile-menu-panel">
        <div className="mobile-menu-heading">
          <span className="brand">
            <img src="/images/hr-monograma.png" alt="" width="32" height="32" />
            <span>Henrique Rodrigues</span>
          </span>
          <button className="menu-close" type="button" aria-label="Fechar menu" ref={closer} onClick={() => closeMenu()} />
        </div>
        <nav className="mobile-navigation" aria-label="Navegação principal">
          {navigationLinks(true)}
        </nav>
      </div>
    </dialog>
  </header>
}
