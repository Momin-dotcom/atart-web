# Design System: AT Art Gallery (Faisalabad)

## 1. Aesthetic Direction
Warm Swiss-Editorial Gallery. Combines crisp, architectural geometric typography and 1px hairline grids with warm raw-canvas tones that frame contemporary Pakistani art, Urdu calligraphy, and Faisalabad heritage.

## 2. Color Tokens (Strict)
- Background Primary: `#FFFFFF` (White gallery paper)
- Background Secondary: `#EAE3D5` (Subtle surface shift for footer/sections)
- Surface / Artwork Mat: `#FFFFFF` (Pure white framing)
- Text Primary: `#181715` (Charcoal ink)
- Text Muted: `#5E584F` (Warm stone for captions, medium, year)
- Accent Brand: `#C83228` (Logo vermilion red — use sparingly for dots, active indicators, and primary hover accents)
- Accent Warm: `#8C5A3C` (Sienna secondary accent)
- Border / Hairline: `#DCD4C6` (1px structural dividers)

## 3. Typography
- Display Headlines: Bold Geometric Sans (`Plus Jakarta Sans`), uppercase or tight tracking (`-0.03em`), high contrast.
- Body Copy: Clean Sans (`Inter`), `16px`, line-height `1.65`.
- Metadata & Eyebrows: Uppercase `12px`, wide tracking (`0.12em`), medium weight.

## 4. Layout & Component Rules
- Corners: Strictly sharp (`0px` border-radius) across images, buttons, and containers.
- Hero Vertical Slices (`Work`, `Story`, `Calendar`, `Contact`): Always include a subtle dark gradient scrim (`rgba(24, 23, 21, 0.45)`) behind rotated white (`#F4EFE6`) text so labels stay legible over light photography.
- Artwork Grid: Preserve natural aspect ratios (`object-contain` or uncropped aspect ratio); never force square crops on paintings or calligraphy.

## 5. Do Not Use
- No rounded corners (`rounded-lg`, `rounded-full`), drop shadows, or glassmorphism blur.
- No SaaS gradients, star ratings, or generic marketing badges.
- No pure `#000000` black or cool blue-grays; keep all neutrals warm-undertoned.
