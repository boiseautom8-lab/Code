# Property assets — tarp reveal

Each property uses these assets, all with the same camera angle / composition:

| File | What it is |
| --- | --- |
| `villa-N-tarp.mp4` / `.webm` | Short looping clip of a canvas tarp being lifted / peeled away, revealing the building underneath (hero card). |
| `villa-N-tour.mp4` / `.webm` | Cinematic "Visite virtuelle" clip shown on the property detail page (`/bien/:slug`). |
| `villa-N-photo.jpg` | Static photo of the actual property (the "revealed" state + detail hero + tour poster). |

## Video formats — ship both WebM and mp4

Each clip is provided as **both `.webm` (VP9) and `.mp4` (H.264)**. The players
list the WebM `<source>` first, then the mp4, so browsers without an H.264
decoder (e.g. open-source Chromium) fall back cleanly, while Safari uses the
mp4. Keep both files in sync when you replace the placeholders — the WebM path
is derived from the mp4 path by `webmOf()` in `src/data/properties.ts`.

To transcode an mp4 to matching VP9 WebM:

```sh
ffmpeg -i villa-1-tarp.mp4 -c:v libvpx-vp9 -b:v 0 -crf 36 -pix_fmt yuv420p -an villa-1-tarp.webm
```

## Higgsfield generation — use the REAL listing photos

Do **not** start from a text-only prompt: it would generate an AI-invented house
that doesn't match the actual listing. Use **Image-to-Video** so the revealed
house is the real property.

1. Grab the real facade photo of the listing.
2. In Higgsfield: **Create Video → Image-to-Video** (not text-only).
3. Upload that photo as the reference / starting frame.
4. Add a *motion* prompt (below) to animate a tarp lifting **over that exact
   photo** — the house underneath stays identical to the listing.

**Motion prompt — modern house**

> Keep the house facade from the reference image exactly as shown. Add a
> weathered green canvas tarp covering the entire facade, then animate it being
> lifted and folded back by a gentle gust of wind, revealing the house
> underneath exactly as it appears in the reference image, soft daylight,
> realistic fabric physics, static camera, cinematic, 4-6 second loop, no text,
> no watermark.

**Motion prompt — traditional / stone house**

> Keep the house facade from the reference image exactly as shown. Add a
> weathered green canvas tarp covering the entire facade, then animate it being
> slowly peeled back and lifted by the wind, revealing the house underneath
> exactly as it appears in the reference image, warm golden hour light,
> realistic fabric physics, static camera, cinematic, 4-6 second loop, no text,
> no watermark.

Repeat per listing: one real photo + this motion prompt = one `*-tarp.mp4`.
Save the same reference photo as `*-photo.jpg` so the tarp → photo transition is
seamless. Keep a consistent framing (front or three-quarter, centred) across
listings so the cards feel visually cohesive.

## Virtual-tour clips (`*-tour.mp4`)

Generate these the same way, with **Image-to-Video** from a real interior /
exterior photo, adding only a *camera-motion* prompt:

> Keep the room exactly as shown in the reference image. Animate a smooth
> cinematic camera glide slowly moving forward through the space, warm natural
> lighting preserved from the original photo, no people added, no text, fluid
> dolly movement, 8-10 second shot.

## Current placeholders

The `.jpg` / `.mp4` / `.webm` files checked in here are **procedurally generated
placeholders** so the reveal mechanic and virtual tour are demonstrable out of
the box. Replace them with real Higgsfield clips and property photos (keeping the
same file names) when the assets are ready.

If a tarp video ever fails to load, `PropertyRevealCard` falls back to a solid
`#2E5339` canvas-textured tarp; if a tour clip fails, `VirtualTour` keeps the
photo poster — so a card / section always looks intentional.
