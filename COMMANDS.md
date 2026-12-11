# Commandes KÉPHALÉ CINÉ - Guide de Référence Rapide

Guide de référence pour toutes les commandes utiles du projet.

## 🚀 Installation & Démarrage

```bash
# Installation complète
pnpm install

# Copier le fichier d'environnement
cp .env.example .env

# Démarrer Docker (PostgreSQL, Redis, MinIO)
pnpm docker:up

# Initialiser la base de données
cd apps/api
pnpm prisma:generate
pnpm prisma:migrate
pnpm prisma:seed  # Optionnel: données de test

# Démarrer tous les services
pnpm dev
```

## 🏃 Développement

### Démarrer les applications

```bash
# Toutes les apps en parallèle
pnpm dev

# Apps individuelles
pnpm dev:viewer    # Port 3000
pnpm dev:studio    # Port 3002
pnpm dev:admin     # Port 3003
pnpm dev:api       # Port 3001
```

### Build & Production

```bash
# Build tous les projets
pnpm build

# Build un projet spécifique
cd apps/viewer && pnpm build
cd apps/api && pnpm build

# Démarrer en mode production
pnpm start
```

### Qualité du Code

```bash
# Linter
pnpm lint
pnpm lint --fix  # Avec auto-fix

# Type checking
pnpm type-check

# Format (si configuré)
pnpm format
```

### Nettoyage

```bash
# Nettoyer les builds
pnpm clean

# Nettoyer complètement (avec node_modules)
rm -rf node_modules .next .turbo dist
pnpm install
```

## 💾 Base de Données (Prisma)

### Migrations

```bash
cd apps/api

# Créer une nouvelle migration
pnpm prisma migrate dev --name nom_migration

# Appliquer les migrations
pnpm prisma migrate deploy

# Reset la database (⚠️ DANGER)
pnpm prisma migrate reset

# Générer le client Prisma
pnpm prisma generate
```

### Studio & Seed

```bash
# Ouvrir Prisma Studio (GUI)
pnpm db:studio
# Accès: http://localhost:5555

# Peupler la DB avec des données
pnpm prisma:seed
```

### Introspection

```bash
# Synchroniser le schéma depuis la DB
pnpm prisma db pull

# Pousser le schéma vers la DB (dev uniquement)
pnpm prisma db push
```

## 🐳 Docker

### Gestion des Services

```bash
# Démarrer tous les services
pnpm docker:up
# ou
docker-compose up -d

# Arrêter tous les services
pnpm docker:down
# ou
docker-compose down

# Arrêter et supprimer les volumes
docker-compose down -v

# Redémarrer un service
docker-compose restart postgres
docker-compose restart redis
docker-compose restart minio
```

### Logs & Debug

```bash
# Voir les logs de tous les services
docker-compose logs

# Logs d'un service spécifique
docker-compose logs postgres
docker-compose logs -f redis  # En continu

# Voir les conteneurs actifs
docker ps

# Inspecter un conteneur
docker inspect kephale-postgres
```

### Accès aux Services

```bash
# PostgreSQL
docker exec -it kephale-postgres psql -U kephale -d kephale_cine

# Redis CLI
docker exec -it kephale-redis redis-cli

# Shell dans un conteneur
docker exec -it kephale-postgres bash
```

### Nettoyage Docker

```bash
# Supprimer les conteneurs arrêtés
docker container prune

# Supprimer les images non utilisées
docker image prune

# Supprimer les volumes non utilisés
docker volume prune

# Nettoyage complet (⚠️ ATTENTION)
docker system prune -a --volumes
```

## 📦 Gestion des Packages

### Ajouter des dépendances

```bash
# À la racine (workspace)
pnpm add <package> -w

# Dans une app spécifique
cd apps/viewer
pnpm add <package>

# Dans un package partagé
cd packages/ui
pnpm add <package>

# Dev dependency
pnpm add -D <package>
```

### Supprimer des dépendances

```bash
pnpm remove <package>
```

### Mettre à jour

```bash
# Voir les packages obsolètes
pnpm outdated

# Mettre à jour tous les packages
pnpm update

# Mettre à jour un package spécifique
pnpm update <package>

# Update interactif
pnpm update -i
```

## 🔧 Turbo (Monorepo)

### Cache

```bash
# Vider le cache Turbo
rm -rf .turbo

# Build sans cache
turbo run build --force

# Afficher les stats du cache
turbo run build --summarize
```

### Filtrage

```bash
# Exécuter une commande pour une app
turbo run build --filter=@kephale/viewer

# Exécuter pour plusieurs apps
turbo run dev --filter=@kephale/viewer --filter=@kephale/api

# Exécuter pour toutes les apps sauf une
turbo run build --filter=!@kephale/admin
```

## 🧪 Tests (à implémenter)

```bash
# Tests unitaires
pnpm test

# Tests avec coverage
pnpm test:coverage

# Tests en watch mode
pnpm test:watch

# Tests E2E
pnpm test:e2e
```

## 📊 Monitoring & Debug

### Logs

```bash
# Logs API
cd apps/api
tail -f logs/app.log

# Logs Next.js
cd apps/viewer
tail -f .next/server/app-build-manifest.json
```

### Performance

```bash
# Analyser le bundle Next.js
cd apps/viewer
ANALYZE=true pnpm build

# Profiler le build
NODE_OPTIONS='--inspect' pnpm build
```

## 🔐 Sécurité

### Variables d'environnement

```bash
# Vérifier les variables manquantes
grep -r "process.env" apps/ | grep -v "node_modules"

# Valider .env
pnpm dotenv-vault validate
```

### Audit de sécurité

```bash
# Scanner les vulnérabilités
pnpm audit

# Corriger automatiquement
pnpm audit --fix

# Rapport détaillé
pnpm audit --json > audit-report.json
```

## 📝 Git & Versioning

### Commits Conventionnels

```bash
# Format: type(scope): message

git commit -m "feat(viewer): add video player controls"
git commit -m "fix(api): resolve upload timeout issue"
git commit -m "docs: update README with new features"
git commit -m "refactor(ui): simplify button component"
git commit -m "chore: update dependencies"
```

Types:
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage, points-virgules
- `refactor`: Refactorisation
- `perf`: Amélioration performance
- `test`: Ajout de tests
- `chore`: Maintenance, config

### Branches

```bash
# Créer une branche feature
git checkout -b feature/video-recommendations

# Créer une branche fix
git checkout -b fix/upload-progress-bar

# Pousser et créer PR
git push -u origin feature/video-recommendations
```

## 🌍 Déploiement

### Variables de Production

```bash
# Vérifier les variables requises
NODE_ENV=production pnpm build

# Générer les secrets
openssl rand -base64 32  # JWT_SECRET
openssl rand -base64 32  # JWT_REFRESH_SECRET
```

### Build Production

```bash
# Build optimisé
NODE_ENV=production pnpm build

# Vérifier la taille des bundles
cd apps/viewer
pnpm build
du -sh .next/

# Démarrer en production
NODE_ENV=production pnpm start
```

### Docker Production

```bash
# Build les images
docker-compose -f docker-compose.prod.yml build

# Démarrer
docker-compose -f docker-compose.prod.yml up -d

# Logs
docker-compose -f docker-compose.prod.yml logs -f
```

## 🔍 Debugging

### Next.js

```bash
# Debug mode
NODE_OPTIONS='--inspect' pnpm dev:viewer

# Chrome DevTools
# Ouvrir chrome://inspect
```

### NestJS

```bash
# Debug mode
pnpm dev:api --debug

# Ou avec inspect
NODE_OPTIONS='--inspect' pnpm dev:api
```

### Prisma

```bash
# Logs de requêtes SQL
DATABASE_URL="...?connect_timeout=10&pool_timeout=10&socket_timeout=10" \
DEBUG="prisma:*" \
pnpm dev:api
```

## 📱 Utilitaires Rapides

### Ports utilisés

```bash
# Viewer:  3000
# API:     3001
# Studio:  3002
# Admin:   3003
# PostgreSQL: 5432
# Redis:   6379
# MinIO:   9000, 9001
# Prisma Studio: 5555

# Vérifier un port
lsof -i :3000

# Tuer un processus sur un port
kill -9 $(lsof -t -i:3000)
```

### Infos système

```bash
# Version Node
node -v

# Version pnpm
pnpm -v

# Espace disque
df -h

# Utilisation mémoire
free -h  # Linux
top      # macOS/Linux

# Processus Node actifs
ps aux | grep node
```

### Backup & Restore

```bash
# Backup PostgreSQL
docker exec kephale-postgres pg_dump -U kephale kephale_cine > backup.sql

# Restore PostgreSQL
docker exec -i kephale-postgres psql -U kephale kephale_cine < backup.sql

# Backup MinIO (via mc)
docker exec kephale-mc mc mirror myminio/kephale-videos ./backup-videos/
```

## 🆘 Troubleshooting Rapide

### Erreur: Port déjà utilisé

```bash
lsof -i :3000
kill -9 <PID>
```

### Erreur: Cannot find module

```bash
rm -rf node_modules
pnpm install
```

### Erreur: Prisma Client not generated

```bash
cd apps/api
pnpm prisma:generate
```

### Docker ne démarre pas

```bash
docker-compose down
docker system prune
pnpm docker:up
```

### Build échoue

```bash
pnpm clean
rm -rf node_modules .next
pnpm install
pnpm build
```

## 📚 Ressources

### Documentation locale

```bash
# Ouvrir la doc dans le navigateur
open README.md                # Vue d'ensemble
open GETTING_STARTED.md       # Installation
open ARCHITECTURE.md          # Architecture
open DESIGN_SYSTEM.md         # Design
open http://localhost:3001/api/docs  # API Swagger
```

### Logs importants

```bash
# API logs
tail -f apps/api/logs/*.log

# Next.js build logs
cat apps/viewer/.next/trace

# Docker logs
docker-compose logs -f
```

---

**Guide maintenu par l'équipe KÉPHALÉ CINÉ**
*Version 1.0 - Décembre 2024*
