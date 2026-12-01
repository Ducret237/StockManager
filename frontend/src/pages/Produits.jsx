import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./Produits.css";

function Produits() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("access");

  useEffect(() => {
    async function chargerProduits() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("produits/");

        setProduits(response.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des produits :",
          error
        );

        setError(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    chargerProduits();
  }, []);

  async function handleDelete(id, nom) {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer le produit "${nom}" ?`
    );

    if (!confirmation) {
      return;
    }

    try {
      await api.delete(`produits/${id}/`);

      setProduits(
        produits.filter((produit) => produit.id !== id)
      );
    } catch (error) {
      console.error(
        "Erreur lors de la suppression du produit :",
        error
      );

      alert(getApiErrorMessage(error));
    }
  }

  function getStockStatus(quantite) {
    if (quantite === 0) {
      return {
        label: "Rupture",
        className: "stock-status-danger",
      };
    }

    if (quantite <= 5) {
      return {
        label: "Stock faible",
        className: "stock-status-warning",
      };
    }

    return {
      label: "Stock normal",
      className: "stock-status-success",
    };
  }

  if (loading) {
    return (
      <div className="produits-page">
        <p>Chargement des produits...</p>
      </div>
    );
  }

  return (
    <div className="produits-page">

      <div className="produits-header">
        <div>
          <h1>Produits</h1>

          <p>
            Consultez et gérez les produits de l'inventaire.
          </p>
        </div>

        {token && (
          <Link
            to="/produits/ajouter"
            className="produits-add-button"
          >
            Ajouter un produit
          </Link>
        )}
      </div>

      {error && (
        <p className="produits-error">
          {error}
        </p>
      )}

      {produits.length === 0 ? (
        <div className="produits-empty">
          <p>Aucun produit enregistré.</p>
        </div>
      ) : (
        <div className="produits-table-container">

          <table className="produits-table">

            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th>Prix</th>
                <th>Quantité</th>
                <th>État du stock</th>
                <th>Catégorie</th>
                <th>Fournisseur</th>

                {token && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {produits.map((produit) => {
                const stockStatus =
                  getStockStatus(produit.quantite);

                return (
                  <tr key={produit.id}>

                    <td>
                      {produit.nom}
                    </td>

                    <td>
                      {produit.description || "-"}
                    </td>

                    <td>
                      {Number(produit.prix).toFixed(2)} $
                    </td>

                    <td>
                      {produit.quantite}
                    </td>

                    <td>
                      <span
                        className={`stock-status ${stockStatus.className}`}
                      >
                        {stockStatus.label}
                      </span>
                    </td>

                    <td>
                      {produit.categorie_nom ||
                        produit.categorie}
                    </td>

                    <td>
                      {produit.fournisseur_nom ||
                        produit.fournisseur}
                    </td>

                    {token && (
                      <td className="produits-actions">

                        <Link
                          to={`/produits/${produit.id}/modifier`}
                          className="produits-edit-button"
                        >
                          Modifier
                        </Link>

                        <button
                          type="button"
                          className="produits-delete-button"
                          onClick={() =>
                            handleDelete(
                              produit.id,
                              produit.nom
                            )
                          }
                        >
                          Supprimer
                        </button>

                      </td>
                    )}

                  </tr>
                );
              })}
            </tbody>

          </table>

        </div>
      )}

    </div>
  );
}

export default Produits;