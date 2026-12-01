import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import api from "../api";
import { getApiErrorMessage } from "../utils/apiError";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");

    if (!username.trim()) {
      setError(
        "Veuillez saisir un nom d'utilisateur."
      );
      return;
    }

    if (!email.trim()) {
      setError(
        "Veuillez saisir votre courriel."
      );
      return;
    }

    if (password.length < 8) {
      setError(
        "Le mot de passe doit contenir au moins 8 caractères."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError(
        "Les mots de passe ne correspondent pas."
      );
      return;
    }

    try {
      setLoading(true);

      await api.post("register/", {
        username: username.trim(),
        email: email.trim(),
        password,
        confirm_password: confirmPassword,
      });

      navigate("/login", {
        state: {
          accountCreated: true,
        },
      });

    } catch (error) {
      console.error(
        "Erreur inscription :",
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
    <div className="register-page">

      <div className="register-wrapper">

        {/* CÔTÉ PRÉSENTATION */}

        <section className="register-presentation">

          <span className="register-badge">
            STOCKMANAGER
          </span>

          <h1>
            Créez votre compte
          </h1>

          <p>
            Accédez à une gestion simple,
            sécurisée et centralisée de votre
            inventaire.
          </p>

          <div className="register-benefit">
            <span>✓</span>

            <div>
              <strong>
                Gestion centralisée
              </strong>

              <small>
                Produits, catégories et fournisseurs
              </small>
            </div>
          </div>

          <div className="register-benefit">
            <span>✓</span>

            <div>
              <strong>
                Suivi du stock
              </strong>

              <small>
                Entrées et sorties enregistrées
              </small>
            </div>
          </div>

          <div className="register-benefit">
            <span>✓</span>

            <div>
              <strong>
                Accès sécurisé
              </strong>

              <small>
                Authentification JWT
              </small>
            </div>
          </div>

        </section>


        {/* FORMULAIRE */}

        <section className="register-card">

          <div className="register-card-header">

            <span>
              NOUVEAU COMPTE
            </span>

            <h2>
              Créer un compte
            </h2>

            <p>
              Complétez les informations
              ci-dessous.
            </p>

          </div>


          {error && (
            <div className="register-error">
              {error}
            </div>
          )}


          <form onSubmit={handleSubmit}>

            <div className="register-field">

              <label htmlFor="username">
                Nom d'utilisateur
              </label>

              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(
                    event.target.value
                  )
                }
                placeholder="Ex. ducret"
                autoComplete="username"
                required
              />

            </div>


            <div className="register-field">

              <label htmlFor="email">
                Courriel
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(
                    event.target.value
                  )
                }
                placeholder="nom@exemple.com"
                autoComplete="email"
                required
              />

            </div>


            <div className="register-field">

              <label htmlFor="password">
                Mot de passe
              </label>

              <div className="register-password-wrapper">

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
                  placeholder="Minimum 8 caractères"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? "Masquer"
                    : "Afficher"}
                </button>

              </div>

            </div>


            <div className="register-field">

              <label htmlFor="confirmPassword">
                Confirmer le mot de passe
              </label>

              <input
                id="confirmPassword"
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                value={confirmPassword}
                onChange={(event) =>
                  setConfirmPassword(
                    event.target.value
                  )
                }
                placeholder="Confirmez le mot de passe"
                autoComplete="new-password"
                required
              />

            </div>


            <button
              type="submit"
              className="register-submit"
              disabled={loading}
            >
              {loading
                ? "Création du compte..."
                : "Créer mon compte"}
            </button>

          </form>


          <div className="register-login">

            <span>
              Vous avez déjà un compte ?
            </span>

            <Link to="/login">
              Se connecter
            </Link>

          </div>

        </section>

      </div>

    </div>
  );
}

export default Register;