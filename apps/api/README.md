# KÉPHALÉ CINÉ API

API REST complète de la plateforme OTT panafricaine KÉPHALÉ CINÉ construite avec NestJS.

## 🚀 Démarrage rapide

### Prérequis

- Node.js 18+ et pnpm
- PostgreSQL 14+
- Redis 7+
- MinIO (ou AWS S3)

### Installation

```bash
# Installer les dépendances
pnpm install

# Générer le client Prisma
pnpm prisma:generate

# Lancer les migrations
pnpm prisma:migrate

# Seed la base de données avec des données initiales
pnpm prisma:seed
```

### Lancer l'API en développement

```bash
pnpm dev
```

L'API sera disponible sur `http://localhost:3001`

## 📚 Documentation

### Swagger UI

La documentation interactive Swagger est disponible sur :
```
http://localhost:3001/api/docs
```

### Variables d'environnement

Créez un fichier `.env` à la racine du projet avec :

```env
# Base de données
DATABASE_URL="postgresql://user:password@localhost:5432/kephale_db?schema=public"

# JWT
JWT_SECRET="votre-secret-jwt-super-securise"
JWT_REFRESH_SECRET="votre-secret-refresh-super-securise"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Redis
REDIS_HOST="localhost"
REDIS_PORT="6379"
REDIS_PASSWORD=""

# MinIO / S3
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin"
S3_BUCKET="kephale-media"
S3_REGION="us-east-1"
S3_USE_SSL="false"

# API
API_PORT="3001"
NODE_ENV="development"

# CORS
CORS_ORIGIN="http://localhost:3000,http://localhost:3002,http://localhost:3003"

# Rate Limiting
RATE_LIMIT_TTL="60"
RATE_LIMIT_MAX="100"
```

## 🏗️ Architecture

### Modules

- **AuthModule** - Authentification JWT, gestion des sessions, RBAC
- **UsersModule** - Gestion des utilisateurs et profils spectateurs
- **VideosModule** - Catalogue de films, séries, épisodes, évaluations
- **SubscriptionsModule** - Plans d'abonnement et souscriptions
- **TransactionsModule** - Paiements, méthodes de paiement, historique

### Services communs

- **PrismaService** - Client Prisma ORM
- **RedisService** - Cache et stockage de sessions
- **S3Service** - Stockage de fichiers (vidéos, images)

### Sécurité

- **JWT avec Refresh Tokens** - Authentification stateless sécurisée
- **RBAC** - Système combiné roles + permissions directes
- **Rate Limiting** - Protection contre les abus
- **Validation des données** - class-validator sur tous les endpoints
- **Exception Filters** - Gestion d'erreurs centralisée
- **Logging** - Traçabilité complète des requêtes

## 📊 Base de données

### Schema Prisma

Le schéma complet est dans `prisma/schema.prisma` avec 50+ tables :

- **Utilisateurs** : Utilisateur, Role, Permission, ProfilSpectateur, ProfilCreateur
- **Contenu** : Film, Serie, Saison, Episode, Genre, Professionnel
- **Médias** : Media, SousTitre, PisteAudio
- **Engagement** : Evaluation, Commentaire, Favori, HistoriqueVisionnage
- **Monétisation** : PlanAbonnement, Abonnement, Transaction, MethodePaiement
- **Droits** : Licence, Contrat, Remuneration
- **Système** : Notification, LogAudit, SessionUtilisateur, TokenRefresh

### Commandes Prisma

```bash
# Générer le client Prisma
pnpm prisma:generate

# Créer une migration
pnpm prisma:migrate

# Ouvrir Prisma Studio (interface visuelle)
pnpm prisma:studio

# Seed la base de données
pnpm prisma:seed
```

## 🔐 Authentification

### Endpoints

```
POST /api/v1/auth/register      - Inscription
POST /api/v1/auth/login         - Connexion
POST /api/v1/auth/refresh       - Rafraîchir le token
POST /api/v1/auth/logout        - Déconnexion
POST /api/v1/auth/reset-request - Demande de réinitialisation
POST /api/v1/auth/reset-confirm - Confirmer réinitialisation
POST /api/v1/auth/verify-email  - Vérifier l'email
```

### Utilisation

```typescript
// 1. S'inscrire
POST /api/v1/auth/register
{
  "email": "user@example.com",
  "motDePasse": "password123",
  "prenom": "Jean",
  "nom": "Kouassi",
  "typeUtilisateur": "SPECTATEUR"
}

// 2. Se connecter
POST /api/v1/auth/login
{
  "email": "user@example.com",
  "motDePasse": "password123"
}

// Réponse:
{
  "accessToken": "eyJhbGc...",
  "refreshToken": "eyJhbGc...",
  "user": { ... }
}

// 3. Utiliser le token
GET /api/v1/users/me
Authorization: Bearer eyJhbGc...
```

## 👥 Utilisateurs de test

Après le seed, ces utilisateurs sont disponibles :

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| admin@kephale.com | admin123 | ADMIN |
| test@kephale.com | test123 | SPECTATEUR |

## 🎬 Endpoints principaux

### Utilisateurs

```
GET    /api/v1/users              - Lister utilisateurs (Admin)
GET    /api/v1/users/me           - Mon profil
GET    /api/v1/users/:id          - Un utilisateur
PATCH  /api/v1/users/:id          - Mettre à jour
DELETE /api/v1/users/:id          - Désactiver (Admin)
POST   /api/v1/users/:id/profils  - Créer profil spectateur
GET    /api/v1/users/:id/profils  - Lister profils
DELETE /api/v1/users/:id/profils/:profilId - Supprimer profil
```

### Vidéos

```
GET    /api/v1/videos/films         - Lister films
GET    /api/v1/videos/films/:id     - Détails film
POST   /api/v1/videos/films         - Créer film (Créateur/Admin)
PATCH  /api/v1/videos/films/:id     - Modifier film
DELETE /api/v1/videos/films/:id     - Supprimer film (Admin)
GET    /api/v1/videos/series        - Lister séries
GET    /api/v1/videos/series/:id    - Détails série
POST   /api/v1/videos/:type/:id/evaluations - Ajouter évaluation
GET    /api/v1/videos/:type/:id/evaluations - Lire évaluations
```

### Abonnements

```
GET    /api/v1/subscriptions/plans        - Plans disponibles
POST   /api/v1/subscriptions              - Souscrire
GET    /api/v1/subscriptions/me           - Mes abonnements
GET    /api/v1/subscriptions/me/current   - Abonnement actif
DELETE /api/v1/subscriptions/:id          - Annuler
GET    /api/v1/subscriptions/access/:type/:id - Vérifier accès
```

### Transactions

```
POST   /api/v1/transactions                    - Créer transaction
GET    /api/v1/transactions                    - Mes transactions
GET    /api/v1/transactions/stats              - Statistiques
GET    /api/v1/transactions/:id                - Détails
POST   /api/v1/transactions/payment-methods    - Ajouter méthode
GET    /api/v1/transactions/payment-methods/list - Lister méthodes
DELETE /api/v1/transactions/payment-methods/:id  - Supprimer méthode
```

## 🛠️ Scripts disponibles

```bash
pnpm dev              # Démarrer en mode développement
pnpm build            # Compiler pour production
pnpm start            # Démarrer en production
pnpm lint             # Linter le code
pnpm type-check       # Vérifier les types TypeScript
pnpm prisma:generate  # Générer client Prisma
pnpm prisma:migrate   # Lancer migrations
pnpm prisma:studio    # Interface visuelle DB
pnpm prisma:seed      # Seed la base de données
```

## 📝 TODO

- [ ] Intégration gateways de paiement africains (Orange Money, MTN, Wave)
- [ ] Service email (SendGrid/Mailgun) pour vérification/réinitialisation
- [ ] Transcoding vidéo avec FFmpeg
- [ ] Sous-titres automatiques avec Azure/Google Speech-to-Text
- [ ] Analytics avancés avec ClickHouse
- [ ] Recommandations avec ML (TensorFlow/PyTorch)
- [ ] CDN pour streaming optimisé
- [ ] Tests E2E avec Jest
- [ ] CI/CD avec GitHub Actions
- [ ] Monitoring avec Sentry/DataDog

## 📄 Licence

Propriétaire - KÉPHALÉ CINÉ © 2024
