# Vendored fonts

All faces are vendored so builds never depend on Google Fonts. Every family here
is licensed under the SIL Open Font License 1.1, which permits redistribution.

## OG cards: `*.ttf`

These TTFs exist only for `ImageResponse` (OG card generation, issue 07). Satori
rasterises with raw font data — it cannot read `next/font`, and it rejects woff2.
These files are never shipped to the browser. Keep this list in step with
`src/lib/og.tsx`.

| File                       | Family        | Source                              |
| -------------------------- | ------------- | ----------------------------------- |
| `BebasNeue-Regular.ttf`    | Bebas Neue    | github.com/dharmatype/Bebas-Neue    |
| `IBMPlexMono-Regular.ttf`  | IBM Plex Mono | github.com/IBM/plex                 |

## Browser: `web/*.woff2`

Loaded through `next/font/local`. These are Google Fonts' **Latin subsets**,
unchanged. Text that needs other glyphs (Latin Extended, Cyrillic, Vietnamese,
box drawing) falls back to the next font in the stack until that subset is added.

| File                          | Family               | Source                                    | Loaded by            |
| ----------------------------- | -------------------- | ----------------------------------------- | -------------------- |
| `BebasNeue-400.woff2`         | Bebas Neue           | github.com/dharmatype/Bebas-Neue          | `src/app/layout.tsx` |
| `IBMPlexMono-{400,500}.woff2` | IBM Plex Mono        | github.com/IBM/plex                       | `src/app/layout.tsx` |
| `ChakraPetch-{400,600,700}.woff2` | Chakra Petch     | github.com/m4rc1e/Chakra-Petch            | `src/fonts.ts`       |
| `LibreCaslonDisplay-400.woff2` | Libre Caslon Display | github.com/impallari/Libre-Caslon-Display | `src/fonts.ts`      |
| `DMSans-variable.woff2`       | DM Sans (variable)   | github.com/googlefonts/dm-fonts           | `src/fonts.ts`       |
