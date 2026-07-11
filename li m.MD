# Boutik Lokal

Application de commerce local simplifié — catalogue de produits par catégorie et gestion de
commandes, développée en Laravel (API REST) + React (SPA).

## Technologies

- **Back-end :** Laravel 10, PHP, MySQL, Laravel Sanctum (authentification admin par token)
- **Front-end :** React + Vite, React Router, Axios, Bootstrap 5

## Fonctionnalités principales

- Catalogue de produits consultable publiquement, filtrable par catégorie
- Composition et envoi de commande (le total est recalculé côté serveur — jamais accepté du client)
- Authentification admin via Sanctum
- Gestion des produits (CRUD) et consultation des commandes réservées à l'admin

## Installation

### Back-end (`backend/`)

```bash
cd backend
composer install
composer require laravel/sanctum   # si pas déjà fait
cp .env.example .env
# renseigner DB_DATABASE=boutik_lokal dans .env, créer la base dans phpMyAdmin
php artisan key:generate
php artisan migrate
php artisan db:seed --class=BoutikLokalSeeder
php artisan test
php artisan serve
```

Compte admin de démonstration : `admin@boutiklokal.ht` / `password`

### Front-end (`frontend/`)

```bash
cd frontend
npm install
npm run dev
```

Adapter l'URL de l'API dans `frontend/src/api/axios.js` si le back-end ne tourne pas sur
`http://localhost:8000`.

## Sécurité

Le total de chaque commande est recalculé côté serveur à partir des prix réels en base
(`CommandeController@store`) — le total envoyé par le client n'est jamais utilisé tel quel.
Testé explicitement dans `tests/Feature/CommandeApiTest.php`.

## Tests

8 tests PHPUnit (`php artisan test` depuis `backend/`) couvrent le catalogue, la validation,
l'authentification des routes admin, et le recalcul sécurisé du total de commande.