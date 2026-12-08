# StockManager

StockManager est une application Web Full-Stack de gestion d’inventaire développée avec **React** pour le frontend et **Django REST Framework** pour le backend.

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
├── Backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   └── stock/
│
├── Frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

# 3. Installation du backend

Ouvrir un terminal puis accéder au dossier backend :

```bash
cd StockManager_Backend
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

Cette commande installe les dépendances nécessaires au backend Django.

---

## 3.3 Configurer les variables d’environnement

Le projet utilise un fichier `.env` pour protéger certaines informations sensibles.

Créer un fichier :

```text
.env
```

dans le dossier `StockManager_Backend`.

Utiliser le fichier `.env.example` comme modèle.

Exemple :

```env
SECRET_KEY=votre-cle-secrete-django
DEBUG=True
```

Le fichier `.env` ne doit pas être ajouté au dépôt Git.

---

## 3.4 Appliquer les migrations

Exécuter :

```bash
python manage.py migrate
```

Cette commande crée ou met à jour les tables nécessaires dans la base de données.

---

## 3.5 Créer un compte administrateur facultatif

Si nécessaire :

```bash
python manage.py createsuperuser
```

Suivre ensuite les instructions affichées dans le terminal.

---

# 4. Démarrer le backend

Toujours dans :

```text
StockManager_Backend
```

avec l’environnement virtuel activé, exécuter :

```bash
python manage.py runserver
```

Le serveur Django est accessible par défaut à l’adresse :

```text
http://127.0.0.1:8000/
```

L’API est disponible à partir de :

```text
http://127.0.0.1:8000/api/
```

Laisser ce terminal ouvert pendant l’utilisation de l’application.

---

# 5. Installation du frontend

Ouvrir un **deuxième terminal** puis accéder au dossier frontend :

```bash
cd StockManager_Frontend
```

Installer les dépendances JavaScript :

```bash
npm install
```

Cette commande installe les dépendances définies dans `package.json`.

---

# 6. Démarrer le frontend

Dans :

```text
StockManager_Frontend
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

---

# 7. Exécution complète de StockManager

Pour utiliser l’application, deux terminaux doivent être actifs simultanément.

## Terminal 1 — Backend

```bash
cd StockManager_Backend
```

Activer l’environnement virtuel :

```powershell
.\.venv\Scripts\Activate.ps1
```

Puis :

```bash
python manage.py runserver
```

## Terminal 2 — Frontend

```bash
cd StockManager_Frontend
```

Puis :

```bash
npm run dev
```

Ensuite, ouvrir dans le navigateur l’adresse fournie par Vite, généralement :

```text
http://localhost:5173/
```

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

Après la création du compte, l’utilisateur est redirigé vers la page de connexion.

---

# 9. Connexion

Pour se connecter :

1. saisir le nom d’utilisateur ;
2. saisir le mot de passe ;
3. cliquer sur **Se connecter**.

Une authentification valide donne accès au Dashboard et aux fonctionnalités protégées de l’application.

---

# 10. Exécution des tests backend

Depuis le dossier :

```text
StockManager_Backend
```

exécuter :

```bash
python manage.py test
```

Si les tests réussissent, Django affiche :

```text
OK
```

---

# 11. Exécution des tests frontend

Depuis le dossier :

```text
StockManager_Frontend
```

Pour exécuter les tests en mode interactif :

```bash
npm test
```

Pour exécuter une seule fois l’ensemble des tests :

```bash
npm run test:run
```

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

---

# 13. Résumé des commandes principales

## Backend

```bash
cd StockManager_Backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

## Frontend

```bash
cd StockManager_Frontend
npm install
npm run dev
```

## Tests

Backend :

```bash
python manage.py test
```

Frontend :

```bash
npm run test:run
```

---

## Technologies principales

- React
- Vite
- Axios
- React Router
- Python
- Django
- Django REST Framework
- JWT
- SQLite
- Vitest
- React Testing Library

---

## Auteur

Projet réalisé dans le cadre du cours de développement d’applications Web à l’Université du Québec en Outaouais.

Automne 2026.