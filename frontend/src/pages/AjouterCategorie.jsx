import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./AjouterCategorie.css";

function AjouterCategorie() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!nom.trim()) {
      setError(
        "Veuillez saisir le nom de la catégorie."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("categories/", {
        nom: nom.trim(),
        description: description.trim(),
      });

      navigate("/categories");
    } catch (error) {
      console.error(
        "Erreur ajout catégorie :",
        error
      );

      setError(
        getApiErrorMessage(error)
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="categorie-form-page">

      {/* HEADER */}

      <div className="categorie-form-header">

        <div>
          <span className="categorie-form-eyebrow">
            ORGANISATION DE L'INVENTAIRE
          </span>

          <h1>Ajouter une catégorie</h1>

          <p>
            Créez une nouvelle catégorie pour
            organiser les produits de votre inventaire.
          </p>
        </div>

        <Link
          to="/categories"
          className="categorie-back-button"
        >
          ← Retour aux catégories
        </Link>

      </div>


      <div className="categorie-form-layout">

        {/* FORMULAIRE */}

        <form
          className="categorie-form-card"
          onSubmit={handleSubmit}
        >

          <div className="categorie-form-card-header">

            <div className="categorie-form-icon">
              ◫
            </div>

            <div>
              <h2>Nouvelle catégorie</h2>

              <p>
                Renseignez les informations
                permettant d'identifier la catégorie.
              </p>
            </div>

          </div>


          {error && (
            <div className="categorie-form-error">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}


          {/* NOM */}

          <div className="categorie-field">

            <label htmlFor="nom">
              Nom de la catégorie
            </label>

            <input
              id="nom"
              type="text"
              value={nom}
              onChange={(event) =>
                setNom(event.target.value)
              }
              placeholder="Ex. Informatique"
              required
            />

            <small>
              Utilisez un nom clair permettant
              d'identifier facilement la catégorie.
            </small>

          </div>


          {/* DESCRIPTION */}

          <div className="categorie-field">

            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(
                  event.target.value
                )
              }
              placeholder="Décrivez brièvement cette catégorie..."
            />

          </div>


          {/* ACTIONS */}

          <div className="categorie-form-actions">

            <button
              type="submit"
              className="categorie-submit-button"
              disabled={loading}
            >
              {loading
                ? "Ajout en cours..."
                : "Ajouter la catégorie"}
            </button>

            <Link
              to="/categories"
              className="categorie-cancel-button"
            >
              Annuler
            </Link>

          </div>

        </form>


        {/* PANNEAU DROIT */}

        <aside className="categorie-side-card">

          <div className="categorie-side-icon">
            🗂️
          </div>

          <h3>Organisation</h3>

          <p>
            Les catégories permettent de structurer
            votre inventaire et de retrouver plus
            facilement vos produits.
          </p>


          <div className="categorie-side-rule">

            <span>01</span>

            <div>
              <strong>Nom clair</strong>

              <small>
                Identifiez rapidement la catégorie
              </small>
            </div>

          </div>


          <div className="categorie-side-rule">

            <span>02</span>

            <div>
              <strong>Description</strong>

              <small>
                Précisez le type de produits associé
              </small>
            </div>

          </div>


          <div className="categorie-side-rule">

            <span>03</span>

            <div>
              <strong>Organisation</strong>

              <small>
                Facilitez la gestion de l'inventaire
              </small>
            </div>

          </div>


          <div className="categorie-side-security">
            ✓ Une catégorie pourra ensuite être
            associée à plusieurs produits.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default AjouterCategorie;;