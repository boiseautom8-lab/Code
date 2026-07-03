# Atelier Rive — site vitrine immersif 3D (démo)

Site de démonstration pour un commerce local **fictif** haut de gamme
(« Atelier Rive », maroquinerie d'art à Lyon), pensé pour être montré en
rendez-vous de prospection **sur téléphone et tablette**.

Pas de vente en ligne : le site met en valeur les produits (scroll immersif
3D, visionneuse tactile, variantes de couleur, hotspots) et pousse vers la
boutique (appel, itinéraire, Instagram).

**Stack** : Next.js (App Router) · React Three Fiber + drei · GSAP ScrollTrigger ·
Lenis · Tailwind CSS · Framer Motion · API Anthropic (assistant) · Resend (contact).

---

## Installation & lancement

```bash
npm install
cp .env.example .env.local   # optionnel — voir ci-dessous
npm run dev                  # http://localhost:3000
npm run build                # build de production
```

Aucune clé n'est nécessaire pour la démo : sans `ANTHROPIC_API_KEY` l'assistant
répond indisponible, sans `RESEND_API_KEY` le formulaire fonctionne en mode
simulé.

## Déploiement Vercel (un clic)

1. Pousser le repo sur GitHub.
2. [vercel.com/new](https://vercel.com/new) → importer le repo → **Deploy**
   (aucune configuration : Next.js est détecté automatiquement).
3. Optionnel — variables d'environnement (Settings → Environment Variables) :

| Variable | Rôle |
|---|---|
| `ANTHROPIC_API_KEY` | Active l'assistant « Conseiller boutique » (`/api/chat`) |
| `ANTHROPIC_MODEL` | Modèle Claude (défaut `claude-sonnet-4-6`) |
| `RESEND_API_KEY` | Envoi réel du formulaire de contact |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Destinataire / expéditeur |
| `NEXT_PUBLIC_SITE_URL` | URL publique (sitemap, Open Graph) |

## Dupliquer le site pour un nouveau client

**Un seul fichier à modifier : [`src/CONFIG.ts`](src/CONFIG.ts).**
Nom, coordonnées, horaires, réseaux, et le tableau `PRODUCTS` (slug, nom,
prix, description, variantes de couleur, hotspots, étapes du scroll immersif
avec leurs angles de caméra). Les couleurs et polices de marque se règlent
dans `tailwind.config.ts` et `src/app/layout.tsx` (next/font).

## Remplacer les modèles 3D procéduraux par de vrais scans

Les produits sont rendus par des **modèles procéduraux** (formes composées +
matériaux PBR) tant qu'aucun scan n'est fourni.

1. Scanner le produit en photogrammétrie (Polycam ou Luma AI, sur smartphone).
2. Exporter en **GLB** (< 8 Mo, textures 2K), déposer dans `/public/models/`.
3. Dans `src/CONFIG.ts`, ajouter `modelSrc: "/models/mon-produit.glb"` au
   produit. C'est tout : `<ProductModel />` charge le GLB avec fallback
   automatique vers le modèle procédural (Suspense + ErrorBoundary).

## Générer les assets IA (vidéos & images d'ambiance)

Tous les emplacements + **prompts exacts prêts à copier** (Higgsfield, Runway,
Midjourney, Ideogram, Flux) sont listés dans
[`AI-ASSETS-TODO.md`](AI-ASSETS-TODO.md). Déposer les fichiers générés dans
`/public/ai-assets/` avec les noms indiqués — en attendant, des fallbacks
gradients élégants s'affichent automatiquement.

## Architecture

```
src/
├── CONFIG.ts                    ← LE fichier client (produits, textes, 3D)
├── app/
│   ├── page.tsx                 Accueil (hero 3D + scroll immersif)
│   ├── collection/              Grille produits (cartes tilt 3D)
│   ├── produit/[slug]/          Pages produit (cœur du site)
│   ├── a-propos/ · contact/
│   ├── api/chat/                Assistant Anthropic
│   ├── api/contact/             Formulaire via Resend
│   └── sitemap.ts · robots.ts
└── components/
    ├── ScrollStage.tsx          ★ Scroll immersif (pin + GSAP scrub + Lenis)
    ├── ExploreViewer.tsx        Mode libre (OrbitControls, hotspots, variantes)
    └── three/                   Canvas adaptatif, rig, modèles, matériaux
```

## Performance & accessibilité

- Scènes 3D chargées dynamiquement (`ssr: false`) avec loader élégant.
- **DPR adaptatif** : la résolution de rendu baisse automatiquement si le
  framerate chute (mobile) via `PerformanceMonitor`.
- Éclairage studio généré **localement** (Lightformers) : aucun HDRI à
  télécharger, la démo tient sans réseau.
- `prefers-reduced-motion` respecté (Lenis, parallaxe, flottements désactivés).
- SEO : metadata par page, Open Graph, sitemap, robots, balises alt.

---

*Ce site est une démonstration : « Atelier Rive » et ses produits sont fictifs.*
