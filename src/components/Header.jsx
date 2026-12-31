import { profile } from '../data/portfolioData';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header">
      <div className="container">
        <div className="site-header__bar">
          <a className="site-header__brand" href="#inicio" aria-label="Inicio">
            <span className="site-header__monogram" aria-hidden="true">
              {profile.monogram}
            </span>
            <span className="site-header__brand-name">{profile.shortName}</span>
          </a>

          <nav className="site-header__nav" aria-label="Navegación principal">
            <a className="site-header__link" href="#proyectos">
              Proyectos
            </a>
            <a className="site-header__link" href="#stack">
              Stack
            </a>
            <a className="site-header__link" href="#sobre-mi">
              Sobre mí
            </a>
            <a className="site-header__link site-header__link--accent" href="#contacto">
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
