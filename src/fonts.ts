import localFont from "next/font/local";

/*
 * Every face is vendored (src/assets/fonts/web) so builds never fetch from
 * Google. Don't rename faces with a `font-family` declaration: Turbopack's
 * CSS variables ignore it, so the face silently never applies.
 * Chrome faces stay in app/layout.tsx: next/font preloads per module, so
 * sharing one would preload these identity faces on every page.
 */

// Display face for groovebox-identity surfaces (elevated-bpm tile + case study).
export const grooveDisplay = localFont({
  src: [
    { path: "./assets/fonts/web/ChakraPetch-400.woff2", weight: "400", style: "normal" },
    { path: "./assets/fonts/web/ChakraPetch-600.woff2", weight: "600", style: "normal" },
    { path: "./assets/fonts/web/ChakraPetch-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-groove",
});

// Display + supporting faces for birdsview-identity surfaces (tile + case study).
export const birdsviewDisplay = localFont({
  src: "./assets/fonts/web/LibreCaslonDisplay-400.woff2",
  weight: "400",
  style: "normal",
  variable: "--font-birdsview-display",
  adjustFontFallback: "Times New Roman",
});

// One variable file covers the 400–600 range the identity uses.
export const birdsviewSans = localFont({
  src: "./assets/fonts/web/DMSans-variable.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-birdsview-sans",
});

/**
 * Single resolver from a content file's `tile.displayFace` to its
 * next/font CSS-variable class. The one place the display-face string
 * is interpreted — surfaces never compare the string themselves.
 */
export function displayFaceClass(displayFace?: string): string | undefined {
  if (displayFace === "Chakra Petch") return grooveDisplay.variable;
  if (displayFace === "Libre Caslon Display") {
    return `${birdsviewDisplay.variable} ${birdsviewSans.variable}`;
  }
  return undefined;
}
