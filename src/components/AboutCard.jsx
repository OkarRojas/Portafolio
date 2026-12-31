import { profile } from '../data/portfolioData';
import { GraduationCapIcon, GlobeIcon } from './Icons';
import './AboutCard.css';

export default function AboutCard() {
  return (
    <section
      id="sobre-mi"
      className="bento-card bento-animate about-card"
      aria-labelledby="about-title"
    >
      <div className="about-card__header">
        <span className="eyebrow">Sobre mí</span>
        <h2 id="about-title" className="about-card__title">
          Rigor matemático, software real
        </h2>
        <p className="about-card__text">{profile.aboutSummary}</p>
      </div>

      <div className="about-card__sections">
        <div className="about-card__box">
          <div className="about-card__box-head">
            <GraduationCapIcon size="xs" />
            <span>Formación</span>
          </div>
          <p className="about-card__degree">{profile.education.degree}</p>
          <p className="about-card__institution">{profile.education.institution}</p>
        </div>

        <div className="about-card__box">
          <div className="about-card__box-head">
            <GlobeIcon size="xs" />
            <span>Idiomas</span>
          </div>
          <ul className="about-card__languages">
            {profile.languages.map((lang) => (
              <li key={lang.name} className="about-card__lang-item">
                <span>{lang.name}</span>
                <span className="about-card__lang-level">({lang.level})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
