import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

import "../Styles/PremiumTheme.css";
import "./Dashboard.css";

function Dashboard() {
  const [produits, setProduits] = useState([]);
  const [categories, setCategories] = useState([]);
  const [fournisseurs, setFournisseurs] = useState([]);
  const [mouvements, setMouvements] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);

  const chargerDashboard = useCallback(async () => {
    try {
      const [
        produitsResponse,
        categoriesResponse,
        fournisseursResponse,
        mouvementsResponse,
      ] = await Promise.all([
        api.get("produits/"),
        api.get("categories/"),
        api.get("fournisseurs/"),
        api.get("mouvements/"),
      ]);

      setProduits(produitsResponse.data);
      setCategories(categoriesResponse.data);
      setFournisseurs(fournisseursResponse.data);
      setMouvements(mouvementsResponse.data);
    } catch (error) {
      console.error(
        "Erreur chargement dashboard :",
        error
      );

      setError(
        "Impossible de charger les données du tableau de bord."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  const chargerUtilisateur = useCallback(async () => {
    try {
      const response = await api.get("me/");

      console.log(
        "Utilisateur connecté :",
        response.data
      );

      setUser(response.data);
    } catch (error) {
      console.error(
        "Erreur récupération utilisateur :",
        error.response?.data || error
      );
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(() =>
      Promise.all([
        chargerDashboard(),
        chargerUtilisateur(),
      ])
    );
  }, [chargerDashboard, chargerUtilisateur]);

  function afficherType(type) {
    if (type === "ENTREE") {
      return "Entrée";
    }

    if (type === "SORTIE") {
      return "Sortie";
    }

    return type;
  }

  function formaterDate(date) {
    return new Date(date).toLocaleString("fr-CA", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  const produitsStockFaible = produits.filter(
    (produit) =>
      produit.quantite > 0 &&
      produit.quantite <= 5
  );

  const produitsRupture = produits.filter(
    (produit) => produit.quantite === 0
  );

  const derniersMouvements = [...mouvements]
    .sort(
      (a, b) =>
        new Date(b.date) - new Date(a.date)
    )
    .slice(0, 5);

  if (loading) {
    return (
      <div className="premium-page">
        <p>Chargement du tableau de bord...</p>
      </div>
    );
  }

  return (
    <div className="premium-page">

      {/* EN-TÊTE */}

      <div className="premium-header">
        <div className="premium-header-text">
          <span className="dashboard-eyebrow">
            VUE D'ENSEMBLE
          </span>

          <h1>
            Bonjour {user?.username || ""} 👋
          </h1>

          <p>
            Voici un aperçu de votre inventaire aujourd'hui.
          </p>
        </div>
      </div>

      <div className="premium-header-line" />

      {error && (
        <div className="premium-message premium-message-error">
          {error}
        </div>
      )}

      {/* STATISTIQUES */}

      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>Résumé de l'inventaire</h2>

            <p>
              Les principaux indicateurs de StockManager.
            </p>
          </div>
        </div>

        <div className="dashboard-stats-grid">

          <div className="premium-card dashboard-stat-card">
            <div className="dashboard-stat-icon">
              📦
            </div>

            <div>
              <span>Produits</span>

              <strong>
                {produits.length}
              </strong>
            </div>
          </div>

          <div className="premium-card dashboard-stat-card">
            <div className="dashboard-stat-icon">
              ◫
            </div>

            <div>
              <span>Catégories</span>

              <strong>
                {categories.length}
              </strong>
            </div>
          </div>

          <div className="premium-card dashboard-stat-card">
            <div className="dashboard-stat-icon">
              👥
            </div>

            <div>
              <span>Fournisseurs</span>

              <strong>
                {fournisseurs.length}
              </strong>
            </div>
          </div>

          <div className="premium-card dashboard-stat-card">
            <div className="dashboard-stat-icon">
              ↔
            </div>

            <div>
              <span>Mouvements</span>

              <strong>
                {mouvements.length}
              </strong>
            </div>
          </div>

          <div
            className={`premium-card dashboard-stat-card ${
              produitsStockFaible.length > 0
                ? "dashboard-warning"
                : "dashboard-success"
            }`}
          >
            <div className="dashboard-stat-icon">
              ⚠
            </div>

            <div>
              <span>Stock faible</span>

              <strong>
                {produitsStockFaible.length}
              </strong>
            </div>
          </div>

          <div
            className={`premium-card dashboard-stat-card ${
              produitsRupture.length > 0
                ? "dashboard-danger"
                : "dashboard-success"
            }`}
          >
            <div className="dashboard-stat-icon">
              !
            </div>

            <div>
              <span>Ruptures</span>

              <strong>
                {produitsRupture.length}
              </strong>
            </div>
          </div>

        </div>
      </section>

      {/* ACTIONS RAPIDES */}

      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>Actions rapides</h2>

            <p>
              Accédez directement aux opérations
              les plus utilisées.
            </p>
          </div>
        </div>

        <div className="dashboard-actions">

          <Link
            to="/produits/ajouter"
            className="premium-button premium-button-primary"
          >
            + Ajouter un produit
          </Link>

          <Link
            to="/mouvements/ajouter"
            className="premium-button premium-button-primary"
          >
            + Ajouter un mouvement
          </Link>

          <Link
            to="/produits"
            className="premium-button premium-button-secondary"
          >
            Voir les produits
          </Link>

          <Link
            to="/fournisseurs"
            className="premium-button premium-button-secondary"
          >
            Voir les fournisseurs
          </Link>

        </div>

      </section>

      {/* ALERTES */}

      <section className="dashboard-section">

        <div className="dashboard-section-heading">
          <div>
            <h2>État du stock</h2>

            <p>
              Produits nécessitant une attention.
            </p>
          </div>
        </div>

        {produitsStockFaible.length === 0 &&
        produitsRupture.length === 0 ? (

          <div className="premium-card dashboard-stock-ok">

            <div className="stock-ok-icon">
              ✓
            </div>

            <div>
              <strong>
                Inventaire en bon état
              </strong>

              <p>
                Aucun produit ne nécessite
                actuellement une attention particulière.
              </p>
            </div>

          </div>

        ) : (

          <div className="dashboard-alerts">

            {produitsRupture.map(
              (produit) => (
                <div
                  key={produit.id}
                  className="dashboard-alert dashboard-alert-danger"
                >
                  <strong>
                    {produit.nom}
                  </strong>

                  <span>
                    Rupture de stock
                  </span>
                </div>
              )
            )}

            {produitsStockFaible.map(
              (produit) => (
                <div
                  key={produit.id}
                  className="dashboard-alert dashboard-alert-warning"
                >
                  <strong>
                    {produit.nom}
                  </strong>

                  <span>
                    Stock restant :{" "}
                    {produit.quantite}
                  </span>
                </div>
              )
            )}

          </div>

        )}

      </section>

      {/* MOUVEMENTS */}

      <section className="dashboard-section">

        <div className="dashboard-section-heading dashboard-section-heading-row">

          <div>
            <h2>Derniers mouvements</h2>

            <p>
              Les cinq opérations les plus récentes.
            </p>
          </div>

          <Link
            to="/mouvements"
            className="dashboard-view-all"
          >
            Voir tout →
          </Link>

        </div>

        {derniersMouvements.length === 0 ? (

          <div className="premium-empty">
            Aucun mouvement enregistré.
          </div>

        ) : (

          <div className="premium-table-container">

            <table className="premium-table">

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

                {derniersMouvements.map(
                  (mouvement) => (
                    <tr key={mouvement.id}>

                      <td>
                        <span
                          className={
                            mouvement.type_mouvement ===
                            "ENTREE"
                              ? "premium-badge premium-badge-success"
                              : "premium-badge premium-badge-danger"
                          }
                        >
                          {afficherType(
                            mouvement.type_mouvement
                          )}
                        </span>
                      </td>

                      <td>
                        <strong>
                          {mouvement.produit_nom}
                        </strong>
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

      </section>

    </div>
  );
}

export default Dashboard;