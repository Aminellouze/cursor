# 📡 Documentation API

Base URL: `http://localhost:5000/api`

## 🔐 Authentification

Toutes les routes protégées nécessitent un token JWT dans le header :
```
Authorization: Bearer <access_token>
```

## Endpoints

### Auth

#### POST /auth/signup
Créer un nouveau compte

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "Jean Dupont",
  "role": "student" // ou "instructor"
}
```

#### POST /auth/login
Se connecter

**Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {...},
    "profile": {...},
    "session": {...},
    "access_token": "..."
  }
}
```

#### GET /auth/me
Obtenir le profil de l'utilisateur connecté (Protégé)

### Catégories

#### GET /categories
Liste toutes les catégories

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [...]
}
```

### Cours

#### GET /courses
Liste tous les cours publiés

**Query Parameters:**
- `category` - Filtrer par ID de catégorie
- `level` - Filtrer par niveau (beginner, intermediate, advanced)
- `search` - Rechercher dans les titres
- `page` - Page (défaut: 1)
- `limit` - Résultats par page (défaut: 12)

#### GET /courses/:id
Détails d'un cours

#### POST /courses
Créer un cours (Instructeur uniquement)

**Body:**
```json
{
  "title": "Introduction à Python",
  "category_id": "uuid",
  "description": "...",
  "level": "beginner",
  "price": 49.99
}
```

#### PUT /courses/:id
Mettre à jour un cours

#### DELETE /courses/:id
Supprimer un cours

### Plus d'endpoints...

Consultez le code source dans `backend/src/routes/` pour la liste complète des endpoints disponibles.

## 📊 Codes de Statut

- `200` - Succès
- `201` - Créé
- `400` - Requête invalide
- `401` - Non authentifié
- `403` - Non autorisé
- `404` - Non trouvé
- `500` - Erreur serveur

## 🔄 Format de Réponse Standard

### Succès
```json
{
  "success": true,
  "data": {...}
}
```

### Erreur
```json
{
  "success": false,
  "error": "Message d'erreur"
}
```

