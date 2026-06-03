import React, { useState, useEffect } from 'react';
import './Members.css';

const membersData = [
  { name: 'Bouchra BOUGA', role: 'Présidente', image: '/pics/pics/bouchra-bouga.png', bio: "Leader passionnée, Bouchra dirige notre club avec engagement et vision." },
  { name: 'Abdessamad MORAD', role: 'Vice-président', image: '/pics/pics/abdessamad-morad.png', bio: "Toujours prêt à soutenir l'équipe, il apporte rigueur et enthousiasme." },
  { name: 'Latifa MOUJAHID', role: "Cellule d'évènement", image: '/pics/pics/latifa-moujahid.png', bio: "Latifa est le moteur de nos événements les plus réussis." },
  { name: 'Aziza NASYF', role: "Cellule d'évènement", image: '/pics/pics/aziza.nasyf.png', bio: "Créative et organisée, Aziza rend chaque événement mémorable." },
  { name: 'Soufiane ARYBOU', role: 'Trésorier', image: '/pics/pics/soufiane-arybou.png', bio: "Soufiane gère les finances du club avec transparence et efficacité." },
  { name: 'Myriem BENHADDOU', role: 'Secrétaire centrale', image: '/pics/pics/myriem-benhaddou.png', bio: "Organisée et minutieuse, Myriem assure la bonne circulation des informations." },
  { name: 'EL HANSALI AYMAN', role: 'Responsable de matériel', image: '/pics/pics/ayman-elhansali.png', bio: "Ayman veille à ce que tout le matériel soit toujours prêt à l'emploi." },
  { name: 'Boutaina SOULTANA', role: 'Responsable de media', image: '/pics/pics/boutaina-soultana.png', bio: "Boutaina gère avec talent notre image sur les réseaux sociaux." },
  { name: 'Nouhaila KHACHTAOUI', role: 'Secrétaire générale', image: '/pics/pics/nouhaila-khachtaoui.png', bio: "Nouhaila assure la coordination générale du bureau avec brio." },
  { name: 'Hartal SANAA', role: 'Responsable de communication', image: '/pics/pics/sanaa-hartal.png', bio: "Sanaa est notre lien avec le monde extérieur." },
  { name: 'El Haouzi SALMA', role: 'Responsable de communication', image: '/pics/pics/salma-elhaouzi.png', bio: "Salma contribue activement à la communication du club." },
  { name: 'Walid RACHID', role: 'Responsable du matériel', image: '/pics/pics/walid-rachid.png', bio: "Walid veille au bon fonctionnement de notre matériel." },
  { name: 'Metahi IMAD', role: 'Cellule des évènements', image: '/pics/pics/imad-metahi.png', bio: "Imad participe activement à l'organisation des événements." },
  { name: 'Aymen ABID', role: 'Cellule des événements', image: '/pics/pics/aymen-abid.png', bio: "Aymen apporte dynamisme et idées nouvelles à nos projets." },
  { name: 'Mounir BOUGUI', role: 'Designer', image: '/pics/pics/mounir-bougui.png', bio: "Mounir donne vie à nos idées à travers ses designs." },
  { name: 'Nait ILYAS', role: 'Responsable RSE', image: '/pics/pics/ilyas-nait.png', bio: "Ilyas est en charge de nos engagements en responsabilité sociale." },
  { name: 'Chtaini YASSINE', role: 'Designer', image: '/pics/pics/yassine-chtaini.png', bio: "Yassine sublime notre communication avec ses créations visuelles." },
];

function Members() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelected(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <section className="members-hero">
        <div className="container reveal">
          <span className="eyebrow">Notre équipe</span>
          <h1 className="members-hero__title">
            Les membres du <span className="gradient-text">bureau</span>
          </h1>
          <p className="members-hero__lead">
            Une équipe dévouée qui fait vivre CRiot FSBM au quotidien. Cliquez sur un
            membre pour en savoir plus.
          </p>
        </div>
      </section>

      <section className="section-sm container">
        <div className="members-grid">
          {membersData.map((m, i) => (
            <button
              key={i}
              className="card member-card reveal"
              onClick={() => setSelected(m)}
              aria-label={`Voir ${m.name}`}
            >
              <div className="member-card__photo">
                <img src={m.image} alt={m.name} loading="lazy" />
              </div>
              <div className="member-card__name">{m.name}</div>
              <div className="member-card__role">{m.role}</div>
            </button>
          ))}
        </div>
      </section>

      {selected && (
        <div className="member-modal" onClick={() => setSelected(null)}>
          <div className="member-modal__box" onClick={(e) => e.stopPropagation()}>
            <button className="member-modal__close" onClick={() => setSelected(null)} aria-label="Fermer">×</button>
            <div className="member-modal__photo">
              <img src={selected.image} alt={selected.name} />
            </div>
            <h2>{selected.name}</h2>
            <span className="member-modal__role">{selected.role}</span>
            <p>{selected.bio}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Members;
