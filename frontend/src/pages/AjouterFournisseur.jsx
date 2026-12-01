import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

import "./AjouterFournisseur.css";

function AjouterFournisseur() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [courriel, setCourriel] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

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
      setLoading(true);

      await api.post("fournisseurs/", {
        nom: nom.trim(),
        telephone: telephone.trim(),
        courriel: courriel.trim(),
      });

      navigate("/fournisseurs");

    } catch (error) {
      console.error(
        "Erreur ajout fournisseur :",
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
    <div className="fournisseur-form-page">

      {/* EN-TÊTE */}

      <div className="fournisseur-form-header">

        <div>
          <span className="fournisseur-form-eyebrow">
            GESTION DES FOURNISSEURS
          </span>

          <h1>Ajouter un fournisseur</h1>

          <p>
            Enregistrez un nouveau fournisseur
            pour votre inventaire.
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
              <h2>Nouveau fournisseur</h2>

              <p>
                Renseignez les informations
                principales du fournisseur.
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
              disabled={loading}
            >
              {loading
                ? "Ajout en cours..."
                : "Ajouter le fournisseur"}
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

          <h3>Gestion des fournisseurs</h3>

          <p>
            Centralisez les coordonnées de vos
            partenaires afin de mieux organiser
            votre inventaire.
          </p>


          <div className="fournisseur-side-rule">

            <span>01</span>

            <div>
              <strong>Identification</strong>

              <small>
                Nom de l'entreprise
              </small>
            </div>

          </div>


          <div className="fournisseur-side-rule">

            <span>02</span>

            <div>
              <strong>Téléphone</strong>

              <small>
                Coordonnée principale
              </small>
            </div>

          </div>


          <div className="fournisseur-side-rule">

            <span>03</span>

            <div>
              <strong>Courriel</strong>

              <small>
                Communication avec le fournisseur
              </small>
            </div>

          </div>


          <div className="fournisseur-side-security">
            ✓ Le fournisseur pourra être associé
            aux produits de votre inventaire.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default AjouterFournisseur;