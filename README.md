# 🎓 Plateforme E-Learning

Une plateforme d'apprentissage en ligne moderne et complète spécialisée dans les domaines technologiques : robotique, programmation, cybersécurité, design 3D, impression 3D, intelligence artificielle, et plus encore.

## ✨ Fonctionnalités

### Pour les Étudiants
- 📚 Catalogue de cours avec recherche et filtres avancés
- 🎥 Lecteur vidéo intégré avec suivi de progression
- 📊 Dashboard personnel avec statistiques d'apprentissage
- 🏆 Système de certificats à la fin des cours
- ⭐ Système d'avis et de notation des cours
- 💬 Commentaires et discussions sur les cours

### Pour les Instructeurs
- 📝 Création et gestion de cours
- 📹 Upload de vidéos et de ressources
- 📈 Statistiques détaillées (inscriptions, revenus, engagement)
- 👥 Gestion des étudiants
- 📋 Création de quiz et d'évaluations

### Pour les Administrateurs
- 🔐 Gestion des utilisateurs et des rôles
- 📁 Gestion des catégories
- 📊 Analytics globaux de la plateforme
- ⚙️ Configuration de la plateforme

## 🛠️ Stack Technique

### Frontend
- **React.js** - Bibliothèque UI
- **Vite** - Build tool rapide
- **Tailwind CSS** - Framework CSS utility-first
- **React Router** - Navigation
- **Axios** - Client HTTP
- **React Player** - Lecteur vidéo
- **Chart.js / Recharts** - Graphiques
- **React Hook Form** - Gestion des formulaires
- **Zustand / Context API** - State management

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **PostgreSQL** - Base de données
- **Supabase** - Backend-as-a-Service (Auth, DB, Storage)
- **Cloudinary** - Stockage de fichiers et images
- **PDFKit** - Génération de certificats PDF
- **Express Validator** - Validation des données
- **JWT** - Authentification

### Services Externes
- **Supabase** - Authentification, base de données, stockage
- **Cloudinary** - Hébergement des images et vidéos
- **YouTube/Vimeo** - Hébergement vidéos alternatives (gratuit)

## 📂 Structure du Projet

```
.
├── frontend/                 # Application React
│   ├── src/
│   │   ├── components/      # Composants réutilisables
│   │   │   ├── layout/     # Navbar, Sidebar, Footer
│   │   │   ├── ui/         # Buttons, Cards, Inputs
│   │   │   ├── courses/    # Composants liés aux cours
│   │   │   ├── player/     # Lecteur vidéo
│   │   │   └── dashboard/  # Composants dashboard
│   │   ├── pages/          # Pages de l'application
│   │   │   ├── auth/       # Login, Signup
│   │   │   ├── courses/    # Catalogue, Détails, Player
│   │   │   ├── dashboard/  # Dashboard étudiant/instructeur
│   │   │   └── instructor/ # Gestion des cours
│   │   ├── context/        # React Context (Auth, Theme)
│   │   ├── hooks/          # Custom hooks
│   │   ├── utils/          # Fonctions utilitaires
│   │   └── config/         # Configuration API
│   └── package.json
│
├── backend/                 # API Node.js/Express
│   ├── src/
│   │   ├── config/         # Configuration (Supabase, Cloudinary)
│   │   ├── controllers/    # Logique des routes
│   │   ├── middleware/     # Auth, roles, error handling
│   │   ├── routes/         # Définition des routes
│   │   ├── services/       # Services (certificats, upload)
│   │   ├── validators/     # Validation des données
│   │   └── server.js       # Point d'entrée
│   ├── database/
│   │   └── migrations/     # Scripts SQL
│   └── package.json
│
└── docs/                   # Documentation
    ├── API.md             # Documentation API
    ├── DEPLOYMENT.md      # Guide de déploiement
    └── SETUP.md           # Guide d'installation
```

## 🚀 Installation et Configuration

### Prérequis
- Node.js 18+ et npm/yarn
- Compte Supabase (gratuit)
- Compte Cloudinary (gratuit)

### 1. Cloner le projet
```bash
git clone <votre-repo>
cd cursor
```

### 2. Configuration Backend

```bash
cd backend
npm install
```

Créer un fichier `.env` :
```env
# Server
PORT=5000
NODE_ENV=development

# Supabase
SUPABASE_URL=votre_supabase_url
SUPABASE_ANON_KEY=votre_supabase_anon_key
SUPABASE_SERVICE_KEY=votre_supabase_service_key

# Cloudinary
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret

# JWT
JWT_SECRET=votre_secret_tres_securise

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 3. Configuration Frontend

```bash
cd frontend
npm install
```

Créer un fichier `.env` :
```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=votre_supabase_url
VITE_SUPABASE_ANON_KEY=votre_supabase_anon_key
```

### 4. Initialiser la base de données

1. Créez un projet sur [Supabase](https://supabase.com)
2. Exécutez les migrations SQL dans l'éditeur SQL de Supabase :
   - `backend/database/migrations/001_initial_schema.sql`
   - `backend/database/migrations/002_rls_policies.sql`

### 5. Lancer l'application

**Backend** (terminal 1) :
```bash
cd backend
npm run dev
```

**Frontend** (terminal 2) :
```bash
cd frontend
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## 📚 Documentation Complète

- [Guide d'installation détaillé](./docs/SETUP.md)
- [Documentation de l'API](./docs/API.md)
- [Guide de déploiement](./docs/DEPLOYMENT.md)
- [Guide de contribution](./docs/CONTRIBUTING.md)

## 🎨 Domaines de Formation

La plateforme est spécialisée dans les domaines technologiques suivants :

- 🤖 **Robotique** - Conception et programmation de robots
- 💻 **Programmation** - Web, mobile, desktop (Python, JavaScript, etc.)
- 🔒 **Cybersécurité** - Sécurité informatique et ethical hacking
- 🎨 **Design 3D** - Modélisation et animation 3D
- 🖨️ **Impression 3D** - De la conception à l'impression
- 🧠 **Intelligence Artificielle** - Machine Learning, Deep Learning
- 📱 **Développement Mobile** - iOS, Android, React Native
- ☁️ **Cloud Computing** - AWS, Azure, GCP

## 🔐 Sécurité

- Authentification JWT sécurisée
- Row Level Security (RLS) avec Supabase
- Validation des données côté serveur
- Protection CORS
- Hashage des mots de passe
- Protection contre les injections SQL

## 📈 Évolutions Futures

- [ ] Système de paiement (Stripe)
- [ ] Live streaming de cours
- [ ] Application mobile (React Native)
- [ ] Forum communautaire
- [ ] Messagerie entre utilisateurs
- [ ] Système de badges et gamification
- [ ] API publique pour intégrations tierces
- [ ] Support multilingue (i18n)
- [ ] Mode hors ligne (PWA)

## 👥 Contribution

Les contributions sont les bienvenues ! Consultez le [guide de contribution](./docs/CONTRIBUTING.md).

## 📄 Licence

Ce projet est sous licence MIT.

## 📞 Support

Pour toute question ou problème, ouvrez une issue sur GitHub.

---

Développé avec ❤️ pour l'apprentissage technologique

