# 📊 Schéma de Base de Données

## Vue d'ensemble

La base de données utilise **PostgreSQL** via **Supabase** et implémente un système complet de gestion d'apprentissage (LMS) avec les fonctionnalités suivantes :

- Gestion des utilisateurs avec rôles (étudiant, instructeur, admin)
- Catalogue de cours avec catégories
- Structure hiérarchique : Cours → Sections → Leçons
- Système de quiz et évaluations
- Suivi de progression et certificats
- Avis et commentaires
- Notifications

## 📋 Tables Principales

### 1. **users** - Utilisateurs
Extension de la table `auth.users` de Supabase.

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK, référence auth.users |
| email | VARCHAR(255) | Email unique |
| full_name | VARCHAR(255) | Nom complet |
| role | user_role | student, instructor, admin |
| avatar_url | TEXT | URL de l'avatar |
| bio | TEXT | Biographie |
| title | VARCHAR(255) | Titre professionnel |

**Relations:**
- Un utilisateur peut être instructeur de plusieurs cours
- Un utilisateur peut s'inscrire à plusieurs cours
- Un utilisateur peut laisser plusieurs avis

### 2. **categories** - Catégories de cours

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| name | VARCHAR(100) | Nom de la catégorie |
| slug | VARCHAR(100) | URL-friendly identifier |
| description | TEXT | Description |
| icon | VARCHAR(50) | Nom d'icône (react-icons) |
| color | VARCHAR(7) | Code couleur hex |
| parent_id | UUID | FK vers categories (pour sous-catégories) |
| display_order | INTEGER | Ordre d'affichage |

**Relations:**
- Une catégorie peut contenir plusieurs cours
- Une catégorie peut avoir des sous-catégories

### 3. **courses** - Cours

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| instructor_id | UUID | FK vers users |
| category_id | UUID | FK vers categories |
| title | VARCHAR(255) | Titre du cours |
| slug | VARCHAR(255) | URL-friendly identifier |
| description | TEXT | Description complète |
| what_you_will_learn | TEXT[] | Objectifs d'apprentissage |
| requirements | TEXT[] | Prérequis |
| level | course_level | beginner, intermediate, advanced, expert |
| thumbnail_url | TEXT | Image de couverture |
| price | DECIMAL(10,2) | Prix |
| status | course_status | draft, published, archived |
| average_rating | DECIMAL(3,2) | Note moyenne |
| enrollment_count | INTEGER | Nombre d'inscriptions |

**Relations:**
- Un cours appartient à un instructeur
- Un cours appartient à une catégorie
- Un cours contient plusieurs sections
- Un cours peut avoir plusieurs inscriptions
- Un cours peut avoir plusieurs avis

### 4. **sections** - Sections de cours

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| course_id | UUID | FK vers courses |
| title | VARCHAR(255) | Titre de la section |
| description | TEXT | Description |
| display_order | INTEGER | Ordre d'affichage |

**Relations:**
- Une section appartient à un cours
- Une section contient plusieurs leçons

### 5. **lessons** - Leçons

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| section_id | UUID | FK vers sections |
| course_id | UUID | FK vers courses |
| title | VARCHAR(255) | Titre de la leçon |
| type | lesson_type | video, article, quiz, assignment |
| content | TEXT | Contenu (pour articles) |
| video_url | TEXT | URL de la vidéo |
| video_duration | INTEGER | Durée en secondes |
| attachment_url | TEXT | Fichier attaché (PDF, etc.) |
| is_preview | BOOLEAN | Aperçu gratuit ? |
| display_order | INTEGER | Ordre d'affichage |

**Relations:**
- Une leçon appartient à une section
- Une leçon peut avoir un quiz associé
- Une leçon peut avoir plusieurs entrées de progression

### 6. **quizzes** - Quiz

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| lesson_id | UUID | FK vers lessons (optionnel) |
| course_id | UUID | FK vers courses |
| title | VARCHAR(255) | Titre du quiz |
| passing_score | INTEGER | Score de réussite (%) |
| time_limit | INTEGER | Limite de temps (minutes) |
| max_attempts | INTEGER | Nombre max de tentatives |

**Relations:**
- Un quiz peut être lié à une leçon
- Un quiz contient plusieurs questions
- Un quiz peut avoir plusieurs tentatives

### 7. **quiz_questions** - Questions de quiz

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| quiz_id | UUID | FK vers quizzes |
| question | TEXT | Question |
| question_type | VARCHAR(20) | multiple_choice, true_false, fill_blank |
| options | JSONB | Options de réponse |
| correct_answer | TEXT | Réponse correcte |
| explanation | TEXT | Explication |
| points | INTEGER | Points |

### 8. **enrollments** - Inscriptions aux cours

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| student_id | UUID | FK vers users |
| course_id | UUID | FK vers courses |
| status | enrollment_status | active, completed, cancelled |
| progress_percentage | INTEGER | Pourcentage de progression |
| last_accessed_lesson_id | UUID | Dernière leçon consultée |
| enrolled_at | TIMESTAMP | Date d'inscription |
| completed_at | TIMESTAMP | Date de complétion |
| certificate_issued | BOOLEAN | Certificat émis ? |

**Relations:**
- Une inscription lie un étudiant à un cours
- Une inscription peut avoir plusieurs progressions de leçons
- Une inscription peut avoir un certificat

### 9. **lesson_progress** - Progression des leçons

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| enrollment_id | UUID | FK vers enrollments |
| lesson_id | UUID | FK vers lessons |
| is_completed | BOOLEAN | Leçon complétée ? |
| watch_time | INTEGER | Temps visionné (secondes) |
| last_position | INTEGER | Dernière position vidéo |
| completed_at | TIMESTAMP | Date de complétion |

### 10. **quiz_attempts** - Tentatives de quiz

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| quiz_id | UUID | FK vers quizzes |
| student_id | UUID | FK vers users |
| enrollment_id | UUID | FK vers enrollments |
| score | INTEGER | Score (%) |
| total_questions | INTEGER | Nombre total de questions |
| correct_answers | INTEGER | Bonnes réponses |
| answers | JSONB | Détails des réponses |
| passed | BOOLEAN | Réussi ? |
| attempt_number | INTEGER | Numéro de tentative |

### 11. **certificates** - Certificats

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| enrollment_id | UUID | FK vers enrollments (unique) |
| student_id | UUID | FK vers users |
| course_id | UUID | FK vers courses |
| certificate_number | VARCHAR(100) | Numéro unique |
| pdf_url | TEXT | URL du PDF |
| issued_at | TIMESTAMP | Date d'émission |

### 12. **reviews** - Avis sur les cours

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| course_id | UUID | FK vers courses |
| student_id | UUID | FK vers users |
| enrollment_id | UUID | FK vers enrollments |
| rating | INTEGER | Note (1-5) |
| comment | TEXT | Commentaire |
| is_public | BOOLEAN | Public ? |
| helpful_count | INTEGER | Nombre de "utile" |

### 13. **comments** - Commentaires

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| course_id | UUID | FK vers courses |
| lesson_id | UUID | FK vers lessons (optionnel) |
| user_id | UUID | FK vers users |
| parent_id | UUID | FK vers comments (pour réponses) |
| content | TEXT | Contenu |
| is_instructor_reply | BOOLEAN | Réponse instructeur ? |
| upvotes | INTEGER | Votes positifs |

### 14. **wishlists** - Liste de souhaits

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| student_id | UUID | FK vers users |
| course_id | UUID | FK vers courses |
| created_at | TIMESTAMP | Date d'ajout |

### 15. **notifications** - Notifications

| Colonne | Type | Description |
|---------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK vers users |
| title | VARCHAR(255) | Titre |
| message | TEXT | Message |
| type | VARCHAR(50) | Type de notification |
| related_id | UUID | ID de l'entité liée |
| is_read | BOOLEAN | Lu ? |

## 🔐 Sécurité - Row Level Security (RLS)

Toutes les tables ont des politiques RLS activées pour :

1. **Isolation des données** : Les utilisateurs ne peuvent accéder qu'à leurs propres données
2. **Contrôle d'accès basé sur les rôles** : Permissions différentes pour student/instructor/admin
3. **Protection des contenus payants** : Seuls les étudiants inscrits peuvent accéder aux leçons

### Exemples de politiques :

- Les étudiants ne voient que leurs propres inscriptions
- Les instructeurs peuvent gérer uniquement leurs propres cours
- Les leçons non-preview ne sont visibles qu'aux étudiants inscrits
- Les administrateurs ont accès complet

## 🔄 Triggers et Fonctions

### 1. **update_updated_at_column()**
Mise à jour automatique du timestamp `updated_at` lors des modifications.

### 2. **update_course_stats()**
Mise à jour automatique des statistiques de cours :
- Nombre d'inscriptions
- Note moyenne
- Nombre d'avis

### 3. **update_enrollment_progress()**
Calcul automatique du pourcentage de progression lors de la complétion de leçons.

## 📈 Index

Des index sont créés sur :
- Clés étrangères pour optimiser les jointures
- Colonnes fréquemment utilisées dans les WHERE (status, slug, etc.)
- Colonnes utilisées pour le tri (display_order, created_at)

## 🚀 Migration

Pour initialiser la base de données :

1. Créer un projet Supabase
2. Exécuter `001_initial_schema.sql` dans l'éditeur SQL
3. Exécuter `002_rls_policies.sql` dans l'éditeur SQL

Les données de seed (catégories par défaut) sont incluses dans le premier script.

