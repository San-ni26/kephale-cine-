# Guide de dépannage - KÉPHALÉ CINÉ

## Problèmes courants et solutions

### 🖼️ Erreur: Images non configurées

**Erreur**: `hostname "images.unsplash.com" is not configured under images in your next.config.js`

**Solution**: 
```typescript
// apps/viewer/next.config.ts
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'images.unsplash.com',
      pathname: '/**',
    },
  ],
}
```

---

### 🔌 Erreur: Port déjà utilisé

**Erreur**: `EADDRINUSE: address already in use :::3000`

**Solution**:
```bash
# Trouver le processus utilisant le port
lsof -ti:3000

# Tuer le processus
kill -9 $(lsof -ti:3000)

# Ou redémarrer avec un autre port
pnpm dev:viewer -- --port 3001
```

---

### 🐳 Docker: Services ne démarrent pas

**Erreur**: Conteneurs Docker ne démarrent pas ou conflits de ports

**Solution**:
```bash
# Arrêter tous les conteneurs
docker-compose down

# Nettoyer les volumes
docker-compose down -v

# Redémarrer
docker-compose up -d

# Vérifier les logs
docker-compose logs -f
```

---

### 📦 pnpm: Dépendances manquantes

**Erreur**: `Module not found: Can't resolve 'lucide-react'`

**Solution**:
```bash
# Réinstaller toutes les dépendances
pnpm install

# Ou installer une dépendance spécifique
pnpm add lucide-react --filter @kephale/viewer

# Nettoyer et réinstaller
rm -rf node_modules
rm pnpm-lock.yaml
pnpm install
```

---

### 🗄️ Prisma: Erreur de migration

**Erreur**: `P3005: The database schema is not in sync with migration history`

**Solution**:
```bash
cd apps/api

# Réinitialiser la base de données (⚠️ perte de données)
pnpm prisma migrate reset

# Ou forcer la synchronisation
pnpm prisma db push

# Regénérer le client
pnpm prisma generate
```

---

### 🔐 Redis: Connexion échouée

**Erreur**: `Error: connect ECONNREFUSED 127.0.0.1:6379`

**Solution**:
```bash
# Vérifier que Docker tourne
docker ps

# Redémarrer Redis
docker-compose restart kephale_redis

# Vérifier les logs
docker logs kephale_redis
```

---

### ⚙️ TypeScript: Erreurs de compilation

**Erreur**: Erreurs TypeScript multiples

**Solution**:
```bash
# Vérifier les erreurs
cd apps/api  # ou apps/viewer
npx tsc --noEmit

# Nettoyer et rebuilder
pnpm clean
pnpm build

# Vérifier le tsconfig
cat tsconfig.json
```

---

### 🎨 Tailwind: Classes ne s'appliquent pas

**Erreur**: Styles Tailwind non appliqués

**Solution**:
```bash
# Vérifier la configuration Tailwind
cat apps/viewer/tailwind.config.ts

# Vérifier que globals.css est importé
# apps/viewer/src/app/layout.tsx devrait avoir:
import "./globals.css";

# Redémarrer le serveur dev
pnpm dev:viewer
```

---

### 🌐 CORS: Erreur d'origine

**Erreur**: `Access to fetch at 'http://localhost:3001' from origin 'http://localhost:3000' has been blocked by CORS`

**Solution**:
```typescript
// apps/api/src/main.ts
app.enableCors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
});
```

---

### 🔄 Turbo: Cache problématique

**Erreur**: Build ou dev ne reflète pas les changements

**Solution**:
```bash
# Nettoyer le cache Turbo
pnpm turbo clean

# Ou forcer un rebuild sans cache
pnpm build --force

# Nettoyer complètement
rm -rf .turbo
rm -rf node_modules/.cache
```

---

### 📝 Logs: Débugger l'application

**Consulter les logs**:
```bash
# Logs Docker
docker-compose logs -f [service]

# Logs Next.js (verbose)
DEBUG=* pnpm dev:viewer

# Logs NestJS (verbose)
cd apps/api
DEBUG=* pnpm dev
```

---

### 🔍 Variables d'environnement

**Erreur**: `DATABASE_URL is not defined`

**Solution**:
```bash
# Vérifier le fichier .env
cat .env

# Copier depuis l'exemple
cp .env.example .env

# Éditer avec vos valeurs
nano .env
```

**Variables requises**:
```env
# Base de données
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kephale_db"

# JWT
JWT_SECRET="votre-secret-jwt"
JWT_REFRESH_SECRET="votre-secret-refresh"

# Redis
REDIS_HOST="localhost"
REDIS_PORT="6379"

# S3/MinIO
S3_ENDPOINT="http://localhost:9000"
S3_ACCESS_KEY="minioadmin"
S3_SECRET_KEY="minioadmin"
```

---

## 🚨 Erreurs critiques

### Base de données corrompue

```bash
# Backup d'abord
docker exec kephale_postgres pg_dump -U postgres kephale_db > backup.sql

# Recréer la base
docker-compose down -v
docker-compose up -d
cd apps/api
pnpm prisma migrate deploy
pnpm prisma:seed
```

### Node modules corrompus

```bash
# Nettoyer complètement
rm -rf node_modules
rm -rf apps/*/node_modules
rm -rf packages/*/node_modules
rm pnpm-lock.yaml

# Réinstaller
pnpm install
```

### Git: Conflits

```bash
# Stasher les changements locaux
git stash

# Pull la dernière version
git pull

# Réappliquer vos changements
git stash pop

# Ou créer une nouvelle branche
git checkout -b fix/mon-fix
```

---

## 🆘 Support

### Ressources utiles

- **Documentation Next.js**: https://nextjs.org/docs
- **Documentation NestJS**: https://docs.nestjs.com
- **Documentation Prisma**: https://www.prisma.io/docs
- **Documentation Tailwind**: https://tailwindcss.com/docs

### Vérifier la santé du système

```bash
# Script de diagnostic
./scripts/health-check.sh

# Ou manuellement:
docker ps                  # Services Docker
pnpm --version            # Version pnpm
node --version            # Version Node
psql --version            # PostgreSQL installé
redis-cli ping            # Redis accessible
```

### Réinitialisation complète

```bash
# ⚠️ ATTENTION: Efface tout !
docker-compose down -v
rm -rf node_modules
rm -rf .turbo
rm -rf .next
rm pnpm-lock.yaml

# Recommencer from scratch
pnpm install
docker-compose up -d
cd apps/api && pnpm prisma migrate dev
pnpm dev:viewer
```

---

**Dernière mise à jour**: 11 décembre 2024
