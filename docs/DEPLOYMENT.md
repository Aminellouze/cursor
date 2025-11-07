# 🚀 Guide de Déploiement

Ce guide vous explique comment déployer votre plateforme e-learning en production.

## 📋 Options de Déploiement

### Option 1 : Vercel (Frontend) + Railway (Backend) ⭐ Recommandé

#### Frontend sur Vercel

1. **Créer un compte sur [Vercel](https://vercel.com)**

2. **Importer votre repository**
   - Connectez votre compte GitHub
   - Sélectionnez votre repository

3. **Configuration**
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **Variables d'environnement**
   ```
   VITE_API_URL=https://votre-backend.railway.app/api
   VITE_SUPABASE_URL=https://votre-projet.supabase.co
   VITE_SUPABASE_ANON_KEY=votre_anon_key
   ```

5. **Déployer** 🚀

#### Backend sur Railway

1. **Créer un compte sur [Railway](https://railway.app)**

2. **Nouveau projet**
   - New Project → Deploy from GitHub repo
   - Sélectionnez votre repository

3. **Configuration**
   - Root Directory: `backend`
   - Start Command: `npm start`

4. **Variables d'environnement**
   ```
   NODE_ENV=production
   PORT=5000
   SUPABASE_URL=...
   SUPABASE_ANON_KEY=...
   SUPABASE_SERVICE_KEY=...
   CLOUDINARY_CLOUD_NAME=...
   CLOUDINARY_API_KEY=...
   CLOUDINARY_API_SECRET=...
   JWT_SECRET=...
   FRONTEND_URL=https://votre-frontend.vercel.app
   ```

5. **Générer un domaine public**

6. **Déployer** 🚀

### Option 2 : Render (Full Stack)

#### Frontend

1. Créez un nouveau **Static Site**
2. Build Command: `cd frontend && npm install && npm run build`
3. Publish Directory: `frontend/dist`
4. Ajoutez les variables d'environnement

#### Backend

1. Créez un nouveau **Web Service**
2. Build Command: `cd backend && npm install`
3. Start Command: `cd backend && npm start`
4. Ajoutez les variables d'environnement

### Option 3 : Netlify (Frontend) + Render (Backend)

Configuration similaire à Vercel/Railway.

## 🔒 Configuration de Production

### 1. Supabase

Assurez-vous que :
- ✅ Row Level Security (RLS) est activé sur toutes les tables
- ✅ Les politiques RLS sont correctement configurées
- ✅ Les migrations sont exécutées

### 2. Cloudinary

- Configurez les presets d'upload
- Limitez les tailles de fichiers
- Activez la modération automatique si nécessaire

### 3. Variables d'Environnement

⚠️ **CRITIQUE** : Ne jamais exposer vos clés secrètes !

**Backend (.env en production):**
```env
NODE_ENV=production
PORT=5000
SUPABASE_URL=...
SUPABASE_SERVICE_KEY=...  # Ne jamais exposer côté client !
CLOUDINARY_API_SECRET=...  # Ne jamais exposer côté client !
JWT_SECRET=...  # Générez un nouveau secret fort !
```

**Frontend (.env.production):**
```env
VITE_API_URL=https://votre-api.com/api
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...  # OK côté client
```

### 4. Sécurité

#### CORS

Dans `backend/src/server.js`, mettez à jour :
```javascript
app.use(cors({
    origin: 'https://votre-frontend.vercel.app',
    credentials: true
}));
```

#### Rate Limiting

Installez et configurez `express-rate-limit` :
```bash
npm install express-rate-limit
```

```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limite par IP
});

app.use('/api/', limiter);
```

#### Helmet

Déjà configuré dans le projet pour les headers de sécurité.

### 5. Performance

#### Backend

- ✅ Compression activée
- ✅ Utilisez un CDN pour les assets statiques
- ⚠️ Configurez le caching des réponses API

#### Frontend

- ✅ Code splitting automatique avec Vite
- ✅ Lazy loading des images
- ⚠️ Utilisez un CDN (Vercel le fait automatiquement)

### 6. Monitoring

#### Backend

Utilisez des services comme :
- **Sentry** pour le tracking d'erreurs
- **LogRocket** pour les sessions utilisateur
- **New Relic** ou **DataDog** pour les performances

#### Frontend

- **Google Analytics** pour les analytics
- **Hotjar** pour l'analyse UX
- **Sentry** pour les erreurs JavaScript

## 🧪 Checklist Pré-Déploiement

- [ ] Toutes les variables d'environnement sont configurées
- [ ] Les migrations de base de données sont exécutées
- [ ] Les tests passent (si vous en avez)
- [ ] Le build frontend se termine sans erreurs
- [ ] Le build backend se termine sans erreurs
- [ ] CORS est configuré correctement
- [ ] Les URLs de production sont correctes
- [ ] Les clés API de production sont utilisées
- [ ] Rate limiting est activé
- [ ] Monitoring est configuré
- [ ] Backup de la base de données configuré

## 📊 Post-Déploiement

### 1. Tester l'Application

- ✅ Inscription d'un nouvel utilisateur
- ✅ Connexion
- ✅ Création d'un cours
- ✅ Inscription à un cours
- ✅ Upload de fichiers/vidéos
- ✅ Responsive design

### 2. Configurer les Backups

#### Supabase
- Activez les backups automatiques dans les settings

#### Cloudinary
- Configurez les archives automatiques

### 3. SSL/HTTPS

Vercel, Railway, et Render fournissent automatiquement des certificats SSL.

### 4. Domaine Personnalisé (Optionnel)

#### Sur Vercel
1. Allez dans Settings → Domains
2. Ajoutez votre domaine
3. Configurez les DNS selon les instructions

#### Sur Railway
1. Allez dans Settings → Networking
2. Ajoutez un custom domain
3. Configurez les DNS

## 🔄 CI/CD

### GitHub Actions (Optionnel)

Créez `.github/workflows/deploy.yml` :

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Install dependencies
        run: |
          cd frontend && npm install
          cd ../backend && npm install
      
      - name: Run tests
        run: |
          cd backend && npm test
      
      - name: Deploy to Vercel
        run: npx vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## 🐛 Dépannage en Production

### Logs Backend (Railway)

```bash
railway logs
```

### Logs Frontend (Vercel)

Consultez le dashboard Vercel → Deployments → View Logs

### Erreurs Courantes

#### "CORS Error"
✅ Vérifiez la configuration CORS dans `server.js`

#### "Cannot connect to database"
✅ Vérifiez les variables Supabase

#### "File upload failed"
✅ Vérifiez les credentials Cloudinary

## 📈 Scaling

### Base de Données (Supabase)
- Passez à un plan payant si nécessaire
- Optimisez les requêtes lentes
- Ajoutez des index sur les colonnes fréquemment utilisées

### Backend (Railway)
- Augmentez les ressources dans les settings
- Considérez du load balancing pour > 10k utilisateurs

### Frontend (Vercel)
- Automatiquement scalé par Vercel
- Utilisez ISR (Incremental Static Regeneration) si applicable

---

Félicitations ! Votre plateforme est maintenant en production ! 🎉

