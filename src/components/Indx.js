import React from 'react';
import { Link } from 'react-router-dom';
import './Indx.css';

const stats = [
  { value: '2021', label: 'Année de création' },
  { value: '17+', label: 'Membres du bureau' },
  { value: '10+', label: 'Ateliers & formations' },
  { value: '∞', label: 'Idées en construction' },
];

const offers = [
  { icon: '🤖', title: 'Robotique pratique', text: "Concevez, assemblez et programmez des robots autonomes lors de nos sessions hands-on." },
  { icon: '🌐', title: 'Internet des Objets', text: "Explorez les capteurs, les microcontrôleurs et les systèmes connectés du monde réel." },
  { icon: '🏆', title: 'Compétitions', text: "Représentez la FSBM dans des challenges nationaux et internationaux de robotique." },
  { icon: '🤝', title: 'Réseautage', text: "Rencontrez des professionnels, des chercheurs et des passionnés de technologie." },
];

const pillars = [
  { tag: 'À propos', title: 'Une communauté curieuse', text: "Une équipe d'étudiants de la FSBM réunis par la passion de la robotique et de l'IoT, repoussant les limites du possible." },
  { tag: 'Membres', title: 'Des profils variés', text: "Nos membres viennent d'horizons académiques divers, unis par l'envie de créer et de résoudre des problèmes concrets." },
  { tag: 'Projets', title: 'Du concept au prototype', text: "Des véhicules autonomes aux systèmes domotiques connectés, nous transformons les idées en réalisations tangibles." },
  { tag: 'Rejoindre', title: 'Votre aventure commence', text: "Prêt à construire et à apprendre ? Rejoignez CRiot FSBM et faites votre premier pas vers la robotique." },
];

function Home() {
  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero__grid container">
          <div className="hero__content reveal">
            <span className="eyebrow">⚡ Club de Robotique &amp; IoT — FSBM</span>
            <h1 className="hero__title">
              Construisez le <span className="gradient-text">futur</span>,
              <br /> un robot à la fois.
            </h1>
            <p className="hero__lead">
              CRiot FSBM autonomise les étudiants grâce à une expérience concrète en
              robotique et en IoT. Innovez, apprenez et créez des projets de pointe
              au sein d'une communauté passionnée.
            </p>
            <div className="hero__actions">
              <Link to="/join" className="btn btn-primary">Rejoindre le club →</Link>
              <Link to="/activities" className="btn btn-ghost">Voir nos activités</Link>
            </div>
            <div className="hero__chips">
              <span>Ateliers</span><span>Formations</span><span>Projets</span><span>Compétitions</span>
            </div>
          </div>

          <div className="hero__visual reveal">
            <div className="hero__orb" />
            <div className="hero__ring" />
            <img src="/pics/pics/robot.png" alt="Robot CRiot" className="hero__robot" />
          </div>
        </div>
      </section>

      {/* ---------------- STATS ---------------- */}
      <section className="container">
        <div className="stats reveal">
          {stats.map((s) => (
            <div key={s.label} className="stats__item">
              <div className="stats__value gradient-text">{s.value}</div>
              <div className="stats__label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- MISSION ---------------- */}
      <section className="section container">
        <div className="mission reveal">
          <span className="eyebrow">Notre mission</span>
          <h2 className="section-title">
            Faire progresser la <span className="gradient-text">robotique</span> et l'IoT
            par l'apprentissage pratique.
          </h2>
          <p className="section-lead" style={{ maxWidth: 760 }}>
            Nous nous concentrons sur la conception et la programmation de robots
            autonomes tout en participant à des compétitions. Notre objectif : connecter
            les étudiants aux dernières avancées de la robotique et de l'Internet des objets.
          </p>
        </div>
      </section>

      {/* ---------------- OFFERS ---------------- */}
      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Ce que nous offrons</span>
          <h2 className="section-title">Pourquoi nous rejoindre ?</h2>
        </div>
        <div className="offers">
          {offers.map((o) => (
            <div key={o.title} className="card offer reveal">
              <div className="offer__icon">{o.icon}</div>
              <h3>{o.title}</h3>
              <p>{o.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- COLLAB ---------------- */}
      <section className="section container">
        <div className="collab">
          <div className="collab__media reveal">
            <img src="/pics/pics/hand3.png" alt="Collaboration en équipe" />
          </div>
          <div className="collab__text reveal">
            <span className="eyebrow">Esprit d'équipe</span>
            <h2 className="section-title">Apprendre ensemble, créer ensemble</h2>
            <ul className="collab__list">
              <li>Expérience pratique en robotique et en IoT.</li>
              <li>Participation à des compétitions passionnantes.</li>
              <li>Opportunités de réseautage avec des professionnels.</li>
              <li>Accès à des ateliers et des séminaires exclusifs.</li>
            </ul>
            <Link to="/join" className="btn btn-primary">Devenir membre</Link>
          </div>
        </div>
      </section>

      {/* ---------------- PILLARS ---------------- */}
      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Découvrez-nous</span>
          <h2 className="section-title">Tout ce qui fait CRiot</h2>
        </div>
        <div className="pillars">
          {pillars.map((p) => (
            <div key={p.title} className="card pillar reveal">
              <span className="pillar__tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="section container">
        <div className="cta reveal">
          <h2 className="cta__title">Prêt à construire l'avenir avec nous ?</h2>
          <p className="cta__lead">
            Rejoignez une communauté d'étudiants passionnés et donnez vie à vos idées.
          </p>
          <Link to="/join" className="btn btn-primary cta__btn">Rejoindre CRiot FSBM →</Link>
        </div>
      </section>
    </>
  );
}

export default Home;
