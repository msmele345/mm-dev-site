import { expect, type Locator } from "@playwright/test";

/**
 * The faces Chromium actually drew an element's own text with, read from the
 * font files themselves. Computed `font-family` only reports what was asked
 * for, so it still passes when the face is missing and a fallback renders.
 */
async function renderedFonts(target: Locator): Promise<string[]> {
  const handle = await target.elementHandle();
  if (!handle) return [];
  const page = target.page();
  const marker = "data-rendered-font-probe";
  const client = await page.context().newCDPSession(page);
  try {
    await handle.evaluate((el, name) => (el as Element).setAttribute(name, ""), marker);
    await client.send("DOM.enable");
    await client.send("CSS.enable");
    const { root } = await client.send("DOM.getDocument");
    const { nodeId } = await client.send("DOM.querySelector", {
      nodeId: root.nodeId,
      selector: `[${marker}]`,
    });
    const { fonts } = await client.send("CSS.getPlatformFontsForNode", { nodeId });
    return fonts.filter((font) => font.isCustomFont).map((font) => font.familyName);
  } finally {
    await handle.evaluate((el, name) => (el as Element).removeAttribute(name), marker);
    await client.detach();
  }
}

/** Polls because faces use `font-display: swap`. */
export async function expectRenderedFont(target: Locator, family: string) {
  await expect
    .poll(async () => (await renderedFonts(target)).some((name) => name.startsWith(family)), {
      message: `text should be drawn with the ${family} web font`,
    })
    .toBe(true);
}
