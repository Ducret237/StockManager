import {Link,useNavigate,} from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  // location permet aussi au composant de se recalculer
  // lorsque l'utilisateur change de page.
  const isAuthenticated =
    Boolean(localStorage.getItem("access"));

  function handleLogout() {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");

    navigate("/login");
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          StockManager
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/">
          Accueil
        </Link>

        <Link to="/produits">
          Produits
        </Link>

        {isAuthenticated && (
          <>
            <Link to="/dashboard">
              Tableau de bord
            </Link>

            <Link to="/categories">
              Catégories
            </Link>

            <Link to="/fournisseurs">
              Fournisseurs
            </Link>

            <Link to="/mouvements">
              Mouvements
            </Link>
          </>
        )}

        {!isAuthenticated ? (
          <Link to="/login">
            Connexion
          </Link>
        ) : (
          <button
            type="button"
            onClick={handleLogout}
          >
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;