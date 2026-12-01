import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

import "./AjouterMouvement.css";

function AjouterMouvement() {
  const navigate = useNavigate();

  const [produits, setProduits] = useState([]);

  const [produit, setProduit] = useState("");
  const [typeMouvement, setTypeMouvement] = useState("");
  const [quantite, setQuantite] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function chargerProduits() {
      try {
        const response = await api.get("produits/");
        setProduits(response.data);
      } catch (error) {
        console.error(
          "Erreur chargement produits :",
          error
        );

        setError(
          "Impossible de charger les produits."
        );
      }
    }

    chargerProduits();
  }, []);

  const produitSelectionne = produits.find(
    (item) =>
      String(item.id) === String(produit)
  );

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!produit) {
      setError(
        "Veuillez sélectionner un produit."
      );
      return;
    }

    if (!typeMouvement) {
      setError(
        "Veuillez sélectionner un type de mouvement."
      );
      return;
    }

    if (!quantite || Number(quantite) <= 0) {
      setError(
        "La quantité doit être supérieure à 0."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("mouvements/", {
        produit: Number(produit),
        type_mouvement: typeMouvement,
        quantite: Number(quantite),
      });

      navigate("/mouvements");
    } catch (error) {
      console.error(
        "Erreur ajout mouvement :",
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
    <div className="mouvement-form-page">

      {/* =============================
          EN-TÊTE
      ============================== */}

      <div className="mouvement-form-header">

        <div>
          <span className="mouvement-form-eyebrow">
            GESTION DU STOCK
          </span>

          <h1>
            Ajouter un mouvement
          </h1>

          <p>
            Enregistrez une entrée ou une sortie
            afin de mettre automatiquement à jour
            le stock disponible.
          </p>
        </div>

        <Link
          to="/mouvements"
          className="mouvement-back-button"
        >
          ← Retour aux mouvements
        </Link>

      </div>


      <div className="mouvement-form-layout">

        {/* =============================
            FORMULAIRE
        ============================== */}

        <form
          className="mouvement-form-card"
          onSubmit={handleSubmit}
        >

          <div className="mouvement-form-card-header">

            <div className="mouvement-form-icon">
              ↔
            </div>

            <div>
              <h2>
                Nouveau mouvement
              </h2>

              <p>
                Renseignez les informations
                nécessaires à l'opération.
              </p>
            </div>

          </div>


          {/* ERREUR */}

          {error && (
            <div className="mouvement-form-error">

              <span>!</span>

              <p>
                {error}
              </p>

            </div>
          )}


          {/* PRODUIT */}

          <div className="mouvement-field">

            <label htmlFor="produit">
              Produit
            </label>

            <select
              id="produit"
              value={produit}
              onChange={(event) =>
                setProduit(event.target.value)
              }
              required
            >

              <option value="">
                Sélectionner un produit
              </option>

              {produits.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                >
                  {item.nom} — Stock : {item.quantite}
                </option>
              ))}

            </select>

          </div>


          {/* INFORMATION PRODUIT */}

          {produitSelectionne && (
            <div className="mouvement-product-info">

              <div>
                <span>
                  Produit sélectionné
                </span>

                <strong>
                  {produitSelectionne.nom}
                </strong>
              </div>

              <div>
                <span>
                  Stock actuel
                </span>

                <strong>
                  {produitSelectionne.quantite}
                </strong>
              </div>

            </div>
          )}


          {/* TYPE */}

          <div className="mouvement-field">

            <label htmlFor="typeMouvement">
              Type de mouvement
            </label>

            <select
              id="typeMouvement"
              value={typeMouvement}
              onChange={(event) =>
                setTypeMouvement(
                  event.target.value
                )
              }
              required
            >

              <option value="">
                Sélectionner un type
              </option>

              <option value="ENTREE">
                Entrée de stock
              </option>

              <option value="SORTIE">
                Sortie de stock
              </option>

            </select>

          </div>


          {/* INFO ENTRÉE */}

          {typeMouvement === "ENTREE" && (
            <div className="
              mouvement-information
              mouvement-information-entree
            ">

              <span className="information-icon">
                +
              </span>

              <div>
                <strong>
                  Entrée de stock
                </strong>

                <p>
                  La quantité saisie sera ajoutée
                  au stock actuel du produit.
                </p>
              </div>

            </div>
          )}


          {/* INFO SORTIE */}

          {typeMouvement === "SORTIE" && (
            <div className="
              mouvement-information
              mouvement-information-sortie
            ">

              <span className="information-icon">
                −
              </span>

              <div>
                <strong>
                  Sortie de stock
                </strong>

                <p>
                  La quantité sera retirée du stock.
                  Le stock disponible sera vérifié
                  automatiquement.
                </p>
              </div>

            </div>
          )}


          {/* QUANTITÉ */}

          <div className="mouvement-field">

            <label htmlFor="quantite">
              Quantité
            </label>

            <input
              id="quantite"
              type="number"
              min="1"
              value={quantite}
              onChange={(event) =>
                setQuantite(
                  event.target.value
                )
              }
              placeholder="Ex. 5"
              required
            />

            <small>
              La quantité doit être supérieure à zéro.
            </small>

          </div>


          {/* ACTIONS */}

          <div className="mouvement-form-actions">

            <button
              type="submit"
              className="mouvement-submit-button"
              disabled={loading}
            >
              {loading
                ? "Enregistrement..."
                : "Enregistrer le mouvement"}
            </button>

            <Link
              to="/mouvements"
              className="mouvement-cancel-button"
            >
              Annuler
            </Link>

          </div>

        </form>


        {/* =============================
            PANNEAU DROIT
        ============================== */}

        <aside className="mouvement-side-card">

          <div className="mouvement-side-icon">
            📦
          </div>

          <h3>
            Gestion du stock
          </h3>

          <p>
            Chaque mouvement met automatiquement
            à jour la quantité disponible du produit.
          </p>


          <div className="mouvement-side-rule">

            <span className="rule-icon entree">
              +
            </span>

            <div>
              <strong>
                Entrée
              </strong>

              <small>
                Augmente le stock disponible
              </small>
            </div>

          </div>


          <div className="mouvement-side-rule">

            <span className="rule-icon sortie">
              −
            </span>

            <div>
              <strong>
                Sortie
              </strong>

              <small>
                Diminue le stock disponible
              </small>
            </div>

          </div>


          <div className="mouvement-side-security">
            🔒 Chaque opération est associée
            à l'utilisateur connecté.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default AjouterMouvement;