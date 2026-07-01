# Property assets — tarp reveal

Each property card needs **two assets with the same camera angle / composition**:

| File | What it is |
| --- | --- |
| `villa-N-tarp.mp4` | Short looping clip of a canvas tarp being lifted / peeled away, revealing the building underneath. |
| `villa-N-photo.jpg` | Static photo of the actual property (the "revealed" state), matched to the same framing. |

## Higgsfield generation

Generate the tarp clips in Higgsfield (Create Video / Draw-to-Video):

> A weathered green canvas tarp covering a house facade, lifted and folded back
> by a gentle gust of wind, revealing the building underneath, soft daylight,
> realistic fabric physics, static camera, 4–6 second loop.

Then shoot / render the matching `*-photo.jpg` from the **same** camera angle so
the transition from tarp → photo feels seamless.

## Current placeholders

The `.jpg` / `.mp4` files checked in here are **procedurally generated
placeholders** so the reveal mechanic is demonstrable out of the box. Replace
them with real Higgsfield clips and property photos (keeping the same file
names) when the assets are ready.

If a tarp video ever fails to load, `PropertyRevealCard` falls back to a solid
`#2E5339` canvas-textured tarp, so a card always looks intentional.
