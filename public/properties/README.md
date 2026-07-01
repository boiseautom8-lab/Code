# Property assets — tarp reveal

Each property card needs **two assets with the same camera angle / composition**:

| File | What it is |
| --- | --- |
| `villa-N-tarp.mp4` | Short looping clip of a canvas tarp being lifted / peeled away, revealing the building underneath. |
| `villa-N-photo.jpg` | Static photo of the actual property (the "revealed" state), matched to the same framing. |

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

## Current placeholders

The `.jpg` / `.mp4` files checked in here are **procedurally generated
placeholders** so the reveal mechanic is demonstrable out of the box. Replace
them with real Higgsfield clips and property photos (keeping the same file
names) when the assets are ready.

If a tarp video ever fails to load, `PropertyRevealCard` falls back to a solid
`#2E5339` canvas-textured tarp, so a card always looks intentional.
