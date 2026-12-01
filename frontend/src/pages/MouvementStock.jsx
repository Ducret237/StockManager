import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./MouvementStock.css";

function MouvementStock() {
  const [mouvements, setMouvements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function chargerMouvements() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("mouvements/");

        setMouvements(response.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des mouvements :",
          error
        );

        setError(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    chargerMouvements();
  }, []);

  function afficherType(type) {
    if (type === "ENTREE") {
      return "Entrée";
    }

    if (type === "SORTIE") {
      return "Sortie";
    }

    return type;
  }

  function getTypeClass(type) {
    if (type === "ENTREE") {
      return "mouvement-entree";
    }

    if (type === "SORTIE") {
      return "mouvement-sortie";
    }

    return "";
  }

  function formaterDate(date) {
    return new Date(date).toLocaleString("fr-CA", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  const mouvementsTries = [...mouvements].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  if (loading) {
    return (
      <div className="mouvements-page">
        <p>Chargement des mouvements...</p>
      </div>
    );
  }

  return (
    <div className="mouvements-page">

      <div className="mouvements-header">

        <div className="mouvements-header-text">
          <h1>Mouvements de stock</h1>

          <p>
            Consultez l'historique des entrées et
            sorties de produits.
          </p>
        </div>

        <Link
          to="/mouvements/ajouter"
          className="mouvements-add-button"
        >
          + Ajouter un mouvement
        </Link>

      </div>

      {error && (
        <p className="mouvements-error">
          {error}
        </p>
      )}

      {mouvementsTries.length === 0 ? (
        <div className="mouvements-empty">
          <p>Aucun mouvement enregistré.</p>
        </div>
      ) : (
        <div className="mouvements-table-container">

          <table className="mouvements-table">

            <thead>
              <tr>
                <th>Type</th>
                <th>Produit</th>
                <th>Quantité</th>
                <th>Date</th>
                <th>Utilisateur</th>
              </tr>
            </thead>

            <tbody>
              {mouvementsTries.map(
                (mouvement) => (
                  <tr key={mouvement.id}>

                    <td>
                      <span
                        className={`mouvement-type ${getTypeClass(
                          mouvement.type_mouvement
                        )}`}
                      >
                        {afficherType(
                          mouvement.type_mouvement
                        )}
                      </span>
                    </td>

                    <td>
                      {mouvement.produit_nom ||
                        mouvement.produit}
                    </td>

                    <td>
                      {mouvement.quantite}
                    </td>

                    <td>
                      {formaterDate(
                        mouvement.date
                      )}
                    </td>

                    <td>
                      {mouvement.utilisateur_nom ||
                        "Non associé"}
                    </td>

                  </tr>
                )
              )}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default MouvementStock;