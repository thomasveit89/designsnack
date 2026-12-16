# Laws & Patterns images: style spec

One image per principle (`/laws-and-patterns/<slug>`), shown in the card grid (8:5 crop) and on the detail page.

## Look: "Tonal clay"
Matte soft-touch clay render. Near-black objects on a near-black ground, separated only by light.
Exactly one thing carries the steel blue-grey accent (`#768B9B`): the element the principle is about.
No text, no other colors, no decoration beyond what the concept names.

## Visual vocabulary
Rounded tiles and cubes, buttons, pills, spheres, trays and slots, app-window cards, a pointer cursor,
bars, small pawn-like figures (for people: social proof, spotlight, authority).
Prefer showing the mechanism literally with interface pieces over metaphors.

## Method
Always `image_edit` with `docs/law-images/reference.png` as the style reference, aspect 3:2.

Prompt = PREFIX + BASE + concept (concept from `manifest.json`).

PREFIX:
> Create a completely new scene in exactly the same material, lighting, colors and render style as the reference image. Do not reuse the reference composition.

BASE:
> Minimal 3D render, everything made of one material: matte soft-touch clay. Background and ordinary objects in near-black slate tones (#0E121B to #1C2230). Light the scene so every object's top faces and rounded edges catch soft light and separate clearly from the background, readable even as a small thumbnail. Exactly ONE element, named as THE ACCENT in the concept, is cool steel blue-grey (#768B9B); every other object stays near-black. Soft directional light from the upper left, gentle ambient occlusion, calm three-quarter view, very quiet and restrained, generous negative space. No text, letters or numbers. Concept:

## Files
- `manifest.json`: one entry per principle: `concept`, `batch`, `status` (todo → concept → generated → approved / redo), `notes`.
- `candidates/<slug>.png`: raw generations (gitignored).
- `public/assets/laws/<slug>.webp`: approved finals, served by `PrincipleArt`.

## Review checklist
1. The accent is only on the named element.
2. The principle reads in about 2 seconds at card size.
3. No text or glyph soup, no stray objects.
4. Background, light and camera match the rest of the set.
