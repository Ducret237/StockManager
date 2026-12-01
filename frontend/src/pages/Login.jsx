import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "./Login.css";


function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [sessionMessage, setSessionMessage] = useState(
    () => localStorage.getItem("sessionMessage") || ""
  );

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    localStorage.removeItem("sessionMessage");
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSessionMessage("");
    setLoading(true);

    try {
      const response = await api.post(
        "token/",
        {
          username,
          password,
        }
      );

      localStorage.setItem(
        "access",
        response.data.access
      );

      localStorage.setItem(
        "refresh",
        response.data.refresh
      );

      navigate("/dashboard");

    } catch (error) {
      console.error(
        "Erreur de connexion :",
        error
      );

      setError(
        "Nom d'utilisateur ou mot de passe incorrect."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-page">

      <div className="login-container">

        {/* =========================
            PARTIE GAUCHE
        ========================= */}

        <section className="login-presentation">

          <div className="login-badge">
            <span>▥</span>
            Gestion d'inventaire sécurisée
          </div>

          <h1>
            Connectez-vous à votre
            <span> espace StockManager</span>
          </h1>

          <p className="login-presentation-text">
            Gérez vos produits, fournisseurs,
            catégories et mouvements de stock
            depuis une interface simple et
            sécurisée.
          </p>

          <div className="login-benefits">

            <div className="login-benefit">

              <div className="login-benefit-icon">
                ◷
              </div>

              <div>
                <strong>
                  Suivi des stocks
                </strong>

                <span>
                  Consultez votre inventaire
                  à tout moment
                </span>
              </div>

            </div>

            <div className="login-benefit">

              <div className="login-benefit-icon">
                ✓
              </div>

              <div>
                <strong>
                  Accès sécurisé
                </strong>

                <span>
                  Authentification avec JWT
                </span>
              </div>

            </div>

            <div className="login-benefit">

              <div className="login-benefit-icon">
                ▥
              </div>

              <div>
                <strong>
                  Tableau de bord
                </strong>

                <span>
                  Visualisez rapidement
                  l'état de votre stock
                </span>
              </div>

            </div>

          </div>

          {/* Décoration visuelle */}

          <div className="login-illustration">

            <div className="login-box box-one">
              📦
            </div>

            <div className="login-box box-two">
              📦
            </div>

            <div className="login-mini-dashboard">

              <div className="mini-dashboard-header">
                <strong>
                  StockManager
                </strong>

                <span>
                  ● Actif
                </span>
              </div>

              <div className="mini-dashboard-content">

                <div className="mini-stat">
                  <span>Produits</span>
                  <strong>24</strong>
                </div>

                <div className="mini-stat">
                  <span>Stock faible</span>
                  <strong>3</strong>
                </div>

                <div className="mini-stat">
                  <span>Mouvements</span>
                  <strong>18</strong>
                </div>

              </div>

              <div className="mini-chart">

                <div
                  style={{ height: "35%" }}
                />

                <div
                  style={{ height: "55%" }}
                />

                <div
                  style={{ height: "48%" }}
                />

                <div
                  style={{ height: "75%" }}
                />

                <div
                  style={{ height: "90%" }}
                />

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            FORMULAIRE
        ========================= */}

        <section className="login-form-section">

          <div className="login-card">

            <div className="login-card-icon">
              ◇
            </div>

            <h2>
              Connexion
            </h2>

            <p className="login-card-subtitle">
              Accédez à votre espace de gestion.
            </p>


            {sessionMessage && (
              <div className="login-session-message">
                {sessionMessage}
              </div>
            )}


            {error && (
              <div className="login-error">
                {error}
              </div>
            )}


            <form onSubmit={handleSubmit}>

              <div className="login-form-group">

                <label htmlFor="username">
                  Nom d'utilisateur
                </label>

                <div className="login-input-wrapper">

                  <span className="login-input-icon">
                    ♙
                  </span>

                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(event) =>
                      setUsername(
                        event.target.value
                      )
                    }
                    placeholder="Entrez votre nom d'utilisateur"
                    autoComplete="username"
                    required
                  />

                </div>

              </div>


              <div className="login-form-group">

                <label htmlFor="password">
                  Mot de passe
                </label>

                <div className="login-input-wrapper">

                  <span className="login-input-icon">
                    ▣
                  </span>

                  <input
                    id="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) =>
                      setPassword(
                        event.target.value
                      )
                    }
                    placeholder="Entrez votre mot de passe"
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    aria-label={
                      showPassword
                        ? "Masquer le mot de passe"
                        : "Afficher le mot de passe"
                    }
                  >
                    {showPassword
                      ? "Masquer"
                      : "Afficher"}
                  </button>

                </div>

              </div>


              <button
                type="submit"
                className="login-submit-button"
                disabled={loading}
              >
                {loading
                  ? "Connexion en cours..."
                  : "Se connecter →"}
              </button>

            </form>

            <div className="login-register">
              <span>
                Vous n'avez pas encore de compte ?
              </span>

              <Link to="/register">
                Créer un compte
              </Link>
            </div>

            <div className="login-security">

              <span>
                🔒
              </span>

              <p>
                Connexion sécurisée avec
                authentification JWT
              </p>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Login;