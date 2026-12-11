# Guide de Démarrage - KÉPHALÉ CINÉ

Ce guide vous accompagne pas à pas pour mettre en place l'environnement de développement.

## 📋 Prérequis

Vérifiez que vous avez les outils suivants installés :

```bash
node --version    # v20.0.0 ou supérieur
pnpm --version    # v8.0.0 ou supérieur
docker --version  # Version récente
```

Si vous n'avez pas ces outils :

### Installation Node.js
```bash
# macOS (Homebrew)
brew install node@20

# ou télécharger depuis https://nodejs.org
```

### Installation pnpm
```bash
npm install -g pnpm@latest
```

### Installation Docker
Téléchargez Docker Desktop depuis https://www.docker.com/products/docker-desktop

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo-url>
cd app-kephale
```

### 2. Installer les dépendances

```bash
pnpm install
```

Cette commande installe toutes les dépendances pour :
- Les 4 applications (viewer, studio, admin, api)
- Les 5 packages partagés (ui, types, config, validation, utils)

### 3. Configuration de l'environnement

```bash
cp .env.example .env
```

Éditez `.env` si nécessaire. Les valeurs par défaut fonctionnent pour le développement local.

### 4. Démarrer les services Docker

```bash
pnpm docker:up
```

Cette commande démarre :
- **PostgreSQL** sur le port `5432`
- **Redis** sur le port `6379`
- **MinIO** sur les ports `9000` (API) et `9001` (Console)

Vérifiez que les services sont démarrés :
```bash
docker ps
```

Vous devriez voir 3 conteneurs actifs :
- `kephale-postgres`
- `kephale-redis`
- `kephale-minio`

### 5. Initialiser la base de données

```bash
cd apps/api
pnpm prisma:generate
pnpm prisma:migrate
```

Cela va :
1. Générer le client Prisma
2. Créer les tables dans PostgreSQL

### 6. (Optionnel) Seed la base de données

```bash
pnpm prisma:seed
```

Crée des données de test :
- Utilisateurs de démo
- Plans d'abonnement
- Vidéos d'exemple

### 7. Démarrer les applications

#### Option A : Tout démarrer
```bash
pnpm dev
```

#### Option B : Démarrer individuellement

```bash
# Terminal 1 - API
pnpm dev:api

# Terminal 2 - Viewer
pnpm dev:viewer

# Terminal 3 - Studio (optionnel)
pnpm dev:studio

# Terminal 4 - Admin (optionnel)
pnpm dev:admin
```

## 🌐 Accéder aux applications

Après quelques secondes, les applications sont disponibles :

### Applications principales
- 🎬 **Viewer** : http://localhost:3000 - Interface spectateurs
- 🎥 **Studio** : http://localhost:3002 - Interface créateurs (à implémenter)
- ⚙️ **Admin** : http://localhost:3003 - Interface admin (à implémenter)
- 🔌 **API** : http://localhost:3001 - Backend

### Outils de développement
- 📚 **API Docs (Swagger)** : http://localhost:3001/api/docs
- 🗄️ **Prisma Studio** : `pnpm db:studio` puis http://localhost:5555
- 📦 **MinIO Console** : http://localhost:9001
  - Username: `kephale`
  - Password: `kephale_minio_password`

## 🔍 Vérification de l'installation

### Test de l'API
```bash
curl http://localhost:3001/api/health
```

Devrait retourner : `{"status":"ok"}`

### Test du Viewer
Ouvrez http://localhost:3000 dans votre navigateur.
Vous devriez voir la page d'accueil KÉPHALÉ CINÉ.

## 📝 Prochaines étapes

### 1. Explorer la structure
```bash
# Voir la structure du projet
tree -L 2 -I node_modules

# Ou explorer dans votre éditeur
code .
```

### 2. Lire la documentation
- `README.md` - Vue d'ensemble
- `ARCHITECTURE.md` - Architecture technique détaillée
- `AGENTS.md` - Guide des agents IA

### 3. Développer votre première fonctionnalité

Exemple : Ajouter une page "À propos"

```bash
# Dans apps/viewer/src/app/
mkdir about
touch about/page.tsx
```

```typescript
// apps/viewer/src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="container py-16">
      <h1 className="text-4xl font-bold">À propos de KÉPHALÉ CINÉ</h1>
      <p className="mt-4">Votre plateforme de streaming panafricaine</p>
    </div>
  );
}
```

Accédez à http://localhost:3000/about

## 🛠 Commandes utiles

### Développement
```bash
pnpm dev              # Démarrer tous les services
pnpm build            # Build production
pnpm lint             # Linter le code
pnpm type-check       # Vérifier TypeScript
pnpm clean            # Nettoyer les builds
```

### Base de données
```bash
pnpm db:migrate       # Appliquer les migrations
pnpm db:studio        # Ouvrir Prisma Studio
pnpm db:seed          # Peupler avec des données
```

### Docker
```bash
pnpm docker:up        # Démarrer les services
pnpm docker:down      # Arrêter les services
docker ps             # Voir les conteneurs actifs
docker logs <name>    # Voir les logs d'un conteneur
```

### Packages
```bash
# Ajouter une dépendance à une app
cd apps/viewer
pnpm add <package>

# Ajouter une dépendance à un package
cd packages/ui
pnpm add <package>

# Mise à jour des dépendances
pnpm update
```

## 🐛 Résolution de problèmes

### Les services Docker ne démarrent pas

```bash
# Arrêter tous les conteneurs
docker-compose down

# Nettoyer les volumes
docker-compose down -v

# Redémarrer
pnpm docker:up
```

### Le port 3000 (ou autre) est déjà utilisé

```bash
# Trouver le processus
lsof -i :3000

# Tuer le processus
kill -9 <PID>
```

### Erreur Prisma "Schema not found"

```bash
cd apps/api
pnpm prisma:generate
```

### Erreur de connexion à PostgreSQL

Vérifiez que Docker est bien démarré :
```bash
docker ps | grep postgres
```

Si absent, redémarrez :
```bash
pnpm docker:down
pnpm docker:up
```

### Les packages ne se résolvent pas

```bash
# Nettoyer et réinstaller
pnpm clean
rm -rf node_modules
pnpm install
```

## 🎓 Tutoriels

### Créer un nouveau composant UI

```typescript
// packages/ui/components/video-card.tsx
import { Card, CardContent } from './card';

export function VideoCard({ title, thumbnail }: VideoCardProps) {
  return (
    <Card className="overflow-hidden">
      <img src={thumbnail} alt={title} className="w-full h-48 object-cover" />
      <CardContent className="p-4">
        <h3 className="font-semibold">{title}</h3>
      </CardContent>
    </Card>
  );
}
```

Exporter dans `packages/ui/index.tsx` :
```typescript
export { VideoCard } from './components/video-card';
```

Utiliser dans une app :
```typescript
import { VideoCard } from '@kephale/ui';

<VideoCard title="Mon Film" thumbnail="/thumb.jpg" />
```

### Créer un nouveau endpoint API

```typescript
// apps/api/src/videos/videos.controller.ts
import { Controller, Get, Param } from '@nestjs/common';

@Controller('videos')
export class VideosController {
  @Get(':id')
  async getVideo(@Param('id') id: string) {
    return this.videosService.findOne(id);
  }
}
```

### Ajouter une page Next.js

```typescript
// apps/viewer/src/app/catalog/page.tsx
export default async function CatalogPage() {
  const videos = await fetch('http://localhost:3001/api/videos').then(r => r.json());
  
  return (
    <div className="grid grid-cols-4 gap-4">
      {videos.map(video => (
        <VideoCard key={video.id} {...video} />
      ))}
    </div>
  );
}
```

## 📚 Ressources

### Documentation officielle
- [Next.js](https://nextjs.org/docs)
- [NestJS](https://docs.nestjs.com)
- [Prisma](https://www.prisma.io/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Communauté
- Discord KÉPHALÉ CINÉ : [À créer]
- GitHub Issues : [Votre repo]/issues
- Stack Overflow : Tag `kephale-cine`

## 💡 Besoin d'aide ?

1. Consultez la documentation dans `/docs`
2. Vérifiez les issues GitHub existantes
3. Créez une nouvelle issue avec :
   - Description du problème
   - Étapes pour reproduire
   - Logs d'erreur
   - Votre environnement (OS, versions)

---

**Bon développement ! 🚀**
