import { projects } from '../data/portfolioData';
import HeroCard from './HeroCard';
import AboutCard from './AboutCard';
import ProjectCard from './ProjectCard';
import StackCard from './StackCard';
import ContactCard from './ContactCard';
import './BentoGrid.css';

export default function BentoGrid({ onSelectProject }) {
  return (
    <main className="bento-section">
      <div className="container">
        <div className="bento-grid">
          <HeroCard />
          <AboutCard />

          <div id="proyectos" className="bento-divider">
            <div>
              <span className="eyebrow">Portafolio seleccionado</span>
              <h2 className="bento-divider__title">Proyectos destacados</h2>
            </div>
            <p className="bento-divider__hint">
              Haz clic en cualquier tarjeta para ver el detalle técnico
            </p>
          </div>

          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}

          <StackCard />
          <ContactCard />
        </div>
      </div>
    </main>
  );
}
