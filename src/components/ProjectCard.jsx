import {
  ArrowUpRightIcon,
  ShoppingBagIcon,
  MessageSquareIcon,
  DatabaseIcon,
  MicIcon,
  GamepadIcon,
} from './Icons';
import './ProjectCard.css';

function ProjectIcon({ accent }) {
  switch (accent) {
    case 'commerce':
      return <ShoppingBagIcon size="md" />;
    case 'messaging':
      return <MessageSquareIcon size="md" />;
    case 'database':
      return <DatabaseIcon size="md" />;
    case 'ai':
      return <MicIcon size="md" />;
    case 'gaming':
      return <GamepadIcon size="md" />;
    default:
      return <DatabaseIcon size="md" />;
  }
}

export default function ProjectCard({ project, onSelect }) {
  const cardClasses = [
    'bento-card',
    'bento-animate',
    'project-card',
    `project-card--${project.gridSpan}`,
    `project-card--${project.accent}`,
  ].join(' ');

  return (
    <button
      type="button"
      className={cardClasses}
      onClick={() => onSelect(project)}
      aria-label={`Ver detalles de ${project.title}`}
    >
      <div className="project-card__top">
        <div className="project-card__meta">
          <span className="project-card__icon-box" aria-hidden="true">
            <ProjectIcon accent={project.accent} />
          </span>
          <span className="project-card__index">{project.index}</span>
        </div>
        <span className="project-card__badge">{project.featuredTag}</span>
      </div>

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>
      </div>

      <div className="project-card__footer">
        <div className="project-card__tags">
          {project.stack.map((item) => (
            <span key={item} className="tech-tag">
              {item}
            </span>
          ))}
        </div>

        <span className="project-card__cta">
          <span>Ver detalle</span>
          <ArrowUpRightIcon size="xs" />
        </span>
      </div>
    </button>
  );
}
