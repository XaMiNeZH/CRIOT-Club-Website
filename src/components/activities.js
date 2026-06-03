import React from 'react';
import { Link } from 'react-router-dom';
import './Activities.css';

const EVT = '/pics/pictures/events and formations';

const programs = [
  { icon: '🛠️', title: 'Ateliers de découverte', text: "Des ateliers ludiques et interactifs pour initier les débutants aux bases de la robotique, de la programmation et de l'électronique." },
  { icon: '👥', title: 'Projets collaboratifs', text: "Travaillez en équipe sur des projets concrets, renforçant l'esprit d'équipe et les compétences en gestion de projet." },
  { icon: '🎓', title: 'Formations spécialisées', text: "Des formations structurées pour acquérir une compréhension approfondie des technologies IoT et robotiques." },
  { icon: '🏭', title: "Visites d'entreprises", text: "Des visites de sites industriels et de centres de recherche pour découvrir les applications concrètes de la robotique." },
];

const events = [
  { img: `${EVT}/formation1.jpg`, tag: 'Formation', title: 'Initiation à la robotique', desc: "Les fondamentaux de l'électronique et de la programmation embarquée." },
  { img: `${EVT}/formation2.jpg`, tag: 'Formation', title: 'Capteurs & IoT', desc: "Manipulez des capteurs réels et construisez des objets connectés." },
  { img: `${EVT}/evenement1.jpg`, tag: 'Évènement', title: "InnovBots : l'avenir de la robotique", desc: "Une journée dédiée à la démonstration de projets et à l'innovation." },
  { img: `${EVT}/evenement2.jpg`, tag: 'Évènement', title: 'Rencontre & networking', desc: "Échanges avec des professionnels et passionnés du domaine." },
  { img: `${EVT}/session1.jpg`, tag: 'Session', title: 'Session pratique en équipe', desc: "Construction collaborative autour d'un défi technique." },
  { img: `${EVT}/formation3.jpg`, tag: 'Formation', title: 'Programmation avancée', desc: "Algorithmes de contrôle et automatisation des robots." },
];

function Activities() {
  return (
    <>
      <section className="act-hero">
        <div className="container reveal">
          <span className="eyebrow">Nos activités</span>
          <h1 className="act-hero__title">
            Participez à la <span className="gradient-text">vie du club</span>
          </h1>
          <p className="act-hero__lead">
            Ateliers, formations, projets et événements : il y a toujours quelque chose
            à apprendre et à construire à CRiot FSBM.
          </p>
        </div>
      </section>

      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Nos programmes</span>
          <h2 className="section-title">Ce que vous pouvez faire</h2>
        </div>
        <div className="act-programs">
          {programs.map((p) => (
            <div key={p.title} className="card act-program reveal">
              <div className="act-program__icon">{p.icon}</div>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="reveal" style={{ marginBottom: 44 }}>
          <span className="eyebrow">Évènements &amp; formations</span>
          <h2 className="section-title">Nos temps forts</h2>
          <p className="section-lead">Un aperçu des activités passées et à venir du club.</p>
        </div>
        <div className="act-events">
          {events.map((e) => (
            <article key={e.title} className="card act-event reveal">
              <div className="act-event__media">
                <img src={encodeURI(e.img)} alt={e.title} loading="lazy" />
                <span className="act-event__tag">{e.tag}</span>
              </div>
              <div className="act-event__body">
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section container">
        <div className="cta reveal">
          <h2 className="cta__title">Ne manquez aucun évènement</h2>
          <p className="cta__lead">Rejoignez le club pour recevoir nos invitations et participer à nos sessions.</p>
          <Link to="/join" className="btn btn-primary cta__btn">Rejoindre maintenant →</Link>
        </div>
      </section>
    </>
  );
}

export default Activities;
