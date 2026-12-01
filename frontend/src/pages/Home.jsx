import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const isAuthenticated =
    Boolean(localStorage.getItem("access"));

  return (
    <div className="home-page">

      {/* =========================
          HERO
      ========================= */}

      <section className="home-hero">

        <div className="home-hero-content">

          {/* Partie gauche */}
          <div className="home-hero-text">

            <div className="home-badge">
              ● Solution Web de gestion d'inventaire
            </div>

            <h1>
              APPLICATION DE
              <span> GESTION DE STOCK</span>
            </h1>

            <p className="home-description">
              Gérez facilement vos produits,
              fournisseurs, catégories et mouvements
              de stock depuis une seule application.
            </p>

            <div className="home-buttons">

              <Link
                to={
                  isAuthenticated
                    ? "/dashboard"
                    : "/login"
                }
                className="home-primary-button"
              >
                {isAuthenticated
                  ? "Accéder au tableau de bord →"
                  : "Essayer maintenant →"}
              </Link>

              <Link
                to="/produits"
                className="home-secondary-button"
              >
                Voir les produits
              </Link>

            </div>

            {/* Petits avantages */}
            <div className="home-hero-benefits">

              <div className="hero-benefit">
                <span>📦</span>

                <div>
                  <strong>Gestion centralisée</strong>
                  <small>
                    Produits et catégories
                  </small>
                </div>
              </div>

              <div className="hero-benefit">
                <span>↔</span>

                <div>
                  <strong>Mouvements</strong>
                  <small>
                    Entrées et sorties
                  </small>
                </div>
              </div>

              <div className="hero-benefit">
                <span>🔒</span>

                <div>
                  <strong>Sécurisé</strong>
                  <small>
                    Authentification JWT
                  </small>
                </div>
              </div>

            </div>

          </div>

          {/* =========================
              VISUEL DROITE
          ========================= */}

          <div className="home-hero-visual">

            <div className="inventory-visual">

              <div className="visual-top">

                <div>
                  <span className="visual-logo">
                    ◇
                  </span>

                  <strong>
                    StockManager
                  </strong>
                </div>

                <span className="visual-status">
                  ● Actif
                </span>

              </div>

              <div className="visual-content">

                <div className="visual-sidebar">

                  <div className="sidebar-item active">
                    ▣
                  </div>

                  <div className="sidebar-item">
                    📦
                  </div>

                  <div className="sidebar-item">
                    ↔
                  </div>

                  <div className="sidebar-item">
                    👥
                  </div>

                </div>

                <div className="visual-dashboard">

                  <p className="visual-title">
                    Aperçu de l'inventaire
                  </p>

                  <div className="visual-stats">

                    <div>
                      <span>Produits</span>
                      <strong>24</strong>
                    </div>

                    <div>
                      <span>Stock faible</span>
                      <strong>3</strong>
                    </div>

                    <div>
                      <span>Mouvements</span>
                      <strong>18</strong>
                    </div>

                  </div>

                  {/* Petit graphique CSS */}
                  <div className="visual-chart">

                    <div
                      className="chart-bar"
                      style={{ height: "40%" }}
                    />

                    <div
                      className="chart-bar"
                      style={{ height: "62%" }}
                    />

                    <div
                      className="chart-bar"
                      style={{ height: "48%" }}
                    />

                    <div
                      className="chart-bar"
                      style={{ height: "78%" }}
                    />

                    <div
                      className="chart-bar"
                      style={{ height: "92%" }}
                    />

                    <div
                      className="chart-bar"
                      style={{ height: "70%" }}
                    />

                  </div>

                  <div className="visual-movements">

                    <div>
                      <span className="movement-dot green" />
                      Entrée de stock
                      <strong>+10</strong>
                    </div>

                    <div>
                      <span className="movement-dot red" />
                      Sortie de stock
                      <strong>-3</strong>
                    </div>

                  </div>

                </div>

              </div>

            </div>

            {/* Décoration cartons */}
            <div className="home-boxes">

              <div className="box box-1">
                📦
              </div>

              <div className="box box-2">
                📦
              </div>

              <div className="box box-3">
                📦
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          FONCTIONNALITÉS
      ========================= */}

      <section className="home-features">

        <div className="features-grid">

          <div className="feature-card">

            <div className="feature-icon">
              📦
            </div>

            <h3>
              Gestion des produits
            </h3>

            <p>
              Ajoutez, modifiez et consultez
              facilement les produits de votre
              inventaire.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              ↔
            </div>

            <h3>
              Mouvements de stock
            </h3>

            <p>
              Enregistrez les entrées et sorties
              tout en contrôlant automatiquement
              le stock disponible.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              👥
            </div>

            <h3>
              Gestion des fournisseurs
            </h3>

            <p>
              Centralisez les informations de vos
              fournisseurs et associez-les à vos
              produits.
            </p>

          </div>

          <div className="feature-card">

            <div className="feature-icon">
              📊
            </div>

            <h3>
              Tableau de bord
            </h3>

            <p>
              Consultez rapidement l'état de
              l'inventaire, les stocks faibles et
              les derniers mouvements.
            </p>

          </div>

        </div>

      </section>

      {/* =========================
          AVANTAGES
      ========================= */}

      <section className="home-benefits">

        <div className="benefit-item">
          <span>✓</span>
          <strong>Interface intuitive</strong>
        </div>

        <div className="benefit-separator" />

        <div className="benefit-item">
          <span>🔒</span>
          <strong>Données sécurisées</strong>
        </div>

        <div className="benefit-separator" />

        <div className="benefit-item">
          <span>⚡</span>
          <strong>Navigation rapide</strong>
        </div>

        <div className="benefit-separator" />

        <div className="benefit-item">
          <span>📱</span>
          <strong>Interface responsive</strong>
        </div>

      </section>

    </div>
  );
}

export default Home;
