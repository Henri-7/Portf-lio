import { Arrow } from './Icons'
import { site } from '../data/site'

export default function Footer() {
  return <footer className="site-footer">
    <div className="container footer-inner">
      <small>{site.name}</small>
      <a className="back-top" href="#main">Voltar ao topo<Arrow direction="up" /></a>
    </div>
  </footer>
}
