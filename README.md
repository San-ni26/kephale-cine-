# KÉPHALÉ CINÉ 🎬

Plateforme panafricaine de streaming et de distribution cinématographique premium.

## 📋 Table des matières

- [Vue d'ensemble](#vue-densemble)
- [Architecture](#architecture)
- [Technologies](#technologies)
- [Installation](#installation)
- [Développement](#développement)
- [Structure du projet](#structure-du-projet)
- [Design System](#design-system)
- [API Documentation](#api-documentation)
- [Déploiement](#déploiement)

## 🎯 Vue d'ensemble

KÉPHALÉ CINÉ est une plateforme OTT (Over-The-Top) complète permettant :

- **Spectateurs** : Découvrir et visionner des films en streaming HD/4K
- **Créateurs** : Uploader, distribuer et monétiser leurs œuvres
- **Administrateurs** : Gérer la plateforme, le contenu et les utilisateurs

## 🏗 Architecture

### Monorepo Structure

```
app-kephale/
├── apps/
│   ├── viewer/          # Interface spectateurs (Next.js)
│   ├── studio/          # Interface créateurs (Next.js)
│   ├── admin/           # Interface admin (Next.js)
│   └── api/             # Backend API (NestJS)
├── packages/
│   ├── ui/              # Design system (shadcn/ui)
│   ├── types/           # Types TypeScript partagés
│   ├── config/          # Configurations partagées
│   ├── validation/      # Schémas de validation (Zod)
│   └── utils/           # Utilitaires communs
└── docker-compose.yml   # Services (PostgreSQL, Redis, MinIO)
```

### Services Infrastructure

- **PostgreSQL** : Base de données principale
- **Redis** : Cache et files d'attente
- **MinIO** : Stockage objet (S3-compatible)
- **FFmpeg** : Traitement vidéo

## 🛠 Technologies

### Frontend
- **Next.js 15** avec App Router
- **TypeScript** pour la sécurité des types
- **Tailwind CSS** + **shadcn/ui** pour l'interface
- **React Query** pour la gestion d'état serveur
- **Zustand** pour l'état client
- **Video.js** pour le lecteur vidéo HLS

### Backend
- **NestJS** avec architecture modulaire
- **Prisma ORM** pour la base de données
- **Passport JWT** pour l'authentification
- **Swagger** pour la documentation API
- **Bull** pour les tâches asynchrones

### DevOps
- **Turborepo** pour le monorepo
- **pnpm** pour la gestion des packages
- **Docker Compose** pour l'environnement local
- **ESLint** + **Prettier** pour le code

## 📦 Installation

### Prérequis

- Node.js ≥ 20.0.0
- pnpm ≥ 8.0.0
- Docker & Docker Compose

### Étapes

1. **Cloner le repository**
```bash
git clone https://github.com/votre-org/kephale-cine.git
cd kephale-cine
```

2. **Installer les dépendances**
```bash
pnpm install
```

3. **Configuration environnement**
```bash
cp .env.example .env
# Modifier .env selon vos besoins
```

4. **Démarrer les services Docker**
```bash
pnpm docker:up
```

5. **Générer le client Prisma**
```bash
cd apps/api
pnpm prisma:generate
pnpm prisma:migrate
```

6. **Seed la base de données** (optionnel)
```bash
pnpm prisma:seed
```

## 🚀 Développement

### Démarrer tous les services
```bash
pnpm dev
```

### Démarrer des services individuels
```bash
pnpm dev:viewer    # Port 3000
pnpm dev:studio    # Port 3002
pnpm dev:admin     # Port 3003
pnpm dev:api       # Port 3001
```

### URLs de développement
- **Viewer** : http://localhost:3000
- **Studio** : http://localhost:3002
- **Admin** : http://localhost:3003
- **API** : http://localhost:3001
- **API Docs** : http://localhost:3001/api/docs
- **Prisma Studio** : `pnpm db:studio`
- **MinIO Console** : http://localhost:9001

### Commandes utiles
```bash
pnpm build           # Build tous les projets
pnpm lint            # Linter
pnpm type-check      # Vérification TypeScript
pnpm clean           # Nettoyer les builds
pnpm db:migrate      # Migrations Prisma
```

## 📁 Structure du projet

### Apps

#### `/apps/viewer` - Interface Spectateurs
```
viewer/
├── src/
│   ├── app/              # Pages Next.js
│   ├── components/       # Composants React
│   ├── lib/              # Utilitaires
│   ├── hooks/            # Hooks personnalisés
│   └── store/            # État Zustand
```

#### `/apps/studio` - Interface Créateurs
Interface pour les réalisateurs et producteurs permettant de :
- Uploader des vidéos
- Gérer leur catalogue
- Suivre leurs revenus
- Analyser les statistiques

#### `/apps/admin` - Interface Administration
Dashboard pour gérer :
- Utilisateurs et permissions
- Modération du contenu
- Plans d'abonnement
- Transactions et paiements

#### `/apps/api` - Backend NestJS
```
api/
├── src/
│   ├── auth/             # Authentification JWT
│   ├── users/            # Gestion utilisateurs
│   ├── videos/           # Gestion vidéos
│   ├── subscriptions/    # Gestion abonnements
│   ├── transactions/     # Paiements
│   └── common/           # Services partagés
│       ├── prisma/       # Service Prisma
│       ├── redis/        # Service Redis
│       └── s3/           # Service S3
└── prisma/
    └── schema.prisma     # Schéma de base de données
```

### Packages

#### `/packages/ui` - Design System
Composants shadcn/ui customisés avec le thème KÉPHALÉ :
- Boutons, Cards, Formulaires
- Composants vidéo
- Navigation
- Layouts

#### `/packages/types` - Types TypeScript
Types partagés pour :
- Utilisateurs (User, CreatorProfile, ViewerProfile)
- Vidéos (Video, VideoFile, Subtitle)
- Abonnements (SubscriptionPlan, Subscription)
- Transactions (Transaction, PaymentMethod)

#### `/packages/validation` - Schémas Zod
Validation des données avec Zod pour :
- Formulaires
- API requests/responses
- Configuration

#### `/packages/utils` - Utilitaires
Fonctions communes :
- Formatage (dates, durées, devises)
- Validation (email, URL, etc.)
- Manipulation vidéo
- Gestion des chaînes

## 🎨 Design System

### Palette de couleurs

```typescript
{
  black: '#101010',    // Noir principal
  gold: '#D4A64A',     // Or - Accent principal
  purple: '#671E84',   // Violet - Accent secondaire
  ivory: '#F5F3EF',    // Ivoire - Texte clair
}
```

### Typographie
- **Sans-serif** : Inter (corps de texte)
- **Serif** : Playfair Display (titres)
- **Mono** : JetBrains Mono (code)

### Composants UI
Basés sur **shadcn/ui** avec customisation :
- Design premium et accessible
- Support dark mode
- Responsive mobile-first
- Animation fluide

## 📚 API Documentation

La documentation complète de l'API est disponible via Swagger :

**URL** : http://localhost:3001/api/docs

### Endpoints principaux

#### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/refresh` - Renouveler le token

#### Vidéos
- `GET /api/videos` - Liste des vidéos
- `GET /api/videos/:id` - Détails d'une vidéo
- `POST /api/videos` - Créer une vidéo
- `PUT /api/videos/:id` - Modifier une vidéo
- `POST /api/videos/:id/upload` - Upload multipart

#### Abonnements
- `GET /api/subscriptions/plans` - Plans disponibles
- `POST /api/subscriptions` - S'abonner
- `DELETE /api/subscriptions/:id` - Annuler

#### Transactions
- `GET /api/transactions` - Historique
- `POST /api/transactions` - Créer une transaction

## 🔒 Sécurité

- **JWT** pour l'authentification
- **Bcrypt** pour les mots de passe
- **Rate limiting** sur les endpoints
- **CORS** configuré
- **Validation** stricte des entrées
- **HTTPS** obligatoire en production

## 🚢 Déploiement

### Variables d'environnement

Configurer les variables suivantes en production :

```env
# Base de données
DATABASE_URL=

# Redis
REDIS_HOST=
REDIS_PORT=

# S3
S3_ENDPOINT=
S3_ACCESS_KEY=
S3_SECRET_KEY=

# JWT
JWT_SECRET=
JWT_REFRESH_SECRET=

# Paiements
STRIPE_SECRET_KEY=
PAYPAL_CLIENT_ID=
```

### Build Production
```bash
pnpm build
```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 👥 Contributeurs

- **Paul Koné** - Architecture & Développement

## 📄 License

Propriétaire - KÉPHALÉ CINÉ © 2024

---

**Made with ❤️ for African Cinema**
# keuphale-cine
