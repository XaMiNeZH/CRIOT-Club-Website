import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Join.css';

const perks = [
  'Explorez les dernières avancées en robotique et en IoT.',
  'Connectez-vous avec des professionnels du domaine.',
  'Participez à des ateliers et conférences exclusifs.',
  'Engagez-vous dans des projets stimulants et inspirants.',
  'Ouvrez des portes à de nouvelles opportunités.',
];

function Join() {
  const [isPending, setIsPending] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPending) return;
    const timer = setTimeout(() => navigate('/thank'), 2200);
    return () => clearTimeout(timer);
  }, [isPending, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsPending(true);
  };

  return (
    <section className="join">
      <div className="container join__grid">
        <div className="join__intro reveal">
          <span className="eyebrow">Rejoignez-nous</span>
          <h1 className="join__title">
            Devenez membre de <span className="gradient-text">CRiot FSBM</span>
          </h1>
          <p className="join__lead">
            Nous accueillons avec enthousiasme les esprits passionnés. Venez apprendre,
            construire et faire la différence avec nous !
          </p>
          <ul className="join__perks">
            {perks.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div className="card join__formcard reveal">
          <h2>Formulaire d'adhésion</h2>
          <p className="join__formlead">Remplissez vos informations, nous vous recontacterons vite.</p>
          <form onSubmit={handleSubmit} className="join__form">
            <div className="join__field">
              <label>Nom complet</label>
              <input type="text" name="name" placeholder="ex. Sara Alaoui" required />
            </div>
            <div className="join__field">
              <label>Adresse e-mail</label>
              <input type="email" name="email" placeholder="vous@exemple.com" required />
            </div>
            <div className="join__row">
              <div className="join__field">
                <label>Filière</label>
                <select name="major" required defaultValue="">
                  <option value="" disabled>Choisir…</option>
                  <option value="MIP">MIP</option>
                  <option value="PC">PC</option>
                  <option value="BCG">BCG</option>
                  <option value="IA">IA</option>
                </select>
              </div>
              <div className="join__field">
                <label>Semestre</label>
                <select name="semesters" required defaultValue="">
                  <option value="" disabled>Choisir…</option>
                  <option>S1</option><option>S2</option><option>S3</option>
                  <option>S4</option><option>S5</option><option>S6</option>
                </select>
              </div>
            </div>
            <div className="join__field">
              <label>Pourquoi nous rejoindre ?</label>
              <textarea name="message" rows="4" placeholder="Parlez-nous de votre motivation…" required />
            </div>
            <button type="submit" className="btn btn-primary join__submit" disabled={isPending}>
              {isPending ? 'Envoi en cours…' : 'Soumettre ma candidature'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Join;
