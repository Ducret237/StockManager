# StockManager

Application web de gestion d'inventaire — React (Vite) + Django REST Framework + SQLite en développement.

> Copie de préparation du portfolio. Elle n'est **pas encore publiée** : vérifier les tests et la sécurité avant GitHub. Les historiques Git originaux sont préservés séparément dans les dossiers sources.

## Structure

- `backend/` : projet Django (`config`), application `stock`, migrations et API REST.
- `frontend/` : interface React, Vite, styles et pages.

## Démarrage local (Windows / PowerShell)

### API Django

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
# Remplacer DJANGO_SECRET_KEY dans .env par une clé de développement générée localement.
python manage.py migrate
python manage.py runserver
```

### Interface React (dans un autre terminal)

```powershell
cd frontend
npm install
npm run dev
```

La base de l'API est actuellement définie dans `frontend/src/api.js` à `http://127.0.0.1:8000/api/`.

## Notes avant publication

1. Aucun fichier `.env`, aucune base `db.sqlite3`, aucun environnement virtuel, aucun `node_modules` ni dossier `.git` historique n'est inclus dans cette archive de travail.
2. Les trois dépôts Git originaux ne sont pas modifiés. La stratégie de conservation ou d'intégration des historiques sera choisie avant publication.
3. Les imports `Styles/PremiumTheme.css` ont été corrigés pour les systèmes sensibles à la casse.
4. `backend/requirements.txt` a été converti d'UTF-16 vers UTF-8.
5. Le fonctionnement complet de cette nouvelle copie devra être testé avant diffusion.
