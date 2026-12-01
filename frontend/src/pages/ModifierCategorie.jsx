import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

import "./AjouterCategorie.css";

function ModifierCategorie() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function chargerCategorie() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `categories/${id}/`
        );

        setNom(response.data.nom);
        setDescription(
          response.data.description || ""
        );
      } catch (error) {
        console.error(
          "Erreur chargement catégorie :",
          error
        );

        setError(
          "Impossible de charger la catégorie."
        );
      } finally {
        setLoading(false);
      }
    }

    chargerCategorie();
  }, [id]);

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
      setSaving(true);

      await api.put(
        `categories/${id}/`,
        {
          nom: nom.trim(),
          description: description.trim(),
        }
      );

      navigate("/categories");
    } catch (error) {
      console.error(
        "Erreur modification catégorie :",
        error
      );

      setError(
        getApiErrorMessage(error)
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="categorie-form-page">
        <p>Chargement de la catégorie...</p>
      </div>
    );
  }

  return (
    <div className="categorie-form-page">

      {/* HEADER */}

      <div className="categorie-form-header">

        <div>
          <span className="categorie-form-eyebrow">
            ORGANISATION DE L'INVENTAIRE
          </span>

          <h1>Modifier la catégorie</h1>

          <p>
            Modifiez les informations de la
            catégorie sélectionnée.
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
              ✎
            </div>

            <div>
              <h2>Informations de la catégorie</h2>

              <p>
                Modifiez les informations enregistrées.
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
              placeholder="Description de la catégorie"
            />

          </div>


          {/* ACTIONS */}

          <div className="categorie-form-actions">

            <button
              type="submit"
              className="categorie-submit-button"
              disabled={saving}
            >
              {saving
                ? "Enregistrement..."
                : "Enregistrer les modifications"}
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

          <h3>Modifier la catégorie</h3>

          <p>
            Les modifications seront appliquées
            à la catégorie utilisée dans votre
            inventaire.
          </p>


          <div className="categorie-side-rule">

            <span>01</span>

            <div>
              <strong>Identification</strong>

              <small>
                Vérifiez le nom de la catégorie
              </small>
            </div>

          </div>


          <div className="categorie-side-rule">

            <span>02</span>

            <div>
              <strong>Description</strong>

              <small>
                Mettez à jour son rôle
              </small>
            </div>

          </div>


          <div className="categorie-side-rule">

            <span>03</span>

            <div>
              <strong>Organisation</strong>

              <small>
                Conservez un inventaire cohérent
              </small>
            </div>

          </div>


          <div className="categorie-side-security">
            ✓ Les changements seront enregistrés
            immédiatement après validation.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default ModifierCategorie;