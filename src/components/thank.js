import React from 'react';
import { Link } from 'react-router-dom';
import './Thank.css';

function Thank() {
  return (
    <section className="thank">
      <div className="thank__card reveal">
        <div className="thank__check">✓</div>
        <h1>Merci&nbsp;!</h1>
        <p>
          Votre candidature a été soumise avec succès. Notre équipe vous contactera
          très bientôt. À très vite à CRiot FSBM&nbsp;!
        </p>
        <div className="thank__actions">
          <Link to="/" className="btn btn-primary">Retour à l'accueil</Link>
          <Link to="/activities" className="btn btn-ghost">Voir nos activités</Link>
        </div>
      </div>
    </section>
  );
}

export default Thank;
