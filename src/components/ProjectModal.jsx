import { useEffect } from 'react';
import { CloseIcon, GithubIcon, ExternalLinkIcon } from './Icons';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.classList.add('modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.classList.remove('modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={handleBackdropClick}
    >
      <div className="modal-panel">
        <div className="modal-panel__header">
          <div className="modal-panel__heading-group">
            <span className="modal-panel__category">
              {project.index} · {project.category}
            </span>
            <h2 id="modal-project-title" className="modal-panel__title">
              {project.title}
            </h2>
            <p className="modal-panel__subtitle">{project.subtitle}</p>
          </div>

          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Cerrar detalle del proyecto"
          >
            <CloseIcon size="md" />
          </button>
        </div>

        <div className="modal-panel__grid">
          <div className="modal-panel__section">
            <h3 className="modal-panel__label">Problema resuelto</h3>
            <p className="modal-panel__text">{project.problem}</p>
          </div>

          <div className="modal-panel__section">
            <h3 className="modal-panel__label">Enfoque y solución</h3>
            <p className="modal-panel__text">{project.solution}</p>
          </div>
        </div>

        <div className="modal-panel__section">
          <h3 className="modal-panel__label">Aspectos clave</h3>
          <ul className="modal-panel__highlights">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="modal-panel__highlight-item">
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-panel__section">
          <h3 className="modal-panel__label">Stack tecnológico</h3>
          <div className="modal-panel__stack">
            {project.stack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-panel__actions">
          <a
            className="btn btn--primary"
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
          >
            <GithubIcon size="sm" />
            <span>Ver en GitHub</span>
          </a>

          {project.demoUrl && (
            <a
              className="btn btn--secondary"
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLinkIcon size="sm" />
              <span>Demo en vivo</span>
            </a>
          )}

          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cerrar
          </button>
        </div>

        <p className="modal-panel__placeholder-note">
          Enlaces configurables en src/data/portfolioData.js
        </p>
      </div>
    </div>
  );
}
