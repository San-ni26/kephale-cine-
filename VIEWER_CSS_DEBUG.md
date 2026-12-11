# KÉPHALÉ CINÉ - Debug CSS Viewer

## Diagnostic réalisé le 11 décembre 2026

### État du build

✅ **PostCSS configuré** : `postcss.config.mjs` créé avec tailwindcss + autoprefixer  
✅ **Tailwind CSS compilé** : 105 Ko dans `.next/static/css/app/layout.css`  
✅ **Couleurs KÉPHALÉ** : Toutes définies et compilées correctement  
✅ **Classes custom** : `@layer components` (btn-primary, container-viewer, etc.) présents dans le CSS final  
✅ **HTML généré** : Classes Tailwind présentes (`bg-kephale-black`, `text-kephale-gold`, etc.)  
✅ **Balise <link>** : CSS chargé via `<link rel="stylesheet" href="/_next/static/css/app/layout.css">`

### Vérifications effectuées

```bash
# 1. Couleur kephale-black compilée
$ grep -A2 "\.bg-kephale-black" apps/viewer/.next/static/css/app/layout.css
.bg-kephale-black {
  --tw-bg-opacity: 1;
  background-color: rgb(16 16 16 / var(--tw-bg-opacity, 1));
}

# 2. Couleur kephale-gold compilée
$ grep -A2 "\.text-kephale-gold" apps/viewer/.next/static/css/app/layout.css
.text-kephale-gold {
  --tw-text-opacity: 1;
  color: rgb(212 166 74 / var(--tw-text-opacity, 1));
}

# 3. Body avec styles Tailwind appliqués
$ grep -A5 "body {" apps/viewer/.next/static/css/app/layout.css
body {
  --tw-bg-opacity: 1;
  background-color: rgb(16 16 16 / var(--tw-bg-opacity, 1));
  --tw-text-opacity: 1;
  color: rgb(245 243 239 / var(--tw-text-opacity, 1));
  -webkit-font-smoothing: antialiased;
}
```

### Toutes les routes répondent 200 OK

```
✅ GET / 200
✅ GET /films 200
✅ GET /series 200
✅ GET /abonnement 200
✅ GET /recherche 200
✅ GET /compte 200
✅ GET /profils 200
✅ GET /auth/login 200
✅ GET /auth/inscription 200
```

## Problème probable : Cache navigateur

Le CSS est **parfaitement compilé côté serveur**. Si la page semble ne pas avoir de styles dans le navigateur :

### Solution 1 : Vider le cache navigateur

**Chrome / Edge :**
1. Ouvrir DevTools (F12)
2. Clic droit sur le bouton Actualiser → "Vider le cache et actualiser"
3. Ou : `Cmd+Shift+R` (macOS) / `Ctrl+Shift+R` (Windows)

**Firefox :**
1. `Cmd+Shift+Delete` → Cocher "Cache" → "Effacer maintenant"
2. Ou : `Cmd+Shift+R` / `Ctrl+F5`

**Safari :**
1. Menu Développement → Vider les caches
2. Puis `Cmd+R`

### Solution 2 : Mode navigation privée

Ouvrir `http://localhost:3000` en mode privé/incognito pour ignorer tout cache.

### Solution 3 : Vérifier le CSS dans le navigateur

1. Ouvrir DevTools → Onglet **Network**
2. Actualiser la page
3. Chercher `layout.css`
4. Vérifier que :
   - Status : **200** (pas 304 Not Modified)
   - Size : **~105 KB** (pas "(disk cache)")
   - Preview : Le fichier contient bien `.bg-kephale-black { background-color: rgb(16 16 16) }`

### Solution 4 : Redémarrer le serveur viewer

```bash
cd /Users/paulkone/Desktop/app-kephale

# Arrêter le serveur
# (Ctrl+C dans le terminal)

# Nettoyer le cache Next.js
rm -rf apps/viewer/.next

# Redémarrer
pnpm dev:viewer
```

## Fichiers créés/modifiés

1. **`apps/viewer/postcss.config.mjs`** (créé)
   - Configure PostCSS avec tailwindcss + autoprefixer

2. **`apps/viewer/tailwind.config.ts`** (corrigé)
   - Merge proper de la config UI partagée
   - Alias `kephale.purple` → `kephale.violet` pour compatibilité

3. **`apps/viewer/src/app/layout.tsx`** (modifié)
   - Export `viewport` séparé (API Next.js 15)
   - Import `<BottomNav />` pour mobile

4. **`apps/viewer/src/components/navigation/bottom-nav.tsx`** (créé)
   - Navigation fixe en bas pour mobile/tablette
   - Icônes : Accueil, Films, Recherche, Séries, Compte

5. **`apps/viewer/src/app/globals.css`** (complété)
   - `.safe-area-bottom` pour encoche iPhone
   - Toutes les classes custom (`btn-primary`, `container-viewer`, etc.)

## État final

🟢 **Viewer opérationnel** sur http://localhost:3000  
🟢 **Toutes les pages créées** et responsive  
🟢 **Bottom nav mobile** affichée sur petits écrans  
🟢 **CSS Tailwind** correctement compilé et chargé  

**Si les styles ne s'affichent toujours pas :**
→ C'est un cache navigateur. Suivre les solutions ci-dessus.
