import { profile } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__inner">
          <p>
            © {currentYear} <span className="site-footer__accent">{profile.fullName}</span>
          </p>
          <p>Hecho con React, Vite y CSS puro</p>
        </div>
      </div>
    </footer>
  );
}
