# AI-ASSETS-TODO — Atelier Rive

Liste des assets à générer dans des outils IA externes, avec **le prompt exact
prêt à copier** pour chaque emplacement. Déposer chaque fichier dans
`/public/ai-assets/` avec **exactement le nom indiqué** : le site le charge
automatiquement (un fallback gradient élégant s'affiche tant que le fichier
n'existe pas — le site est donc déjà présentable sans ces assets).

> Adapter les prompts au secteur du client si vous dupliquez le site
> (voir README → « Dupliquer pour un nouveau client »).

---

## 1. Vidéos d'ambiance en boucle (Higgsfield ou Runway)

### `atelier-loop.mp4` — bandeau « Venez sentir le cuir » (accueil)

> Slow cinematic pan across a luxury leather workshop at golden hour, full-grain
> leather hides stacked on a wooden workbench, brass hardware catching warm
> light, shallow depth of field, dust particles in sunbeams, seamless loop,
> no people, no text, 4K, 24fps, 8 seconds

- Format : MP4 (H.264), 1920×1080, ≤ 8 Mo, boucle parfaite, sans audio.

### `atelier-hands-loop.mp4` — page À propos

> Extreme close-up of artisan hands saddle-stitching dark burgundy leather with
> waxed linen thread, two needles, slow deliberate movements, warm workshop
> lighting, macro lens, shallow depth of field, seamless loop, no faces,
> no text, 4K, 24fps, 6 seconds

- Format : MP4 (H.264), 1920×1080, ≤ 6 Mo, boucle parfaite, sans audio.

---

## 2. Images (Midjourney / Ideogram / Flux)

### `og.jpg` — image Open Graph (partage réseaux sociaux)

> Editorial product photography of a structured burgundy leather handbag with
> brass clasp on a warm stone surface, soft studio lighting, deep shadows,
> luxury craftsmanship aesthetic, muted palette of oxblood, brass and bone
> white, negative space on the left for text, 1200x630 --ar 40:21 --style raw

- Format : JPG, 1200×630, ≤ 300 Ko.
- Puis référencer dans `src/app/layout.tsx` → `openGraph.images: ["/ai-assets/og.jpg"]`.

### `texture-cuir.jpg` — texture de fond optionnelle (sections sombres)

> Macro photograph of full-grain vegetable-tanned leather surface, dark
> espresso brown, visible natural grain and pores, soft raking light from the
> left, subtle sheen, seamless tileable texture, no text --tile --style raw

- Format : JPG, 2048×2048, ≤ 500 Ko.

### `boutique-facade.jpg` — page Contact (optionnel, à ajouter à côté de la carte)

> Charming artisan leather goods boutique storefront in old Lyon France,
> Renaissance stone facade, dark green wooden shopfront with brass lettering,
> warm light glowing from windows at dusk, cobblestone street, cinematic,
> no readable text --ar 4:5 --style raw

- Format : JPG, 1200×1500, ≤ 400 Ko.

---

## 3. Modèles 3D réels (Polycam / Luma AI — photogrammétrie smartphone)

Quand le client peut scanner ses vrais produits :

1. Scanner chaque produit (30–60 photos, lumière diffuse, fond neutre).
2. Exporter en **GLB** (< 8 Mo idéalement, textures 2K).
3. Déposer dans `/public/models/` : `sac-confluence.glb`, `cabas-presquile.glb`,
   `portefeuille-traboule.glb`, `ceinture-saone.glb`.
4. Dans `src/CONFIG.ts`, renseigner `modelSrc: "/models/sac-confluence.glb"`
   sur le produit correspondant. Le modèle procédural sert de fallback
   automatique si le fichier manque ou échoue à charger.

> Astuce : centrer le modèle sur l'origine et le normaliser à ~2 unités de
> haut dans Blender pour qu'il cadre comme les modèles procéduraux.
