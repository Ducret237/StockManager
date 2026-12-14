# StockManager

StockManager est une application Web Full-Stack de gestion d’inventaire développée avec **React** pour le frontend et **Django REST Framework** pour le backend.

L’application permet de gérer les produits, les catégories, les fournisseurs et les mouvements de stock, tout en intégrant une authentification par JWT, des permissions, des validations métier et des tests automatisés.

Ce document décrit la procédure permettant d’installer et d’exécuter le projet sur un ordinateur local.

---

## 1. Prérequis

Avant de commencer, assurez-vous d’avoir installé :

- Python 3
- Node.js
- npm
- Git

Pour vérifier les versions installées :

```bash
python --version
node -v
npm -v
git --version
```

---

## 2. Structure du projet

Le projet est organisé comme suit :

```text
StockManager/
│
├── backend/
│   ├── config/
│   ├── stock/
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

Le dossier `backend/` contient l’API REST développée avec Django REST Framework.

Le dossier `frontend/` contient l’interface utilisateur développée avec React et Vite.

---

# 3. Installation du backend

Ouvrir un terminal puis accéder au dossier backend :

```bash
cd backend
```

## 3.1 Créer l’environnement virtuel

Sous Windows :

```bash
python -m venv .venv
```

Activer l’environnement virtuel avec PowerShell :

```powershell
.\.venv\Scripts\Activate.ps1
```

Lorsque l’environnement est actif, le terminal doit afficher quelque chose comme :

```text
(.venv)
```

---

## 3.2 Installer les dépendances Python

Exécuter :

```bash
pip install -r requirements.txt
```

Cette commande installe notamment les dépendances utilisées par le backend :

- Django ;
- Django REST Framework ;
- Simple JWT ;
- django-cors-headers ;
- python-dotenv.

---

## 3.3 Configurer les variables d’environnement

Le projet utilise un fichier `.env` afin de ne pas conserver les informations sensibles directement dans le code source.

Un fichier `.env.example` est fourni dans le dossier `backend/`.

Créer une copie de ce fichier sous le nom :

```text
.env
```

Sous PowerShell, cette opération peut être réalisée avec :

```powershell
Copy-Item .env.example .env
```

Le fichier doit contenir les variables suivantes :

```env
DJANGO_SECRET_KEY=votre-cle-secrete-django
DJANGO_DEBUG=True
DJANGO_ALLOWED_HOSTS=127.0.0.1,localhost
```

Remplacer :

```text
votre-cle-secrete-django
```

par une clé secrète utilisée uniquement dans votre environnement local.

Le fichier `.env` est exclu du dépôt Git grâce au fichier `.gitignore` et ne doit pas être publié.

---

## 3.4 Appliquer les migrations

Exécuter :

```bash
python manage.py migrate
```

Cette commande crée ou met à jour les tables de la base de données nécessaires au fonctionnement de l’application.

Le projet utilise **SQLite** comme base de données dans l’environnement de développement.

Le fichier de base de données local n’est pas inclus dans le dépôt Git.

---

## 3.5 Créer un compte administrateur facultatif

Si un accès à l’interface d’administration Django est nécessaire, exécuter :

```bash
python manage.py createsuperuser
```

Suivre ensuite les instructions affichées dans le terminal.

Cette étape est facultative pour l’utilisation normale de StockManager.

---

# 4. Démarrer le backend

Toujours dans le dossier :

```text
backend
```

et avec l’environnement virtuel activé, exécuter :

```bash
python manage.py runserver
```

Le serveur Django est accessible par défaut à l’adresse :

```text
http://127.0.0.1:8000/
```

L’API REST est disponible à partir de :

```text
http://127.0.0.1:8000/api/
```

Parmi les principaux endpoints utilisés par l’application :

```text
/api/categories/
/api/fournisseurs/
/api/produits/
/api/mouvements/
/api/register/
/api/me/
/api/token/
/api/token/refresh/
```

Laisser ce terminal ouvert pendant l’utilisation de l’application.

---

# 5. Installation du frontend

Ouvrir un **deuxième terminal** depuis la racine du projet puis accéder au dossier frontend :

```bash
cd frontend
```

Installer les dépendances JavaScript :

```bash
npm install
```

Cette commande installe les dépendances définies dans `package.json`, notamment :

- React ;
- React Router ;
- Axios ;
- Vite ;
- Vitest ;
- React Testing Library.

---

# 6. Démarrer le frontend

Dans le dossier :

```text
frontend
```

exécuter :

```bash
npm run dev
```

Vite affiche ensuite une adresse similaire à :

```text
http://localhost:5173/
```

Ouvrir cette adresse dans un navigateur Web.

Le frontend communique actuellement avec l’API Django à l’adresse :

```text
http://127.0.0.1:8000/api/
```

Cette adresse est configurée dans :

```text
frontend/src/api.js
```

---

# 7. Exécution complète de StockManager

Pour utiliser l’application, deux terminaux doivent être actifs simultanément.

## Terminal 1 — Backend

Depuis la racine du projet :

```bash
cd backend
```

Activer l’environnement virtuel :

```powershell
.\.venv\Scripts\Activate.ps1
```

Puis lancer Django :

```bash
python manage.py runserver
```

## Terminal 2 — Frontend

Depuis la racine du projet :

```bash
cd frontend
```

Puis lancer Vite :

```bash
npm run dev
```

Ensuite, ouvrir dans le navigateur :

```text
http://localhost:5173/
```

Le backend doit rester actif pendant l’utilisation de l’application afin que React puisse communiquer avec l’API REST.

---

# 8. Création d’un compte

Lors de la première utilisation :

1. ouvrir l’application ;
2. accéder à la page **Créer un compte** ;
3. saisir un nom d’utilisateur ;
4. saisir une adresse courriel ;
5. saisir un mot de passe ;
6. confirmer le mot de passe ;
7. cliquer sur **Créer mon compte**.

Le backend effectue plusieurs validations avant la création du compte, notamment :

- présence du nom d’utilisateur ;
- longueur minimale du nom d’utilisateur ;
- unicité du nom d’utilisateur ;
- validité et unicité du courriel ;
- longueur minimale du mot de passe ;
- correspondance entre le mot de passe et sa confirmation.

Après la création du compte, l’utilisateur peut accéder à la page de connexion.

---

# 9. Connexion

Pour se connecter :

1. saisir le nom d’utilisateur ;
2. saisir le mot de passe ;
3. cliquer sur **Se connecter**.

L’authentification repose sur des **JSON Web Tokens (JWT)**.

Après une authentification réussie, l’application obtient :

- un Access Token ;
- un Refresh Token.

L’Access Token est automatiquement ajouté aux requêtes protégées grâce à un intercepteur Axios.

Lorsqu’il expire, l’application tente automatiquement d’obtenir un nouveau token à partir du Refresh Token.

Si le renouvellement échoue, l’utilisateur est redirigé vers la page de connexion.

Une gestion de l’inactivité est également intégrée : une session active est fermée après **10 minutes d’inactivité**.

---

# 10. Exécution des tests backend

Depuis le dossier :

```text
backend
```

exécuter :

```bash
python manage.py test
```

Les tests backend vérifient notamment :

- la récupération de la liste des produits ;
- la protection des endpoints nécessitant une authentification ;
- les entrées de stock ;
- les sorties de stock ;
- le refus d’une sortie lorsque le stock est insuffisant ;
- l’interdiction de modifier directement la quantité d’un produit ;
- la création d’un compte utilisateur ;
- la récupération de l’utilisateur connecté avec `/api/me/`.

Si les tests réussissent, Django affiche :

```text
OK
```

---

# 11. Exécution des tests frontend

Depuis le dossier :

```text
frontend
```

Pour exécuter les tests en mode interactif :

```bash
npm test
```

Pour exécuter l’ensemble des tests une seule fois :

```bash
npm run test:run
```

Les tests frontend utilisent :

- Vitest ;
- React Testing Library ;
- `user-event` ;
- jsdom.

Les tests présents dans le dépôt permettent notamment de vérifier l’affichage et les interactions de certaines interfaces ainsi que l’enregistrement d’un mouvement de stock.

---

# 12. Arrêter l’application

Pour arrêter le serveur Django :

```text
Ctrl + C
```

Pour arrêter le serveur Vite :

```text
Ctrl + C
```

Les deux commandes doivent être exécutées dans les terminaux correspondants.

---

# 13. Résumé des commandes principales

## Backend

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
python manage.py runserver
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Tests

Backend :

```bash
cd backend
python manage.py test
```

Frontend :

```bash
cd frontend
npm run test:run
```

---

## Technologies principales

### Frontend

- React
- JavaScript
- Vite
- React Router
- Axios
- CSS
- Vitest
- React Testing Library

### Backend

- Python
- Django
- Django REST Framework
- Simple JWT
- django-cors-headers
- python-dotenv

### Base de données

- SQLite

### Sécurité et authentification

- JSON Web Tokens (JWT)
- Access Token
- Refresh Token
- Permissions Django REST Framework
- Routes React protégées
- Validation des données côté serveur
- Gestion automatique de l’expiration des tokens
- Déconnexion après inactivité

### Fonctionnalités principales

- création de compte ;
- connexion sécurisée ;
- gestion des produits ;
- gestion des catégories ;
- gestion des fournisseurs ;
- gestion des entrées et sorties de stock ;
- historique des mouvements ;
- association des mouvements aux utilisateurs ;
- tableau de bord ;
- indicateurs de stock faible ;
- indicateurs de rupture de stock ;
- validation des règles métier ;
- tests automatisés Front-End et Back-End.

---

## Auteur

Projet réalisé dans le cadre du cours **Développement d’applications Web** à l’Université du Québec en Outaouais (UQO).

**Automne 2026.**