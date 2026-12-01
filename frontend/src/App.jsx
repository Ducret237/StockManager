import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Produits from "./pages/Produits";
import Dashboard from "./pages/Dashboard";
import Categories from "./pages/Categories";
import Fournisseurs from "./pages/Fournisseurs";
import MouvementStock from "./pages/MouvementStock";
import SessionTimeout from "./components/SessionTimeout";
import PrivateRoute from "./components/PrivateRoute";
import Register from "./pages/Register";


import AjouterProduit from "./pages/AjouterProduit";
import ModifierProduit from "./pages/ModifierProduit";
import AjouterCategorie from "./pages/AjouterCategorie";
import ModifierCategorie from "./pages/ModifierCategorie";
import AjouterFournisseur from "./pages/AjouterFournisseur";
import ModifierFournisseur from "./pages/ModifierFournisseur";
import AjouterMouvement from "./pages/AjouterMouvement";

function App() {
  return (
    <>
      <SessionTimeout />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/register"
          element={<Register />}
        />
        <Route path="/produits" element={<Produits />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits/ajouter"
          element={
            <PrivateRoute>
              <AjouterProduit />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits/:id/modifier"
          element={
            <PrivateRoute>
              <ModifierProduit />
            </PrivateRoute>
          }
        />
        <Route path="/categories" element={<Categories />} />
        <Route
          path="/categories/ajouter"
          element={
            <PrivateRoute>
              <AjouterCategorie />
            </PrivateRoute>
          }
        />
        <Route
          path="/categories/:id/modifier"
          element={
            <PrivateRoute>
              <ModifierCategorie />
            </PrivateRoute>
          }
        />
        <Route
          path="/fournisseurs"
          element={
            <PrivateRoute>
              <Fournisseurs />
            </PrivateRoute>
          }
        />
        <Route
          path="/fournisseurs/ajouter"
          element={
            <PrivateRoute>
              <AjouterFournisseur />
            </PrivateRoute>
          }
        />
        <Route
          path="/fournisseurs/:id/modifier"
          element={
            <PrivateRoute>
              <ModifierFournisseur />
            </PrivateRoute>
          }
        />
        <Route
          path="/mouvements"
          element={
            <PrivateRoute>
              <MouvementStock />
            </PrivateRoute>
          }
        />
        <Route
          path="/mouvements/ajouter"
          element={
            <PrivateRoute>
              <AjouterMouvement />
            </PrivateRoute>
          }
        />
        <Route
          path="*"
          element={
            <div>
              <h1>404</h1>
              <p>Page introuvable.</p>
            </div>
          }
        />
      </Routes>
    </>
  );
}

export default App;
