import { profile } from '../data/portfolioData';
import StatusBadge from './StatusBadge';
import { DownloadIcon, MailIcon, TerminalIcon, ArrowUpRightIcon } from './Icons';
import './HeroCard.css';

export default function HeroCard() {
  return (
    <section
      id="inicio"
      className="bento-card bento-animate hero-card"
      aria-labelledby="hero-title"
    >
      <div className="hero-card__top">
        <StatusBadge label={profile.availability} href="#contacto" />
        <span className="hero-card__location">
          <TerminalIcon size="xs" />
          <span>{profile.location} · Remoto / Freelance</span>
        </span>
      </div>

      <div className="hero-card__content">
        <h1 id="hero-title" className="hero-card__title">
          {profile.shortName}
          <span className="hero-card__fullname">{profile.fullName}</span>
        </h1>

        <p className="hero-card__role">
          <span>{profile.role}</span>
          <span className="hero-card__role-sep" aria-hidden="true">
            |
          </span>
          <span className="hero-card__academic">{profile.academicRole}</span>
        </p>

        <p className="hero-card__value">{profile.valueProposition}</p>

        <div className="hero-card__actions">
          <a className="btn btn--primary" href="#contacto">
            <span>Disponible para proyectos</span>
            <ArrowUpRightIcon size="sm" />
          </a>

          <a
            className="btn btn--secondary"
            href={profile.cvPath}
            download
            title="Reemplaza [EDITAR: ruta_cv.pdf] en src/data/portfolioData.js"
          >
            <DownloadIcon size="sm" />
            <span>Descargar CV</span>
          </a>

          <a className="btn btn--ghost" href="#contacto">
            <MailIcon size="sm" />
            <span>Contacto rápido</span>
          </a>
        </div>
      </div>

      <div className="hero-card__metrics" aria-label="Resumen técnico">
        <div className="hero-card__metric">
          <span className="hero-card__metric-value">5</span>
          <span className="hero-card__metric-label">Proyectos destacados</span>
        </div>
        <div className="hero-card__metric">
          <span className="hero-card__metric-value">Full-Stack</span>
          <span className="hero-card__metric-label">Web, APIs &amp; Datos</span>
        </div>
        <div className="hero-card__metric">
          <span className="hero-card__metric-value">UNAL</span>
          <span className="hero-card__metric-label">Comp. &amp; Matemáticas</span>
        </div>
      </div>
    </section>
  );
}
