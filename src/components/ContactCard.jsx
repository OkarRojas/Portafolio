import { useState, useRef, useEffect } from 'react';
import { profile } from '../data/portfolioData';
import {
  MailIcon,
  CopyIcon,
  CheckIcon,
  GithubIcon,
  LinkedinIcon,
  BriefcaseIcon,
  ArrowUpRightIcon,
} from './Icons';
import './ContactCard.css';

function SocialIcon({ id }) {
  switch (id) {
    case 'github':
      return <GithubIcon size="sm" />;
    case 'linkedin':
      return <LinkedinIcon size="sm" />;
    case 'workana':
      return <BriefcaseIcon size="sm" />;
    default:
      return <ArrowUpRightIcon size="sm" />;
  }
}

export default function ContactCard() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.setAttribute('readonly', '');
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  return (
    <section
      id="contacto"
      className="bento-card bento-animate contact-card"
      aria-labelledby="contact-title"
    >
      <div className="contact-card__header">
        <span className="eyebrow">Contacto</span>
        <h2 id="contact-title" className="contact-card__title">
          Construyamos tu próximo proyecto
        </h2>
        <p className="contact-card__subtitle">
          Disponible para desarrollo freelance, APIs, automatizaciones y oportunidades de software.
        </p>
      </div>

      <div className="contact-card__email-box">
        <div className="contact-card__email-info">
          <span className="contact-card__email-icon" aria-hidden="true">
            <MailIcon size="sm" />
          </span>
          <div className="contact-card__email-text">
            <span className="contact-card__email-label">Correo</span>
            <span className="contact-card__email-value">{profile.email}</span>
          </div>
        </div>

        <button
          type="button"
          className={
            copied
              ? 'contact-card__copy-btn contact-card__copy-btn--copied'
              : 'contact-card__copy-btn'
          }
          onClick={handleCopyEmail}
          aria-live="polite"
        >
          {copied ? <CheckIcon size="xs" /> : <CopyIcon size="xs" />}
          <span>{copied ? '¡Copiado!' : 'Copiar correo'}</span>
        </button>
      </div>

      <ul className="contact-card__links">
        {profile.socials.map((social) => (
          <li key={social.id}>
            <a
              className="contact-card__link"
              href={social.url}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-card__link-left">
                <span className="contact-card__link-icon" aria-hidden="true">
                  <SocialIcon id={social.id} />
                </span>
                <span className="contact-card__link-text">
                  <span className="contact-card__link-label">{social.label}</span>
                  <span className="contact-card__link-desc">{social.handle}</span>
                </span>
              </span>
              <ArrowUpRightIcon size="sm" className="contact-card__link-arrow" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
