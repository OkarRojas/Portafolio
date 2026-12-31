import { techStack } from '../data/portfolioData';
import './StackCard.css';

export default function StackCard() {
  return (
    <section
      id="stack"
      className="bento-card bento-animate stack-card"
      aria-labelledby="stack-title"
    >
      <div className="stack-card__header">
        <span className="eyebrow">Stack tecnológico</span>
        <h2 id="stack-title" className="stack-card__title">
          Herramientas con las que construyo
        </h2>
        <p className="stack-card__subtitle">
          Tecnologías organizadas por capa para desarrollo web, APIs y datos.
        </p>
      </div>

      <div className="stack-card__grid">
        {techStack.map((group) => (
          <div key={group.id} className="stack-card__group">
            <h3 className="stack-card__group-title">{group.category}</h3>
            <ul className="stack-card__list">
              {group.items.map((tech) => (
                <li key={tech} className="stack-card__item">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
