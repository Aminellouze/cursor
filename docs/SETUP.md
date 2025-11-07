# 🚀 Guide d'Installation Complet

Ce guide vous accompagne pas à pas dans l'installation et la configuration de la plateforme e-learning.

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js 18+** et npm (ou yarn)
- **Git**
- Un compte **Supabase** (gratuit)
- Un compte **Cloudinary** (gratuit)
- Un éditeur de code (VS Code recommandé)

## 🔧 Installation

### 1. Cloner le Repository

```bash
git clone https://github.com/votre-username/votre-repo.git
cd votre-repo
```

### 2. Configurer Supabase

#### A. Créer un projet Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez votre URL du projet et vos clés API

#### B. Exécuter les migrations SQL

1. Dans votre projet Supabase, allez dans **SQL Editor**
2. Créez une nouvelle requête
3. Copiez et collez le contenu de `backend/database/migrations/001_initial_schema.sql`
4. Exécutez la requête
5. Répétez avec `002_rls_policies.sql`

#### C. Vérifier les tables

Allez dans **Table Editor** et vérifiez que toutes les tables ont été créées :
- users
- categories
- courses
- sections
- lessons
- enrollments
- etc.

### 3. Configurer Cloudinary

1. Créez un compte sur [cloudinary.com](https://cloudinary.com)
2. Dans votre Dashboard, notez :
   - Cloud Name
   - API Key
   - API Secret

### 4. Configuration Backend

```bash
cd backend
npm install
```

Créez un fichier `.env` :

```env
# Server
PORT=5000
NODE_ENV=development

# Supabase
SUPABASE_URL=https://votre-projet.supabase.co
SUPABASE_ANON_KEY=votre_anon_key
SUPABASE_SERVICE_KEY=votre_service_role_key

# Cloudinary
CLOUDINARY_CLOUD_NAME=votre_cloud_name
CLOUDINARY_API_KEY=votre_api_key
CLOUDINARY_API_SECRET=votre_api_secret

# JWT
JWT_SECRET=un_secret_tres_securise_aleatoire

# Frontend URL
FRONTEND_URL=http://localhost:5173
```

### 5. Configuration Frontend

```bash
cd ../frontend
npm install
```

Créez un fichier `.env` :

```env
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre_anon_key
VITE_APP_NAME=TechLearn
```

### 6. Lancer l'Application

#### Terminal 1 - Backend :
```bash
cd backend
npm run dev
```

Le serveur démarrera sur `http://localhost:5000`

#### Terminal 2 - Frontend :
```bash
cd frontend
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## ✅ Vérification

### Tester le Backend

```bash
curl http://localhost:5000/health
```

Vous devriez voir :
```json
{
  "status": "ok",
  "timestamp": "...",
  "environment": "development"
}
```

### Tester le Frontend

1. Ouvrez `http://localhost:5173` dans votre navigateur
2. Vous devriez voir la page d'accueil de TechLearn
3. Cliquez sur "Inscription" et créez un compte

## 🐛 Résolution des Problèmes

### Erreur : "Missing Supabase configuration"

✅ **Solution** : Vérifiez que les variables d'environnement Supabase sont correctement définies dans votre fichier `.env`

### Erreur : "Port already in use"

✅ **Solution** : Changez le port dans `.env` ou tuez le processus existant :
```bash
# Sur Linux/Mac
lsof -ti:5000 | xargs kill -9

# Sur Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Erreur lors de l'upload de fichiers

✅ **Solution** : Vérifiez vos identifiants Cloudinary et assurez-vous que votre compte est actif

### Les tables Supabase n'apparaissent pas

✅ **Solution** : 
1. Vérifiez qu'il n'y a pas d'erreurs dans SQL Editor
2. Assurez-vous d'avoir exécuté les migrations dans le bon ordre
3. Vérifiez que vous êtes dans le bon projet Supabase

## 📱 Test avec des Données

### Créer un utilisateur administrateur

Après avoir créé votre premier compte, mettez-le en tant qu'admin dans Supabase :

1. Allez dans **Table Editor** → **users**
2. Trouvez votre utilisateur
3. Changez le champ `role` de `student` à `admin`

### Ajouter des cours de test

Vous pouvez maintenant vous connecter et créer des cours via l'interface instructeur.

## 🔐 Sécurité en Développement

⚠️ **Important** :
- Ne committez JAMAIS vos fichiers `.env`
- Utilisez des clés API de développement, pas de production
- Changez tous les secrets avant de déployer en production

## 📚 Prochaines Étapes

Une fois l'installation terminée :

1. Lisez [API.md](./API.md) pour comprendre les endpoints disponibles
2. Consultez [DEPLOYMENT.md](./DEPLOYMENT.md) pour déployer en production
3. Explorez le code source et personnalisez selon vos besoins

## 💬 Besoin d'Aide ?

Si vous rencontrez des problèmes :
1. Vérifiez les logs de la console (backend et frontend)
2. Consultez la documentation Supabase et Cloudinary
3. Ouvrez une issue sur GitHub avec les détails de votre problème

---

Bon développement ! 🚀

