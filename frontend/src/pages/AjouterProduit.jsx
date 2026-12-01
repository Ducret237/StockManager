import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./AjouterProduit.css";

function AjouterProduit() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("0");
  const [categorie, setCategorie] = useState("");
  const [fournisseur, setFournisseur] = useState("");

  const [categories, setCategories] = useState([]);
  const [fournisseurs, setFournisseurs] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function chargerDonnees() {
      try {
        const [
          categoriesResponse,
          fournisseursResponse,
        ] = await Promise.all([
          api.get("categories/"),
          api.get("fournisseurs/"),
        ]);

        setCategories(categoriesResponse.data);
        setFournisseurs(fournisseursResponse.data);
      } catch (error) {
        console.error(
          "Erreur chargement :",
          error
        );

        setError(
          "Impossible de charger les catégories ou les fournisseurs."
        );
      }
    }

    chargerDonnees();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!nom.trim()) {
      setError(
        "Veuillez saisir le nom du produit."
      );
      return;
    }

    if (!prix || Number(prix) <= 0) {
      setError(
        "Le prix doit être supérieur à 0."
      );
      return;
    }

    if (Number(quantite) < 0) {
      setError(
        "La quantité ne peut pas être négative."
      );
      return;
    }

    if (!categorie) {
      setError(
        "Veuillez sélectionner une catégorie."
      );
      return;
    }

    if (!fournisseur) {
      setError(
        "Veuillez sélectionner un fournisseur."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("produits/", {
        nom: nom.trim(),
        description: description.trim(),
        prix: Number(prix),
        quantite: Number(quantite),
        categorie: Number(categorie),
        fournisseur: Number(fournisseur),
      });

      navigate("/produits");
    } catch (error) {
      console.error(
        "Erreur ajout produit :",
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
    <div className="produit-form-page">

      <div className="produit-form-header">

        <div>
          <span className="produit-form-eyebrow">
            GESTION DE L'INVENTAIRE
          </span>

          <h1>Ajouter un produit</h1>

          <p>
            Enregistrez un nouveau produit
            dans l'inventaire StockManager.
          </p>
        </div>

        <Link
          to="/produits"
          className="produit-back-button"
        >
          ← Retour aux produits
        </Link>

      </div>


      <div className="produit-form-layout">

        {/* FORMULAIRE */}

        <form
          className="produit-form-card"
          onSubmit={handleSubmit}
        >

          <div className="produit-form-card-header">

            <div className="produit-form-icon">
              📦
            </div>

            <div>
              <h2>Nouveau produit</h2>

              <p>
                Renseignez les informations
                principales du produit.
              </p>
            </div>

          </div>


          {error && (
            <div className="produit-form-error">
              <span>!</span>
              <p>{error}</p>
            </div>
          )}


          {/* NOM */}

          <div className="produit-field">

            <label htmlFor="nom">
              Nom du produit
            </label>

            <input
              id="nom"
              type="text"
              value={nom}
              onChange={(event) =>
                setNom(event.target.value)
              }
              placeholder="Ex. Écran Dell"
              required
            />

          </div>


          {/* DESCRIPTION */}

          <div className="produit-field">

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
              placeholder="Description du produit"
              maxLength="500"
            />

            <small>
              Maximum 500 caractères.
            </small>

          </div>


          {/* PRIX + QUANTITE */}

          <div className="produit-form-row">

            <div className="produit-field">

              <label htmlFor="prix">
                Prix
              </label>

              <input
                id="prix"
                type="number"
                min="0.01"
                step="0.01"
                value={prix}
                onChange={(event) =>
                  setPrix(event.target.value)
                }
                placeholder="0.00"
                required
              />

            </div>


            <div className="produit-field">

              <label htmlFor="quantite">
                Quantité initiale
              </label>

              <input
                id="quantite"
                type="number"
                min="0"
                value={quantite}
                onChange={(event) =>
                  setQuantite(
                    event.target.value
                  )
                }
                required
              />

            </div>

          </div>


          {/* CATEGORIE + FOURNISSEUR */}

          <div className="produit-form-row">

            <div className="produit-field">

              <label htmlFor="categorie">
                Catégorie
              </label>

              <select
                id="categorie"
                value={categorie}
                onChange={(event) =>
                  setCategorie(
                    event.target.value
                  )
                }
                required
              >
                <option value="">
                  Sélectionner une catégorie
                </option>

                {categories.map(
                  (item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.nom}
                    </option>
                  )
                )}

              </select>

            </div>


            <div className="produit-field">

              <label htmlFor="fournisseur">
                Fournisseur
              </label>

              <select
                id="fournisseur"
                value={fournisseur}
                onChange={(event) =>
                  setFournisseur(
                    event.target.value
                  )
                }
                required
              >
                <option value="">
                  Sélectionner un fournisseur
                </option>

                {fournisseurs.map(
                  (item) => (
                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {item.nom}
                    </option>
                  )
                )}

              </select>

            </div>

          </div>


          {/* ACTIONS */}

          <div className="produit-form-actions">

            <button
              type="submit"
              className="produit-submit-button"
              disabled={loading}
            >
              {loading
                ? "Ajout en cours..."
                : "Ajouter le produit"}
            </button>

            <Link
              to="/produits"
              className="produit-cancel-button"
            >
              Annuler
            </Link>

          </div>

        </form>


        {/* PANNEAU DROIT */}

        <aside className="produit-side-card">

          <div className="produit-side-icon">
            📦
          </div>

          <h3>Gestion des produits</h3>

          <p>
            Ajoutez un produit à votre inventaire
            avec toutes les informations nécessaires.
          </p>


          <div className="produit-side-rule">

            <span>01</span>

            <div>
              <strong>Informations</strong>

              <small>
                Nom et description
              </small>
            </div>

          </div>


          <div className="produit-side-rule">

            <span>02</span>

            <div>
              <strong>Stock</strong>

              <small>
                Prix et quantité initiale
              </small>
            </div>

          </div>


          <div className="produit-side-rule">

            <span>03</span>

            <div>
              <strong>Organisation</strong>

              <small>
                Catégorie et fournisseur
              </small>
            </div>

          </div>


          <div className="produit-side-security">
            🔒 Les informations sont validées
            avant leur enregistrement.
          </div>

        </aside>

      </div>

    </div>
  );
}

export default AjouterProduit;