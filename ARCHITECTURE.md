# Architecture Technique - KÉPHALÉ CINÉ

## Vue d'ensemble

KÉPHALÉ CINÉ est construit comme un monorepo moderne avec Turborepo, permettant de partager du code entre plusieurs applications tout en gardant une base de code maintenable et scalable.

## Stack Technique Complète

### Infrastructure
```yaml
Base de données: PostgreSQL 16
Cache: Redis 7
Stockage: MinIO (S3-compatible)
Conteneurisation: Docker Compose
Transcoding: FFmpeg
```

### Backend (NestJS)
```yaml
Framework: NestJS 10
ORM: Prisma 5
Auth: Passport JWT
Documentation: Swagger/OpenAPI
Validation: class-validator + Zod
Jobs: Bull Queue
```

### Frontend (Next.js)
```yaml
Framework: Next.js 15 (App Router)
UI: shadcn/ui + Tailwind CSS
État: React Query + Zustand
Formulaires: React Hook Form
Player: Video.js (HLS)
```

## Architecture de Base de Données

### Modèles Principaux

#### Users & Profiles
```prisma
User
├── CreatorProfile (1:1) - Pour les créateurs de contenu
│   ├── studioName
│   ├── revenueSharePercentage
│   └── verified
└── ViewerProfile (1:1) - Pour les spectateurs
    ├── favoriteGenres
    ├── watchHistory
    └── watchlist
```

#### Vidéos
```prisma
Video
├── VideoFile[] (1:N) - Différentes qualités (360p, 720p, 1080p, 4K)
├── Subtitle[] (1:N) - Multi-langues
├── VideoRating[] (1:N)
├── Comment[] (1:N)
└── Monetization (embedded JSON)
    ├── type: FREE | SUBSCRIPTION | RENTAL | PURCHASE | HYBRID
    ├── pricing
    └── restrictions
```

#### Abonnements
```prisma
SubscriptionPlan
├── name, description
├── price, currency
├── billingPeriod: MONTHLY | QUARTERLY | YEARLY
├── features[]
└── videoAccess: ALL | PREMIUM | BASIC

Subscription
├── user
├── plan
├── status: ACTIVE | CANCELLED | EXPIRED
└── autoRenew
```

#### Transactions
```prisma
Transaction
├── type: SUBSCRIPTION | RENTAL | PURCHASE | REVENUE_SHARE
├── status: PENDING | COMPLETED | FAILED | REFUNDED
├── amount, currency
├── paymentProvider
└── metadata (JSON)
```

## Architecture API (NestJS)

### Structure Modulaire

```
api/src/
├── common/
│   ├── prisma/          # Service de base de données
│   ├── redis/           # Service de cache
│   ├── s3/              # Service de stockage
│   └── guards/          # Guards d'authentification
├── auth/
│   ├── strategies/      # JWT, Local strategies
│   ├── decorators/      # @CurrentUser, @Roles
│   └── guards/          # JwtAuthGuard, RolesGuard
├── users/
│   ├── controllers/     # API endpoints
│   ├── services/        # Logique métier
│   ├── dto/             # Data Transfer Objects
│   └── entities/        # Entités Prisma
├── videos/
│   ├── upload/          # Gestion uploads multipart
│   ├── transcoding/     # Service de transcoding FFmpeg
│   └── streaming/       # Génération HLS/DASH
├── subscriptions/
│   └── billing/         # Gestion de facturation
└── transactions/
    └── payments/        # Intégrations paiement
        ├── stripe/
        ├── paypal/
        └── mobile-money/
```

### Flux d'authentification JWT

```
1. POST /auth/login
   ↓
2. Vérification credentials (bcrypt)
   ↓
3. Génération JWT (access + refresh tokens)
   ↓
4. Stockage refresh token (Redis)
   ↓
5. Retour tokens au client
   ↓
6. Client stocke tokens (httpOnly cookies)
   ↓
7. Requêtes avec Authorization: Bearer {token}
   ↓
8. Guard JWT vérifie et décode le token
   ↓
9. @CurrentUser() injecte l'utilisateur
```

### Upload & Transcoding Vidéo

```
1. Client demande upload URL
   ↓
2. Serveur crée multipart upload (S3)
   ↓
3. Retour presigned URLs par partie
   ↓
4. Client upload chunks en parallèle
   ↓
5. Client signale fin d'upload
   ↓
6. Serveur complète multipart upload
   ↓
7. Job de transcoding ajouté (Bull Queue)
   ↓
8. Worker FFmpeg transcode en plusieurs qualités
   ↓
9. Génération manifests HLS/DASH
   ↓
10. Upload des segments transcodés (S3)
   ↓
11. Mise à jour status vidéo: READY
   ↓
12. Notification au créateur (WebSocket)
```

## Architecture Frontend

### Structure Next.js (App Router)

```
apps/viewer/src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── register/
│   ├── (main)/
│   │   ├── page.tsx           # Homepage
│   │   ├── browse/            # Catalogue
│   │   ├── watch/[id]/        # Player
│   │   ├── my-list/           # Watchlist
│   │   └── account/           # Paramètres
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                    # shadcn components
│   ├── video/
│   │   ├── VideoPlayer.tsx
│   │   ├── VideoCard.tsx
│   │   └── VideoGrid.tsx
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Sidebar.tsx
│   └── forms/
│       ├── LoginForm.tsx
│       └── SignupForm.tsx
├── lib/
│   ├── api/                   # Client API (axios)
│   ├── auth/                  # Auth helpers
│   └── utils/                 # Helpers
├── hooks/
│   ├── useAuth.ts
│   ├── useVideo.ts
│   └── useSubscription.ts
└── store/
    ├── authStore.ts           # Zustand auth
    └── playerStore.ts         # Zustand player state
```

### Gestion d'État

#### React Query (Serveur)
```typescript
// Fetch data avec cache automatique
const { data: videos, isLoading } = useQuery({
  queryKey: ['videos', filters],
  queryFn: () => api.videos.list(filters),
});

// Mutations avec invalidation automatique
const createVideo = useMutation({
  mutationFn: api.videos.create,
  onSuccess: () => {
    queryClient.invalidateQueries(['videos']);
  },
});
```

#### Zustand (Client)
```typescript
// État global simple
const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
}));
```

### Video Player (HLS)

```typescript
import videojs from 'video.js';
import 'videojs-contrib-hls';

const VideoPlayer: React.FC<{ videoUrl: string }> = ({ videoUrl }) => {
  useEffect(() => {
    const player = videojs('video-player', {
      controls: true,
      autoplay: false,
      preload: 'auto',
      fluid: true,
      sources: [{
        src: videoUrl,
        type: 'application/x-mpegURL'
      }],
      // Qualité adaptative automatique
      html5: {
        hls: {
          overrideNative: true
        }
      }
    });

    return () => player.dispose();
  }, [videoUrl]);

  return <video id="video-player" className="video-js" />;
};
```

## Packages Partagés

### @kephale/types
Types TypeScript complets pour toute la plateforme :
- Modèles de données (User, Video, etc.)
- DTOs (CreateVideoDto, UpdateUserDto, etc.)
- Enums (UserRole, VideoStatus, etc.)

### @kephale/validation
Schémas Zod pour validation côté client et serveur :
```typescript
import { z } from 'zod';

export const createVideoSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().min(10).max(5000),
  genres: z.array(z.string()).min(1).max(5),
  monetization: monetizationSchema,
});
```

### @kephale/utils
Fonctions utilitaires réutilisables :
```typescript
// Formatage
formatDuration(3661) // "1:01:01"
formatFileSize(1024 * 1024 * 50) // "50.00 MB"
formatCurrency(2999, 'XOF') // "2 999 FCFA"

// Validation
isValidEmail('user@example.com') // true
isStrongPassword('Pass123!') // true

// Vidéo
getVideoQuality(1920, 1080) // "1080p"
calculateBitrate(fileSize, duration) // bitrate en bps
```

### @kephale/config
Configuration centralisée :
```typescript
import { colors, typography, spacing } from '@kephale/config';

// Thème KÉPHALÉ
colors.gold // "#D4A64A"
colors.purple // "#671E84"

// Constants
VIDEO_QUALITIES // ['360p', '480p', '720p', '1080p', '4k']
PAGINATION.DEFAULT_LIMIT // 20
CACHE_TTL.MEDIUM // 300s
```

### @kephale/ui
Design system avec shadcn/ui :
```typescript
import { Button, Card, Dialog } from '@kephale/ui';

<Button variant="default">Action</Button>
<Button variant="outline">Annuler</Button>
<Button variant="secondary">Secondaire</Button>
```

## Sécurité

### Authentification
- JWT avec access token (15min) + refresh token (7 jours)
- Refresh tokens stockés dans Redis avec TTL
- Rotation automatique des tokens
- Logout révoque le refresh token

### Autorisation
```typescript
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.CREATOR, UserRole.ADMIN)
@Post('videos')
async createVideo(@CurrentUser() user: User) {
  // Seuls les créateurs et admins peuvent créer des vidéos
}
```

### Validation
- Validation côté client (Zod + React Hook Form)
- Validation côté serveur (class-validator)
- Sanitization des entrées
- Protection XSS/CSRF

### Rate Limiting
```typescript
@Throttle({ default: { limit: 10, ttl: 60000 } })
@Post('upload')
async uploadVideo() {
  // Max 10 uploads par minute
}
```

## Performance

### Cache Strategy

#### Redis Cache
```typescript
// Cache video metadata (1 heure)
await redis.set(`video:${id}`, JSON.stringify(video), 3600);

// Cache user session (7 jours)
await redis.set(`session:${userId}`, token, 604800);

// Cache trending videos (5 minutes)
await redis.set('trending', JSON.stringify(videos), 300);
```

#### Next.js Cache
```typescript
// Static Generation (ISR)
export const revalidate = 3600; // 1 heure

// Cache headers
export const dynamic = 'force-static';
```

### Optimisations

#### Images
- WebP pour les thumbnails/posters
- Lazy loading
- Responsive images (Next/Image)

#### Vidéos
- Adaptive Bitrate Streaming (HLS)
- CDN pour les segments vidéo
- Préchargement intelligent

#### Bundle
- Code splitting automatique (Next.js)
- Tree shaking
- Compression gzip/brotli

## Monitoring & Observabilité

### Logs
- Winston pour les logs structurés
- Rotation quotidienne des fichiers
- Niveaux: error, warn, info, debug

### Métriques
- Temps de réponse API
- Taux d'erreur
- Usage CPU/RAM
- Nombre de viewers actifs

### Alertes
- Erreurs critiques → Email/Slack
- Performances dégradées
- Capacité stockage

## Scalabilité

### Horizontal Scaling
```yaml
# API
- Load balancer (Nginx)
- Plusieurs instances Node.js
- Session partagée (Redis)

# Base de données
- Read replicas PostgreSQL
- Connection pooling (Prisma)

# Stockage
- CDN CloudFront/CloudFlare
- Multi-region S3

# Cache
- Redis Cluster
```

### Vertical Scaling
- Augmentation RAM/CPU par instance
- Optimisation queries SQL
- Indexation base de données

## CI/CD

### Pipeline
```yaml
1. Lint & Format (ESLint, Prettier)
2. Type checking (TypeScript)
3. Unit tests
4. Build
5. E2E tests
6. Deploy staging
7. Manual approval
8. Deploy production
```

### Environnements
- **Development** : Local avec Docker
- **Staging** : Pré-production
- **Production** : Multi-region

## Roadmap Technique

### Phase 1 (Actuelle)
✅ Architecture monorepo
✅ Design system
✅ API NestJS de base
✅ Authentification JWT
✅ Upload vidéo basique

### Phase 2
- [ ] Transcoding vidéo complet (FFmpeg)
- [ ] Player HLS avancé (qualité adaptative)
- [ ] Paiements (Stripe, PayPal)
- [ ] Abonnements récurrents
- [ ] Analytics de base

### Phase 3
- [ ] Mobile Money (Wave, Orange, MTN)
- [ ] Recommendations IA
- [ ] Live streaming
- [ ] Downloads offline
- [ ] Application mobile (React Native)

### Phase 4
- [ ] Social features (likes, commentaires, partage)
- [ ] Notifications push
- [ ] Multi-langue complète
- [ ] Sous-titres automatiques (IA)
- [ ] CDN custom

---

**Document maintenu par l'équipe technique KÉPHALÉ CINÉ**
