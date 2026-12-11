# Design System - KÉPHALÉ CINÉ

Guide complet du design system et de la charte graphique de la plateforme.

## 🎨 Identité Visuelle

### Philosophie

KÉPHALÉ CINÉ incarne l'excellence du cinéma africain à travers une identité visuelle **premium**, **élégante** et **culturellement riche**.

### Valeurs Visuelles
- **Premium** : Or et finitions soignées
- **Profondeur** : Noir intense et dégradés
- **Énergie** : Violet vibrant
- **Chaleur** : Tons ivoire pour l'accessibilité

## 🌈 Palette de Couleurs

### Couleurs Principales

#### Noir - `#101010`
```css
.bg-kephale-black { background: #101010; }
```
**Usage** : Arrière-plans principaux, textes sur fond clair
**Signification** : Élégance, cinéma, profondeur

#### Or - `#D4A64A`
```css
.bg-kephale-gold { background: #D4A64A; }
```
**Usage** : CTAs, accents, éléments interactifs
**Signification** : Excellence, richesse culturelle, premium

#### Violet - `#671E84`
```css
.bg-kephale-purple { background: #671E84; }
```
**Usage** : Accents secondaires, badges, catégories
**Signification** : Créativité, royauté africaine

#### Ivoire - `#F5F3EF`
```css
.bg-kephale-ivory { background: #F5F3EF; }
```
**Usage** : Textes sur fond sombre, backgrounds alternatifs
**Signification** : Clarté, accessibilité

### Variations

#### Or
```css
--gold-light: #E5C474;   /* Hover states */
--gold-dark: #B8903D;    /* Pressed states */
--gold-50: #FEF9E7;      /* Backgrounds légères */
```

#### Violet
```css
--purple-light: #8A28AD;  /* Hover states */
--purple-dark: #4F1662;   /* Pressed states */
--purple-50: #F3E5F9;     /* Backgrounds légères */
```

### Couleurs Sémantiques

```css
/* Succès */
--success: #16A34A;
--success-light: #22C55E;
--success-dark: #15803D;

/* Erreur */
--error: #DC2626;
--error-light: #EF4444;
--error-dark: #B91C1C;

/* Avertissement */
--warning: #F59E0B;
--warning-light: #FBBF24;
--warning-dark: #D97706;

/* Information */
--info: #3B82F6;
--info-light: #60A5FA;
--info-dark: #2563EB;
```

### Grayscale

```css
--gray-50: #FAFAFA;
--gray-100: #F5F5F5;
--gray-200: #E5E5E5;
--gray-300: #D4D4D4;
--gray-400: #A3A3A3;
--gray-500: #737373;
--gray-600: #525252;
--gray-700: #404040;
--gray-800: #262626;
--gray-900: #171717;
```

## 📝 Typographie

### Familles de Polices

#### Sans-Serif - Inter
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
```
**Usage** : Corps de texte, UI, navigation
**Raison** : Excellente lisibilité écran, moderne, professionnelle

#### Serif - Playfair Display (optionnel)
```css
font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
```
**Usage** : Titres marketing, citations, éléments éditoriaux
**Raison** : Élégance, cinématique

#### Monospace - JetBrains Mono (dev)
```css
font-family: 'JetBrains Mono', 'Courier New', monospace;
```
**Usage** : Code, timestamps, données techniques
**Raison** : Clarté, alignement

### Échelle Typographique

```css
/* Tailwind classes */
text-xs:    0.75rem   (12px)
text-sm:    0.875rem  (14px)
text-base:  1rem      (16px)   ← Base
text-lg:    1.125rem  (18px)
text-xl:    1.25rem   (20px)
text-2xl:   1.5rem    (24px)
text-3xl:   1.875rem  (30px)
text-4xl:   2.25rem   (36px)
text-5xl:   3rem      (48px)
text-6xl:   3.75rem   (60px)
text-7xl:   4.5rem    (72px)
```

### Poids de Police

```css
font-thin:       100
font-extralight: 200
font-light:      300
font-normal:     400  ← Texte courant
font-medium:     500  ← UI elements
font-semibold:   600  ← Sous-titres
font-bold:       700  ← Titres
font-extrabold:  800
font-black:      900  ← Display
```

### Hiérarchie

#### H1 - Page Title
```css
font-size: 3rem;      (48px)
font-weight: 700;
line-height: 1.1;
letter-spacing: -0.02em;
color: var(--gold);
```

#### H2 - Section Title
```css
font-size: 2.25rem;   (36px)
font-weight: 600;
line-height: 1.2;
color: var(--ivory);
```

#### H3 - Subsection Title
```css
font-size: 1.5rem;    (24px)
font-weight: 600;
line-height: 1.3;
```

#### Body - Regular Text
```css
font-size: 1rem;      (16px)
font-weight: 400;
line-height: 1.6;
color: var(--gray-300);
```

#### Caption - Small Text
```css
font-size: 0.875rem;  (14px)
font-weight: 400;
line-height: 1.4;
color: var(--gray-400);
```

## 🧩 Composants UI

### Boutons

#### Primary (Or)
```tsx
<Button variant="default" size="default">
  Action Principale
</Button>
```
**Usage** : CTA primaire, actions importantes
**Style** : Fond or, texte noir, hover plus clair

#### Secondary (Violet)
```tsx
<Button variant="secondary">
  Action Secondaire
</Button>
```
**Usage** : Actions secondaires, alternatives
**Style** : Fond violet, texte blanc

#### Outline
```tsx
<Button variant="outline">
  Action Tertiaire
</Button>
```
**Usage** : Actions moins importantes, annulation
**Style** : Bordure or, transparent, hover rempli

#### Ghost
```tsx
<Button variant="ghost">
  Navigation
</Button>
```
**Usage** : Navigation, actions subtiles
**Style** : Transparent, hover gris

### Tailles des Boutons

```tsx
<Button size="sm">   Petit (h-9, px-3)
<Button size="default"> Normal (h-10, px-4)
<Button size="lg">   Grand (h-11, px-8)
<Button size="icon"> Icône (h-10, w-10)
```

### Cards

#### Standard Card
```tsx
<Card>
  <CardHeader>
    <CardTitle>Titre</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Contenu
  </CardContent>
  <CardFooter>
    Actions
  </CardFooter>
</Card>
```

#### Video Card
```tsx
<Card className="group overflow-hidden">
  <div className="relative aspect-video">
    <img src={thumbnail} className="transition group-hover:scale-105" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80" />
  </div>
  <CardContent className="p-4">
    <h3 className="font-semibold text-lg">{title}</h3>
    <p className="text-sm text-gray-400">{duration} • {year}</p>
  </CardContent>
</Card>
```

### Formulaires

#### Input
```tsx
<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input 
    id="email" 
    type="email" 
    placeholder="votre@email.com"
  />
</div>
```

#### Select
```tsx
<Select>
  <SelectTrigger>
    <SelectValue placeholder="Choisir" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="1">Option 1</SelectItem>
    <SelectItem value="2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

#### Textarea
```tsx
<Textarea 
  placeholder="Description..."
  rows={4}
/>
```

### Navigation

#### Header
```tsx
<header className="sticky top-0 z-50 bg-kephale-black/95 backdrop-blur">
  <nav className="container flex items-center justify-between h-16">
    <Logo />
    <MainNav />
    <UserMenu />
  </nav>
</header>
```

#### Tabs
```tsx
<Tabs defaultValue="all">
  <TabsList>
    <TabsTrigger value="all">Tous</TabsTrigger>
    <TabsTrigger value="films">Films</TabsTrigger>
    <TabsTrigger value="series">Séries</TabsTrigger>
  </TabsList>
  <TabsContent value="all">...</TabsContent>
</Tabs>
```

## 📐 Spacing & Layout

### Échelle d'Espacement

```css
/* Tailwind spacing scale */
p-0:  0px
p-1:  4px
p-2:  8px
p-3:  12px
p-4:  16px    ← Standard
p-6:  24px
p-8:  32px
p-12: 48px
p-16: 64px
```

### Container
```tsx
<div className="container mx-auto px-4">
  Max-width: 1280px
  Padding: 16px mobile, 24px desktop
</div>
```

### Grid Layouts

#### 4 colonnes (Desktop)
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {videos.map(video => <VideoCard key={video.id} {...video} />)}
</div>
```

#### Hero Layout
```tsx
<section className="relative h-screen">
  <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
  <div className="relative container h-full flex items-center">
    <div className="max-w-2xl space-y-6">
      <h1>Title</h1>
      <p>Description</p>
      <div className="flex gap-4">
        <Button>CTA 1</Button>
        <Button variant="outline">CTA 2</Button>
      </div>
    </div>
  </div>
</section>
```

## 🎭 Animations

### Transitions

```css
/* Fast - Interactions subtiles */
transition: all 150ms cubic-bezier(0.4, 0, 0.2, 1);

/* Base - Transitions standard */
transition: all 250ms cubic-bezier(0.4, 0, 0.2, 1);

/* Slow - Transitions importantes */
transition: all 350ms cubic-bezier(0.4, 0, 0.2, 1);
```

### Hover States

```tsx
/* Button hover */
<button className="transition-all hover:scale-105 hover:shadow-xl">

/* Card hover */
<div className="transition-transform hover:-translate-y-2">

/* Image hover */
<img className="transition-transform group-hover:scale-110">
```

### Animations Clés

#### Fade In
```tsx
<div className="animate-in fade-in duration-300">
  Content
</div>
```

#### Slide Up
```tsx
<div className="animate-in slide-in-from-bottom duration-500">
  Content
</div>
```

#### Loading Spinner
```tsx
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold" />
```

## 🖼 Images & Médias

### Thumbnails Vidéo
- **Format** : WebP (fallback JPG)
- **Ratio** : 16:9
- **Résolutions** :
  - Mobile: 480x270
  - Tablet: 640x360
  - Desktop: 1280x720
- **Optimisation** : Next/Image avec lazy loading

### Posters
- **Format** : WebP
- **Ratio** : 2:3 (portrait)
- **Résolutions** :
  - Small: 300x450
  - Medium: 500x750
  - Large: 800x1200

### Avatars
- **Format** : WebP/PNG
- **Tailles** :
  - xs: 24x24
  - sm: 32x32
  - md: 48x48
  - lg: 64x64
  - xl: 96x96

### Icônes
- **Library** : Lucide React
- **Tailles** : 16, 20, 24, 32px
- **Style** : Outline, stroke-width: 2

## ♿️ Accessibilité

### Contraste

Tous les textes respectent WCAG 2.1 AA :
- **Texte normal** : ratio ≥ 4.5:1
- **Texte large** : ratio ≥ 3:1
- **UI elements** : ratio ≥ 3:1

### Focus States

```css
/* Focus visible pour clavier */
.focus-visible:outline-2 
.focus-visible:outline-offset-2 
.focus-visible:outline-gold
```

### ARIA Labels

```tsx
<button aria-label="Lire la vidéo">
  <PlayIcon />
</button>

<img src={thumb} alt="Thumbnail du film: {title}" />
```

### Responsive

```tsx
/* Mobile First */
<div className="
  text-sm md:text-base    /* 14px → 16px */
  p-4 md:p-6 lg:p-8       /* 16 → 24 → 32px */
  grid-cols-1 md:grid-cols-2 lg:grid-cols-4
">
```

## 🌙 Dark Mode

KÉPHALÉ utilise un thème sombre par défaut, avec support optionnel du mode clair.

### Variables CSS

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 6.3%;
}

.dark {
  --background: 0 0% 6.3%;
  --foreground: 0 0% 98%;
}
```

### Toggle
```tsx
import { Moon, Sun } from 'lucide-react';

<Button variant="ghost" size="icon" onClick={toggleTheme}>
  <Sun className="dark:hidden" />
  <Moon className="hidden dark:block" />
</Button>
```

## 📱 Responsive Design

### Breakpoints

```typescript
const breakpoints = {
  sm: '640px',   // Mobile large
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop
  xl: '1280px',  // Desktop large
  '2xl': '1536px' // Desktop XL
}
```

### Mobile (< 768px)
- Navigation hamburger
- 1 colonne pour grilles
- Touch-friendly (44x44px minimum)
- Swipe gestures

### Tablet (768px - 1024px)
- 2-3 colonnes pour grilles
- Navigation semi-complète
- Sidebar optionnel

### Desktop (> 1024px)
- 4+ colonnes pour grilles
- Navigation complète
- Sidebar permanent
- Hover states riches

## 🎬 Composants Spécialisés

### Video Player

```tsx
<div className="relative aspect-video bg-black">
  <video 
    className="w-full h-full"
    controls
    poster={posterUrl}
  >
    <source src={hlsUrl} type="application/x-mpegURL" />
  </video>
  
  {/* Custom controls */}
  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black">
    <div className="flex items-center gap-4">
      <PlayButton />
      <VolumeControl />
      <TimeDisplay />
      <ProgressBar />
      <QualitySelector />
      <FullscreenButton />
    </div>
  </div>
</div>
```

### Upload Progress

```tsx
<div className="space-y-2">
  <div className="flex justify-between text-sm">
    <span>Uploading...</span>
    <span>{progress}%</span>
  </div>
  <Progress value={progress} className="h-2" />
</div>
```

### Rating Stars

```tsx
<div className="flex gap-1">
  {[1, 2, 3, 4, 5].map(star => (
    <Star 
      key={star}
      className={star <= rating ? 'fill-gold text-gold' : 'text-gray-500'}
    />
  ))}
</div>
```

## 📋 Checklist Design

Avant de lancer un nouveau composant :

- [ ] Responsive sur mobile, tablet, desktop
- [ ] Thème sombre cohérent
- [ ] États hover/focus/active
- [ ] Accessibilité (ARIA, contraste, keyboard)
- [ ] Animations fluides (60fps)
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Documentation dans Storybook (à venir)

---

**Design System KÉPHALÉ CINÉ v1.0**
*Maintenu par l'équipe Design & Frontend*
