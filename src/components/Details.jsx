import React, { useState } from 'react';
import { Info } from './Info'; // Assure-toi que ./Info.js ou ./Info.jsx existe et exporte bien "Info"

const Details = (props) => {
  const { id, profession, age, actif } = props;
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);

  function handleCarriereProfClick(e, id) {
    e.preventDefault();
    const champ = Info.find((champion) => champion.Id === id); // Vérifie si c’est bien "Id" ou "id" dans ton tableau Info
    if (champ) {
      const wikipediaURL = `https://fr.wikipedia.org/wiki/${encodeURIComponent(champ.nom)}`;
      window.open(wikipediaURL, '_blank');
    } else {
      console.error("Aucun champion trouvé avec cet ID :", id);
    }
  }

  return (
    <div>
      <button
        onClick={() => setIsDetailsVisible(!isDetailsVisible)}
        className="btn btn-secondary mb-3"
      >
        {isDetailsVisible ? "Cacher les détails" : "Afficher les détails"}
      </button>

      {isDetailsVisible && (
        <div className="card-body text-center">
          <table className="table table-bordered text-start mt-3">
            <tbody>
              <tr>
                <td><strong>Profession :</strong> {profession}</td>
              </tr>
              <tr>
                <td><strong>Âge :</strong> {age}</td>
              </tr>
              <tr>
                <td><strong>Encore actif :</strong> {actif ? "Oui" : "Non"}</td>
              </tr>
            </tbody>
          </table>

          <div className="d-grid gap-2 mt-3">
            <a href="#" className="btn btn-primary">Biographie</a>
            <a
              href="#"
              className="btn btn-primary"
              role="button"
              onClick={(e) => handleCarriereProfClick(e, id)}
            >
              Carrière professionnelle
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Details;
