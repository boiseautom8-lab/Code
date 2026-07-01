# Flowly AI — Hero

Full-screen, dark-themed hero section for **Flowly AI**, an AI-powered web
agency. The signature feature is a **cursor-following spotlight** that reveals
a glowing "AI-powered" version of the site through a soft circular mask on top
of a dim, static base image — a visual metaphor for revealing the AI layer.

Built with **React 18 + TypeScript + Vite + Tailwind CSS**, with icons from
**lucide-react**.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## How the spotlight works

Mouse movement is tracked on the `Hero` component with a lerp-smoothed
`requestAnimationFrame` loop (`smooth += (mouse - smooth) * 0.1`). The eased
position is passed to `RevealLayer`, which:

1. Draws a soft radial gradient (radius `SPOTLIGHT_R = 260`) centered on the
   cursor to a hidden `<canvas>`.
2. Exports it with `canvas.toDataURL()` and applies it as a CSS
   `mask-image` on a full-screen `<div>` whose background is the glowing
   reveal image.

Where the mask is opaque, the glowing image shows; everywhere else the dim
base image (darkened with a `bg-black/40` overlay) shows through.

## Assets

Two same-composition backgrounds live in `public/`:

- `bg-image-1-dark.png` — dim grey wireframe/network visual (a "classic" site).
- `bg-image-2-glow.png` — the same composition, glowing blue-violet (the site
  "coming alive" with AI).

Vite serves everything in `public/` at the site root, so they are referenced
as `/bg-image-1-dark.png` and `/bg-image-2-glow.png`.

## Design tokens

| Token        | Value                                            |
| ------------ | ------------------------------------------------ |
| `ink`        | `#0D0D0D`                                         |
| `paper`      | `#F8F7F4`                                         |
| `brand`      | `#2563FF`                                         |
| `violet`     | `#7C3AED`                                         |
| Gradient     | `linear-gradient(135deg, #2563FF, #7C3AED)`       |
| Body font    | Inter                                            |
| Display font | Syne (extrabold)                                 |
