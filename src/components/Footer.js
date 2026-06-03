import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const socials = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/club-robotique-et-iot-fsbm-0b692623a',
    icon: (
      <path d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM0 8h5v16H0V8Zm7.5 0h4.8v2.2h.07c.67-1.2 2.3-2.46 4.73-2.46C22.1 7.74 24 10.1 24 14.6V24h-5v-8.4c0-2-.04-4.6-2.8-4.6-2.8 0-3.23 2.18-3.23 4.45V24h-5V8Z" />
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/criot.fsbm',
    icon: (
      <path d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.58 2.2 15.2 2.2 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.21 8.8 2.2 12 2.2Zm0 1.8c-3.15 0-3.5.01-4.74.07-.9.04-1.38.19-1.7.32-.43.16-.74.36-1.06.68-.32.32-.52.63-.68 1.06-.13.32-.28.8-.32 1.7C3.21 8.5 3.2 8.85 3.2 12s.01 3.5.07 4.74c.04.9.19 1.38.32 1.7.16.43.36.74.68 1.06.32.32.63.52 1.06.68.32.13.8.28 1.7.32 1.24.06 1.59.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.38-.19 1.7-.32.43-.16.74-.36 1.06-.68.32-.32.52-.63.68-1.06.13-.32.28-.8.32-1.7.06-1.24.07-1.59.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.38-.32-1.7a2.85 2.85 0 0 0-.68-1.06 2.85 2.85 0 0 0-1.06-.68c-.32-.13-.8-.28-1.7-.32C15.5 4.01 15.15 4 12 4Zm0 3.06A4.94 4.94 0 1 1 12 17a4.94 4.94 0 0 1 0-9.88Zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28Zm5.13-.9a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z" />
    ),
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/19eN3zqAho/',
    icon: (
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.69.24 2.69.24v2.97h-1.52c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07Z" />
    ),
  },
];

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo-row">
            <img src="/pics/pics/logooo.png" alt="CRiot FSBM" />
            <span className="footer__name">CRiot<span className="gradient-text"> FSBM</span></span>
          </div>
          <p className="footer__tag">
            Club de Robotique &amp; IoT de la Faculté des Sciences Ben M'Sik.
            Innover, apprendre et construire l'avenir, ensemble.
          </p>
          <div className="footer__socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="footer__social">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">{s.icon}</svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer__col">
          <h4>Navigation</h4>
          <Link to="/">Accueil</Link>
          <Link to="/about">À propos</Link>
          <Link to="/members">Membres</Link>
          <Link to="/activities">Activités</Link>
        </div>

        <div className="footer__col">
          <h4>Rejoindre</h4>
          <Link to="/join">Devenir membre</Link>
          <a href="mailto:criot.fsbm@gmail.com">Nous écrire</a>
          <span className="footer__muted">FSBM, Casablanca</span>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} CRiot FSBM — Tous droits réservés.</p>
        <p>Conçu avec passion par le club.</p>
      </div>
    </footer>
  );
}

export default Footer;
