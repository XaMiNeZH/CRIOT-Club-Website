import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const values = [
  { icon: '🧠', title: 'Intelligence Artificielle', text: "Nos robots apprennent et s'adaptent pour répondre aux besoins uniques de chaque utilisateur." },
  { icon: '⚙️', title: 'Ingénierie de pointe', text: "Chaque détail est conçu avec précision pour garantir des performances exceptionnelles." },
  { icon: '🌱', title: 'Durabilité', text: "Nous créons des solutions écologiques qui respectent la planète tout en innovant." },
];

const timeline = [
  { year: '2021', title: 'Naissance du club', text: "Fondé au département de physique par le Pr. Mohamed Talea, responsable du laboratoire TI." },
  { year: '2022', title: 'Premiers ateliers', text: "Lancement de nos formations pratiques en robotique et électronique pour débutants." },
  { year: '2023', title: 'Projets collaboratifs', text: "Développement de prototypes IoT et participation à des événements technologiques." },
  { year: '2024+', title: 'Vers les compétitions', text: "Préparation de nos membres aux challenges de robotique nationaux et internationaux." },
];

function About() {
  return (
    <>
      <section className="about-hero">
        <div className="container reveal">
          <span className="eyebrow">À propos de CRiot FSBM</span>
          <h1 className="about-hero__title">
            Une communauté née d'une <span className="gradient-text">passion partagée</span>
          </h1>
          <p className="about-hero__lead">
            Fondée en <strong>2021</strong> au sein du département de physique par le
            Professeur <strong>Mohamed Talea</strong>, responsable du laboratoire TI,
            notre communauté rassemble les esprits curieux autour de la robotique et de
            l'Internet des Objets.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="about-mission">
          <div className="about-mission__card card reveal">
            <h3>Notre mission</h3>
            <p>
              Créer une communauté dédiée à l'innovation technologique, réunissant des
              étudiants passionnés par la robotique avancée et l'intelligence artificielle.
            </p>
          </div>
          <div className="about-mission__card card reveal">
            <h3>Notre vision</h3>
            <p>
              Inspirer, innover et développer des compétences techniques grâce à des
              ateliers pratiques, des projets collaboratifs et des compétitions, tout en
              préparant nos membres aux défis des industries technologiques.
            </p>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Nos valeurs</span>
          <h2 className="section-title">Ce qui nous anime</h2>
        </div>
        <div className="about-values">
          {values.map((v) => (
            <div key={v.title} className="card about-value reveal">
              <div className="about-value__icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Notre parcours</span>
          <h2 className="section-title">L'histoire de CRiot</h2>
        </div>
        <div className="timeline">
          {timeline.map((t) => (
            <div key={t.year} className="timeline__item reveal">
              <div className="timeline__dot" />
              <div className="timeline__year gradient-text">{t.year}</div>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="cta reveal">
          <h2 className="cta__title">Envie de faire partie de l'aventure ?</h2>
          <p className="cta__lead">Découvrez nos membres ou rejoignez-nous dès maintenant.</p>
          <div className="hero__actions" style={{ justifyContent: 'center' }}>
            <Link to="/members" className="btn btn-ghost">Voir les membres</Link>
            <Link to="/join" className="btn btn-primary">Rejoindre le club</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
