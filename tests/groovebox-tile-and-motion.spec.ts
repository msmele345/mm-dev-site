import { expect, test, type Locator, type Page } from "@playwright/test";
import { elevatedBpm } from "@/content/projects/authored/elevated-bpm";
import { listWallProjects } from "@/content/projects/catalog";

// Elevated Decks' pitch also names Elevated BPM, so find the tile by its slug.
const tile = (page: Page) => page.locator('#work [data-tile-slug="elevated-bpm"]').getByRole("link");
const glows = (page: Page) => page.locator(".groovebox-tile__step-glow");

// Skip link, wordmark, 3 nav links, and each Site intro row, then the tile.
const TAB_STOPS_BEFORE_TILE = 15;

test("wall renders the groovebox faceplate tile from the content file", async ({
  page,
}) => {
  await page.goto("/");

  const wall = page.locator("#work");
  await expect(wall.getByRole("heading", { name: /project wall/i })).toBeAttached();

  const card = tile(page);
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute("href", "/work/elevated-bpm");

  // Faceplate: a small hardware label, 16 sequencer steps, 4 hardware pads.
  await expect(card.locator(".groovebox-tile__faceplate")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(card.locator(".groovebox-tile__faceplate")).toContainText(
    "EB-01 · GROOVEBOX",
  );
  await expect(card.locator(".groovebox-tile__faceplate")).not.toContainText(
    elevatedBpm.title,
    { ignoreCase: true },
  );
  await expect(card.locator(".groovebox-tile__step")).toHaveCount(16);
  await expect(card.locator(".groovebox-tile__pads li")).toHaveCount(4);

  // The tile wears elevated-bpm's palette, not the chrome's raised ink.
  await expect(card).toHaveCSS("background-color", "rgb(12, 13, 15)");
  await expect(
    card.getByText(/playable from the first click/i),
  ).toBeVisible();

  await card.click();
  await expect(page).toHaveURL(/\/work\/elevated-bpm$/);
  await expect(
    page.getByRole("heading", { name: /elevated bpm/i, level: 1 }),
  ).toBeVisible();
});

test("the title sits in the shared tile meta below the faceplate, once", async ({
  page,
}) => {
  await page.goto("/");

  const card = tile(page);
  await expect(card).toHaveClass(/\bchameleon-tile\b/);

  const title = card.locator("strong");
  await expect(title).toHaveText(elevatedBpm.title);
  const faceplate = await card.locator(".groovebox-tile__faceplate").boundingBox();
  const titleBox = await title.boundingBox();
  expect(titleBox!.y).toBeGreaterThanOrEqual(faceplate!.y + faceplate!.height);

  // Same meta as every sibling: index, title, pitch, then the way in. The
  // faceplate label is decorative, so screen readers hear the title once.
  const spoken = await card.evaluate((el) => {
    const clone = el.cloneNode(true) as HTMLElement;
    clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
    return clone.textContent ?? "";
  });
  expect(spoken.startsWith(`01${elevatedBpm.title}${elevatedBpm.pitch}`)).toBe(true);
  expect(spoken).toMatch(/Open case study\s*$/);
  expect(spoken.split(elevatedBpm.title).length - 1).toBe(1);
  await expect(card).toHaveAccessibleName(new RegExp(elevatedBpm.title));
});

test("index, title, and art frame line up with the tile beside it", async ({
  page,
}) => {
  const wall = listWallProjects().map((project) => project.slug);
  const position = wall.indexOf("elevated-bpm");
  // Two columns from 56rem: pairs are (0,1), (2,3)... so the row partner is position ^ 1.
  // Below 56rem the pair stacks, so offsets are measured from each tile's own top edge.
  const partner = wall[position ^ 1];
  test.skip(!partner, "elevated-bpm has no tile beside it");

  await page.goto("/");
  const linkOf = (slug: string) =>
    page.locator(`#work [data-tile-slug="${slug}"]`).getByRole("link");
  const rows = async (link: Locator) =>
    link.evaluate((el) => {
      const top = el.getBoundingClientRect().top;
      const art = el.firstElementChild!.getBoundingClientRect();
      const meta = el.querySelector('[class$="__meta"]')!;
      const at = (node: Element | null) => node!.getBoundingClientRect().top - top;
      return {
        artHeight: art.height,
        index: at(meta.querySelector('[class$="__index"]')),
        title: at(meta.querySelector("strong")),
      };
    });

  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(resolve)),
    );

    const bpm = await rows(linkOf("elevated-bpm"));
    const partnerRows = await rows(linkOf(partner));
    expect(Math.abs(bpm.artHeight - partnerRows.artHeight), `${width}px art height`).toBeLessThanOrEqual(1);
    expect(Math.abs(bpm.index - partnerRows.index), `${width}px index row`).toBeLessThanOrEqual(1);
    expect(Math.abs(bpm.title - partnerRows.title), `${width}px title row`).toBeLessThanOrEqual(1);
  }
});

test("ambient state idles by default", async ({ page }) => {
  await page.goto("/");

  await tile(page).scrollIntoViewIfNeeded();
  const litGlow = page
    .locator('.groovebox-tile__step[data-lit="true"] .groovebox-tile__step-glow')
    .first();
  await expect(litGlow).toHaveCSS("animation-name", "groove-ambient");
  await expect(litGlow).toHaveCSS("animation-play-state", "running");
});

test("hover triggers the crescendo", async ({ page }) => {
  await page.goto("/");

  const card = tile(page);
  await card.hover();

  await expect(glows(page).first()).toHaveCSS("animation-name", "groove-chase");
  await expect(glows(page).first()).toHaveCSS(
    "animation-play-state",
    "running",
  );
});

test("keyboard focus triggers the crescendo with a lime focus ring", async ({
  page,
}) => {
  await page.goto("/");

  const card = tile(page);
  for (let i = 0; i < TAB_STOPS_BEFORE_TILE; i += 1) {
    if (await card.evaluate((el) => el === document.activeElement)) break;
    await page.keyboard.press("Tab");
  }
  await expect(card).toBeFocused();

  await expect(glows(page).first()).toHaveCSS("animation-name", "groove-chase");
  await expect(card).toHaveCSS("outline-color", "rgb(198, 255, 0)");
});

test("reduced motion renders the deliberate static state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const card = tile(page);
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute("href", "/work/elevated-bpm");

  // No animation anywhere on the tile; the frozen art carries the identity.
  await expect(glows(page).first()).toHaveCSS("animation-name", "none");
  const litGlow = page
    .locator('.groovebox-tile__step[data-lit="true"] .groovebox-tile__step-glow')
    .first();
  await expect(litGlow).toHaveCSS("animation-name", "none");
  await expect(litGlow).toHaveCSS("opacity", "1");
});

test("ambient animation pauses off-screen and resumes on re-entry", async ({
  page,
}) => {
  await page.goto("/");

  const motion = page.locator(".tile-motion").first();
  const litGlow = page
    .locator('.groovebox-tile__step[data-lit="true"] .groovebox-tile__step-glow')
    .first();

  await motion.scrollIntoViewIfNeeded();
  await expect(motion).toHaveAttribute("data-in-view", "true");
  await expect(litGlow).toHaveCSS("animation-play-state", "running");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(motion).toHaveAttribute("data-in-view", "false");
  await expect(litGlow).toHaveCSS("animation-play-state", "paused");

  await motion.scrollIntoViewIfNeeded();
  await expect(motion).toHaveAttribute("data-in-view", "true");
  await expect(litGlow).toHaveCSS("animation-play-state", "running");
});
