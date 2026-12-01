import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";
import "./Categories.css";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("access");

  useEffect(() => {
    async function chargerCategories() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("categories/");

        setCategories(response.data);
      } catch (error) {
        console.error(
          "Erreur lors du chargement des catégories :",
          error
        );

        setError(getApiErrorMessage(error));
      } finally {
        setLoading(false);
      }
    }

    chargerCategories();
  }, []);

  async function handleDelete(id, nom) {
    const confirmation = window.confirm(
      `Voulez-vous vraiment supprimer la catégorie "${nom}" ?`
    );

    if (!confirmation) {
      return;
    }

    try {
      await api.delete(`categories/${id}/`);

      setCategories(
        categories.filter(
          (categorie) => categorie.id !== id
        )
      );
    } catch (error) {
      console.error(
        "Erreur lors de la suppression de la catégorie :",
        error
      );

      alert(getApiErrorMessage(error));
    }
  }

  if (loading) {
    return (
      <div className="categories-page">
        <p>Chargement des catégories...</p>
      </div>
    );
  }

  return (
    <div className="categories-page">

      <div className="categories-header">
        <div className="categories-header-text">
          <h1>Gestion des catégories</h1>

          <p>
            Organisez les produits de votre inventaire
            par catégorie.
          </p>
        </div>

        {token && (
          <Link
            to="/categories/ajouter"
            className="categories-add-button"
          >
            + Ajouter une catégorie
          </Link>
        )}
      </div>

      {error && (
        <p className="categories-error">
          {error}
        </p>
      )}

      {categories.length === 0 ? (
        <div className="categories-empty">
          <p>Aucune catégorie enregistrée.</p>
        </div>
      ) : (
        <div className="categories-table-container">

          <table className="categories-table">

            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>

                {token && (
                  <th>Actions</th>
                )}
              </tr>
            </thead>

            <tbody>
              {categories.map(
                (categorie) => (
                  <tr key={categorie.id}>

                    <td>
                      {categorie.nom}
                    </td>

                    <td>
                      {categorie.description || "-"}
                    </td>

                    {token && (
                      <td className="categories-actions">

                        <Link
                          to={`/categories/${categorie.id}/modifier`}
                          className="categories-edit-button"
                        >
                          Modifier
                        </Link>

                        <button
                          type="button"
                          className="categories-delete-button"
                          onClick={() =>
                            handleDelete(
                              categorie.id,
                              categorie.nom
                            )
                          }
                        >
                          Supprimer
                        </button>

                      </td>
                    )}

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

export default Categories;