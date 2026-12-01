import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./Fournisseurs.css";

function Fournisseurs() {
  const [fournisseurs, setFournisseurs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function chargerFournisseurs() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("fournisseurs/");

        setFournisseurs(response.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des fournisseurs :",
          error
        );

        setError(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    chargerFournisseurs();
  }, []);

  async function handleDelete(id, nom) {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer le fournisseur "${nom}" ?`
    );

    if (!confirmation) {
      return;
    }

    try {
      await api.delete(`fournisseurs/${id}/`);

      setFournisseurs(
        fournisseurs.filter(
          (fournisseur) => fournisseur.id !== id
        )
      );
    } catch (error) {
      console.error(
        "Erreur lors de la suppression du fournisseur :",
        error
      );

      alert(getApiErrorMessage(error));
    }
  }

  if (loading) {
    return (
      <div className="fournisseurs-page">
        <p>Chargement des fournisseurs...</p>
      </div>
    );
  }

  return (
    <div className="fournisseurs-page">

      <div className="fournisseurs-header">

        <div className="fournisseurs-header-text">
          <h1>Gestion des fournisseurs</h1>

          <p>
            Consultez et gérez les fournisseurs
            associés à votre inventaire.
          </p>
        </div>

        <Link
          to="/fournisseurs/ajouter"
          className="fournisseurs-add-button"
        >
          + Ajouter un fournisseur
        </Link>

      </div>

      {error && (
        <p className="fournisseurs-error">
          {error}
        </p>
      )}

      {fournisseurs.length === 0 ? (
        <div className="fournisseurs-empty">
          <p>Aucun fournisseur enregistré.</p>
        </div>
      ) : (
        <div className="fournisseurs-table-container">

          <table className="fournisseurs-table">

            <thead>
              <tr>
                <th>Nom</th>
                <th>Téléphone</th>
                <th>Courriel</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {fournisseurs.map(
                (fournisseur) => (
                  <tr key={fournisseur.id}>

                    <td>
                      {fournisseur.nom}
                    </td>

                    <td>
                      {fournisseur.telephone || "-"}
                    </td>

                    <td>
                      {fournisseur.courriel || "-"}
                    </td>

                    <td>
                      <div className="fournisseurs-actions">
                        <Link
                          to={`/fournisseurs/${fournisseur.id}/modifier`}
                          className="fournisseurs-edit-button"
                        >
                          Modifier
                        </Link>

                        <button
                          type="button"
                          className="fournisseurs-delete-button"
                          onClick={() =>
                            handleDelete(
                              fournisseur.id,
                              fournisseur.nom
                            )
                          }
                        >
                          Supprimer
                        </button>
                      </div>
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

export default Fournisseurs;