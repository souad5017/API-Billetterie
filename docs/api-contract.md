# Contrat REST API – Billetterie

## 1. Présentation

Cette API REST permet de gérer les événements, les catégories de billets et les réservations.

**Base URL :**
```text
http://localhost:3000
```

Format des données : `JSON`

---

## 2. API Événements

### 2.1 Créer un événement

- **Méthode :** POST
- **Endpoint :** `/events`
- **Description :** Créer un nouvel événement.

**Body :**
```json
{
  "title": "Tech Conference 2027",
  "description": "Conference about web development",
  "date": "2027-03-15",
  "location": "Casablanca",
  "categories": [
    {
      "name": "VIP",
      "price": 500,
      "capacity": 100
    },
    {
      "name": "Standard",
      "price": 200,
      "capacity": 300
    }
  ]
}
```

**Réponses :**
- `201 Created` : événement créé.
- `400 Bad Request` : données invalides.

### 2.2 Consulter la liste des événements

- **Méthode :** GET
- **Endpoint :** `/events`
- **Description :** Retourner la liste des événements avec filtres et pagination.

**Paramètres de recherche :**

| Paramètre | Description |
|---|---|
| `category` | Filtrer par catégorie |
| `search` | Recherche textuelle |
| `startDate` | Date de début |
| `endDate` | Date de fin |
| `page` | Numéro de page |
| `limit` | Nombre de résultats |

**Exemple :**
```text
GET /events?category=VIP&page=1&limit=10
```

**Réponse :**
- `200 OK` : liste des événements.

### 2.3 Consulter un événement

- **Méthode :** GET
- **Endpoint :** `/events/:id`
- **Description :** Consulter un événement par son identifiant.

**Réponses :**
- `200 OK` : événement trouvé.
- `400 Bad Request` : identifiant invalide.
- `404 Not Found` : événement introuvable.

### 2.4 Modifier un événement

- **Méthode :** PATCH
- **Endpoint :** `/events/:id`
- **Description :** Modifier partiellement un événement.

**Body :**
```json
{
  "title": "Updated Conference"
}
```

**Réponses :**
- `200 OK` : événement modifié.
- `400 Bad Request` : données ou identifiant invalides.
- `404 Not Found` : événement introuvable.

### 2.5 Supprimer un événement

- **Méthode :** DELETE
- **Endpoint :** `/events/:id`
- **Description :** Supprimer un événement.

**Réponses :**
- `200 OK` : événement supprimé.
- `400 Bad Request` : identifiant invalide.
- `404 Not Found` : événement introuvable.

---

## 3. API Réservations

### 3.1 Créer une réservation

- **Méthode :** POST
- **Endpoint :** `/reservations`
- **Description :** Créer une réservation après vérification de l'événement, de la catégorie et du stock disponible.

**Body :**
```json
{
  "event": "EVENT_ID",
  "category": "VIP",
  "quantity": 2
}
```

**Règles métier :**
- Vérifier que l'événement existe.
- Vérifier que la catégorie existe.
- Vérifier que le stock est suffisant.
- Calculer le prix total.
- Décrémenter le stock disponible.

**Réponses :**
- `201 Created` : réservation créée.
- `400 Bad Request` : données invalides ou stock insuffisant.
- `404 Not Found` : événement introuvable ou catégorie inexistante.

### 3.2 Consulter les réservations

- **Méthode :** GET
- **Endpoint :** `/reservations`
- **Description :** Retourner la liste des réservations avec possibilité de filtrer par statut.

**Paramètre :**

| Paramètre | Description |
|---|---|
| `status` | Filtrer par statut (`confirmed` ou `cancelled`) |

**Exemple :**
```text
GET /reservations?status=confirmed
```

**Réponse :**
- `200 OK` : liste des réservations avec les informations utiles de l'événement associé.

### 3.3 Consulter une réservation

- **Méthode :** GET
- **Endpoint :** `/reservations/:id`
- **Description :** Consulter une réservation par son identifiant.

**Réponses :**
- `200 OK` : réservation trouvée.
- `400 Bad Request` : identifiant invalide.
- `404 Not Found` : réservation introuvable.

### 3.4 Annuler une réservation

- **Méthode :** PATCH
- **Endpoint :** `/reservations/:id/cancel`
- **Description :** Annuler une réservation et restituer les places au stock de l'événement.

**Règles métier :**
- Vérifier que la réservation existe.
- Empêcher une deuxième annulation.
- Modifier le statut en `cancelled`.
- Restituer la quantité réservée au stock.

**Réponses :**
- `200 OK` : réservation annulée.
- `400 Bad Request` : réservation déjà annulée ou identifiant invalide.
- `404 Not Found` : réservation introuvable ou événement associé introuvable.

---

## 4. Statuts des réservations

| Statut | Description |
|---|---|
| `confirmed` | Réservation confirmée |
| `cancelled` | Réservation annulée |

---

## 5. Codes HTTP utilisés

| Code | Signification |
|---|---|
| `200` | OK |
| `201` | Created |
| `400` | Bad Request |
| `404` | Not Found |
| `500` | Internal Server Error |

---

## 6. Validation et gestion des erreurs

Les données entrantes sont validées à l'aide des DTO, de `class-validator` et du `ValidationPipe` global.

Un pipe personnalisé vérifie la validité des identifiants MongoDB.

Les erreurs sont retournées avec un code HTTP approprié.