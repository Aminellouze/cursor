# 🤝 Guide de Contribution

Merci de votre intérêt pour contribuer à TechLearn ! Ce guide vous aidera à démarrer.

## 🌟 Comment Contribuer

### 1. Fork & Clone

```bash
# Fork le repository sur GitHub
# Puis clonez votre fork
git clone https://github.com/votre-username/cursor.git
cd cursor
```

### 2. Créer une Branche

```bash
git checkout -b feature/ma-nouvelle-fonctionnalite
# ou
git checkout -b fix/correction-bug
```

### 3. Installer les Dépendances

```bash
# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 4. Développer

- Suivez les conventions de code existantes
- Commentez votre code si nécessaire
- Testez vos modifications

### 5. Commit

Utilisez des messages de commit clairs :

```bash
git commit -m "feat: ajout du système de notifications"
git commit -m "fix: correction de l'upload de fichiers"
git commit -m "docs: mise à jour du README"
```

**Convention des commits :**
- `feat:` - Nouvelle fonctionnalité
- `fix:` - Correction de bug
- `docs:` - Documentation
- `style:` - Formatting, point-virgules manquants, etc.
- `refactor:` - Refactoring du code
- `test:` - Ajout de tests
- `chore:` - Maintenance

### 6. Push & Pull Request

```bash
git push origin feature/ma-nouvelle-fonctionnalite
```

Puis créez une Pull Request sur GitHub.

## 📝 Guidelines

### Code Style

#### JavaScript/React

- Utilisez ES6+ features
- Préférez les arrow functions
- Utilisez `const` et `let`, jamais `var`
- Nommage : camelCase pour variables/fonctions, PascalCase pour composants
- Indentation : 4 espaces (ou 2 selon préférence du projet)

**Exemple :**
```javascript
const fetchCourses = async () => {
    try {
        const response = await api.get('/courses');
        return response.data;
    } catch (error) {
        console.error('Error fetching courses:', error);
        throw error;
    }
};
```

#### React Components

```jsx
// Préférez les functional components avec hooks
const CourseCard = ({ course }) => {
    const [isLiked, setIsLiked] = useState(false);

    return (
        <div className="card">
            <h3>{course.title}</h3>
            {/* ... */}
        </div>
    );
};

export default CourseCard;
```

### Structure des Fichiers

#### Backend

```
backend/src/
├── config/        # Configuration (Supabase, Cloudinary)
├── controllers/   # Logique métier
├── middleware/    # Middleware Express
├── routes/        # Définition des routes
├── services/      # Services (email, PDF, etc.)
├── validators/    # Validation des données
└── server.js      # Point d'entrée
```

#### Frontend

```
frontend/src/
├── components/    # Composants réutilisables
│   ├── ui/       # Composants UI de base
│   ├── layout/   # Layout components
│   └── ...
├── pages/        # Pages de l'application
├── context/      # React Context
├── hooks/        # Custom hooks
├── utils/        # Fonctions utilitaires
└── config/       # Configuration
```

### Tests

Si vous ajoutez une nouvelle fonctionnalité, pensez à ajouter des tests :

```javascript
describe('Course API', () => {
    it('should fetch all courses', async () => {
        const response = await request(app).get('/api/courses');
        expect(response.status).toBe(200);
        expect(response.body.success).toBe(true);
    });
});
```

## 🐛 Signaler un Bug

Utilisez le système d'Issues GitHub :

1. Recherchez si le bug n'a pas déjà été signalé
2. Créez une nouvelle issue avec :
   - Un titre descriptif
   - Les étapes pour reproduire
   - Le comportement attendu vs obtenu
   - Votre environnement (OS, navigateur, versions)
   - Screenshots si applicable

## 💡 Proposer une Fonctionnalité

1. Créez une issue avec le tag `enhancement`
2. Décrivez clairement la fonctionnalité
3. Expliquez pourquoi elle serait utile
4. Proposez une implémentation si possible

## 🎯 Priorités

Fonctionnalités les plus demandées :

- [ ] Système de paiement (Stripe)
- [ ] Application mobile (React Native)
- [ ] Live streaming de cours
- [ ] Forum communautaire
- [ ] Messagerie entre utilisateurs
- [ ] Gamification (badges, points)
- [ ] Support multilingue
- [ ] Mode hors ligne (PWA)

## 📚 Ressources

- [Documentation React](https://react.dev/)
- [Documentation Supabase](https://supabase.com/docs)
- [Documentation Express](https://expressjs.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## ❓ Questions ?

- Ouvrez une issue avec le tag `question`
- Rejoignez notre communauté Discord (à venir)

## 🙏 Remerciements

Merci à tous les contributeurs qui aident à améliorer TechLearn !

---

**Happy Coding! 🚀**

