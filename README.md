# Billetterie API

API REST de gestion d'événements et de réservations développée avec **NestJS**, **TypeScript**, **MongoDB** et **Mongoose**.

## 1. Présentation

Ce projet consiste à développer une API REST permettant de :

- Gérer les événements.
- Gérer les catégories de billets et leurs capacités.
- Créer et consulter les réservations.
- Annuler une réservation et restituer les places disponibles.
- Vérifier la disponibilité des billets avant chaque réservation.

## 2. Technologies utilisées

- **Backend :** NestJS, TypeScript, Node.js
- **Base de données :** MongoDB
- **ODM :** Mongoose
- **Validation :** class-validator, class-transformer
- **Tests :** Jest, Supertest
- **Conteneurisation :** Docker Compose
- **Gestion de configuration :** @nestjs/config

## 3. Installation

Cloner le projet :

```bash
git clone <URL_DU_REPOSITORY>
cd billetterie-api
```

Installer les dépendances :

```bash
npm install
```

## 4. Configuration

Créer un fichier `.env` à partir de `.env.example` :

```bash
cp .env.example .env
```

Configurer les variables d'environnement :

```env
PORT=3000
MONGODBURI=mongodb://localhost:27017/billetterie
NODEENV=development
```

Adapter l'URI MongoDB selon votre configuration Docker.

## 5. Lancement de MongoDB

Démarrer MongoDB avec Docker Compose :

```bash
docker compose up -d
```

## 6. Lancement de l'application

Mode développement :

```bash
npm run start:dev
```

Compilation :

```bash
npm run build
```

## 7. Initialisation de la base de données

Exécuter le script de seed :

```bash
npm run seed
```

Le seed permet d'insérer des données de démonstration sans créer de doublons lors des exécutions répétées.

## 8. Fonctionnalités et endpoints

### Événements

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/events` | Créer un événement |
| GET | `/events` | Récupérer les événements |
| GET | `/events/:id` | Consulter un événement |
| PATCH | `/events/:id` | Modifier un événement |
| DELETE | `/events/:id` | Supprimer un événement |

La liste des événements prend en charge les filtres, la recherche et la pagination.

### Réservations

| Méthode | Endpoint | Description |
|---|---|---|
| POST | `/reservations` | Créer une réservation |
| GET | `/reservations` | Lister les réservations |
| GET | `/reservations/:id` | Consulter une réservation |
| PATCH | `/reservations/:id/cancel` | Annuler une réservation |

*Vérifier les routes exactes dans les contrôleurs avant publication.*

## 9. Règles métier

- Vérifier l'existence de l'événement avant une réservation.
- Vérifier l'existence de la catégorie de billets.
- Vérifier la disponibilité du stock.
- Décrémenter le stock après une réservation valide.
- Restituer les places après une annulation.
- Empêcher la double annulation d'une réservation.

## 10. Validation et gestion des requêtes

- Validation globale des DTO avec `ValidationPipe`.
- Utilisation d'un pipe personnalisé pour valider les identifiants MongoDB.
- Utilisation d'un Logging Interceptor pour enregistrer la méthode HTTP, la route, le statut et la durée de traitement.

## 11. Tests

Exécuter les tests :

```bash
npm test
```

Exécuter les tests en mode watch :

```bash
npm run test:watch
```

Exécuter les tests avec couverture :

```bash
npm run test:cov
```

## 12. Documentation

Les diagrammes d'architecture, de modélisation MongoDB et les schémas Mongoose sont disponibles dans le dossier `docs/` (à compléter).

## 13. Auteur

Projet réalisé dans le cadre d'un exercice de développement Backend avec NestJS.