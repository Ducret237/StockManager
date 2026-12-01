import { useEffect, useState } from "react";
import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

import "./AjouterFournisseur.css";

function ModifierFournisseur() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [courriel, setCourriel] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function chargerFournisseur() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(
          `fournisseurs/${id}/`
        );

        setNom(response.data.nom);
        setTelephone(response.data.telephone);
        setCourriel(response.data.courriel || "");
      } catch (error) {
        console.error(
          "Erreur chargement fournisseur :",
          error
        );

        setError(
          "Impossible de charger les informations du fournisseur."
        );
      } finally {
        setLoading(false);
      }
    }

    chargerFournisseur();
  }, [id]);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!nom.trim()) {
      setError(
        "Veuillez saisir le nom du fournisseur."
      );
      return;
    }

    if (!telephone.trim()) {
      setError(
        "Veuillez saisir le numéro de téléphone."
      );
      return;
    }

    try {
      setSaving(true);

      await api.put(
        `fournisseurs/${id}/`,
        {
          nom: nom.trim(),
          telephone: telephone.trim(),
          courriel: courriel.trim(),
        }
      );

      navigate("/fournisseurs");
    } catch (error) {
      console.error(
        "Erreur modification fournisseur :",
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
      <div className="fournisseur-form-page">
        <p>
          Chargement du fournisseur...
        </p>
      </div>
    );
  }

  return (
    <div className="fournisseur-form-page">

      {/* HEADER */}

      <div className="fournisseur-form-header">

        <div>
          <span className="fournisseur-form-eyebrow">
            GESTION DES FOURNISSEURS
          </span>

          <h1>Modifier le fournisseur</h1>

          <p>
            Modifiez les informations du
            fournisseur sélectionné.
          </p>
        </div>

        <Link
          to="/fournisseurs"
          className="fournisseur-back-button"
        >
          ← Retour aux fournisseurs
        </Link>

      </div>


      <div className="fournisseur-form-layout">

        {/* FORMULAIRE */}

        <form
          className="fournisseur-form-card"
          onSubmit={handleSubmit}
        >

          <div className="fournisseur-form-card-header">

            <div className="fournisseur-form-icon">
              👥
            </div>

            <div>
              <h2>Informations du fournisseur</h2>

              <p>
                Mettez à jour les coordonnées
                enregistrées.
              </p>
            </div>

          </div>


          {error && (
            <div className="fournisseur-form-error">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}


          {/* NOM */}

          <div className="fournisseur-field">

            <label htmlFor="nom">
              Nom du fournisseur
            </label>

            <input
              id="nom"
              type="text"
              value={nom}
              onChange={(event) =>
                setNom(event.target.value)
              }
              placeholder="Ex. Tech Distribution"
              required
            />

          </div>


          {/* TÉLÉPHONE */}

          <div className="fournisseur-field">

            <label htmlFor="telephone">
              Téléphone
            </label>

            <input
              id="telephone"
              type="text"
              value={telephone}
              onChange={(event) =>
                setTelephone(
                  event.target.value
                )
              }
              placeholder="Ex. 8195551234"
              required
            />

          </div>


          {/* COURRIEL */}

          <div className="fournisseur-field">

            <label htmlFor="courriel">
              Courriel
            </label>

            <input
              id="courriel"
              type="email"
              value={courriel}
              onChange={(event) =>
                setCourriel(
                  event.target.value
                )
              }
              placeholder="Ex. contact@entreprise.ca"
            />

          </div>


          {/* ACTIONS */}

          <div className="fournisseur-form-actions">

            <button
              type="submit"
              className="fournisseur-submit-button"
              disabled={saving}
            >
              {saving
                ? "Enregistrement..."
                : "Enregistrer les modifications"}
            </button>

            <Link
              to="/fournisseurs"
              className="fournisseur-cancel-button"
            >
              Annuler
            </Link>

          </div>

        </form>


        {/* PANNEAU DROIT */}

        <aside className="fournisseur-side-card">

          <div className="fournisseur-side-icon">
            🏢
          </div>

          <h3>Fournisseur</h3>

          <p>
            Gardez les coordonnées de vos fournisseurs
            à jour pour faciliter la gestion
            de votre inventaire.
          </p>


          <div className="fournisseur-side-rule">

            <span>01</span>

            <div>
              <strong>Identification</strong>

              <small>
                Nom du fournisseur
              </small>
            </div>

          </div>


          <div className="fournisseur-side-rule">

            <span>02</span>

            <div>
              <strong>Contact</strong>

              <small>
                Numéro de téléphone
              </small>
            </div>

          </div>


          <div className="fournisseur-side-rule">

            <span>03</span>

            <div>
              <strong>Communication</strong>

              <small>
                Adresse courriel
              </small>
            </div>

          </div>


          <div className="fournisseur-side-security">
            ✓ Les modifications seront utilisées
            pour les produits associés à ce fournisseur.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default ModifierFournisseur;