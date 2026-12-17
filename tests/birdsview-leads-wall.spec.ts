import { expect, test, type Page } from "@playwright/test";
import { birdsview } from "@/content/projects/authored/birdsview";
import { cssColor } from "./support/color";

/**
 * The owner-approved production order (elevated-bpm + elevated-decks share Row 1;
 * birdsview starts Row 2 at position 03). This is the one test that states it
 * literally; other tests read it from the selection.
 */
const APPROVED_ORDER = [
  "elevated-bpm",
  "elevated-decks",
  "birdsview",
  "terminal-one",
  "telescope",
  "sound-city",
];
const LIME = "rgb(198, 255, 0)";

const wallOf = (page: Page) => page.getByRole("region", { name: "Project wall" });
const siteIndexOf = (page: Page) => page.getByRole("navigation", { name: "Featured projects" });
const tileOf = (page: Page, slug: string) => wallOf(page).locator(`[data-tile-slug="${slug}"]`);

async function expectOnlyCrescendo(page: Page, slug: string) {
  await expect(tileOf(page, slug)).toHaveAttribute("data-crescendo", "true");
  await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(1);
}

test("the wall and the Site intro index place elevated-bpm and elevated-decks on row 1 with birdsview at 03", async ({ page }) => {
  await page.goto("/");
  const wall = wallOf(page);
  const rows = siteIndexOf(page).getByRole("link");
  const numbers = ["01", "02", "03", "04", "05", "06"];
  const hrefs = APPROVED_ORDER.map((slug) => `/work/${slug}`);
  const birdsviewIndex = APPROVED_ORDER.indexOf("birdsview");

  expect(
    await wall.locator("[data-tile-slug]").evaluateAll((tiles) => tiles.map((tile) => tile.getAttribute("data-tile-slug"))),
  ).toEqual(APPROVED_ORDER);
  await expect(wall.locator(".project-wall__grid > li")).toHaveCount(APPROVED_ORDER.length);
  await expect(wall.locator("li:empty")).toHaveCount(0);
  await expect(wall.locator('[class$="__index"]')).toHaveText(numbers);
  expect(await wall.getByRole("link").evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(hrefs);

  expect(await rows.evaluateAll((links) => links.map((link) => link.getAttribute("href")))).toEqual(hrefs);
  await expect(rows.locator(".site-intro__position")).toHaveText(numbers);
  await expect(rows.nth(birdsviewIndex)).toHaveAccessibleName(`${birdsview.invitation} ${birdsview.title}`);
  await expect(rows.nth(birdsviewIndex).locator(".site-intro__position")).toHaveCSS(
    "color",
    cssColor(birdsview.tile.palette.accent),
  );
});

test("all six tiles sit in normal grid order at 390, 768, and 1440px", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  for (const [width, columns] of [[390, 1], [768, 1], [1440, 2]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const boxes = await wallOf(page).locator(".project-wall__grid > li").evaluateAll((items) =>
      items.map((item) => {
        const { x, y, width, height } = item.getBoundingClientRect();
        return { x, y, width, height };
      }),
    );
    expect(boxes, `tiles at ${width}px`).toHaveLength(APPROVED_ORDER.length);
    expect(new Set(boxes.map((box) => Math.round(box.x))).size, `columns at ${width}px`).toBe(columns);

    for (let i = 1; i < boxes.length; i += 1) {
      const prev = boxes[i - 1];
      const curr = boxes[i];
      if (columns === 2 && i % 2 === 1) {
        expect(curr.y, `row pair ${i} y at ${width}px`).toBeCloseTo(prev.y, 0);
        expect(curr.x, `row pair ${i} x at ${width}px`).toBeGreaterThan(prev.x);
      } else {
        expect(curr.x, `tile ${i} col 1 x at ${width}px`).toBeCloseTo(boxes[0].x, 0);
        expect(curr.y, `tile ${i} below prev at ${width}px`).toBeGreaterThanOrEqual(prev.y + prev.height - 1);
      }
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(0);
  }
});

test("only one tile crescendos at a time across all six, from the tiles or the index", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(wallOf(page).locator("[data-tile-slug]")).toHaveCount(APPROVED_ORDER.length);

  for (const slug of APPROVED_ORDER) {
    await tileOf(page, slug).getByRole("link").hover();
    await expectOnlyCrescendo(page, slug);
  }

  await page.mouse.move(0, 0);
  const birdsviewRow = siteIndexOf(page).getByRole("link", { name: birdsview.title });
  await birdsviewRow.hover();
  await expectOnlyCrescendo(page, "birdsview");
  await page.mouse.move(0, 0);
  await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(0);
  await birdsviewRow.focus();
  await expectOnlyCrescendo(page, "birdsview");
});

test("birdsview sits in wall keyboard order at position 03, shows focus, and opens on Enter", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await siteIndexOf(page).getByRole("link").last().focus();

  const birdsviewIndex = APPROVED_ORDER.indexOf("birdsview");
  for (let stop = 0; stop <= birdsviewIndex; stop += 1) {
    await page.keyboard.press("Tab");
    await expect(tileOf(page, APPROVED_ORDER[stop]).getByRole("link")).toBeFocused();
  }

  const tile = tileOf(page, "birdsview").getByRole("link");
  await expect(tile).toHaveCSS("outline-style", "solid");
  await expect(tile).toHaveCSS("outline-color", LIME);
  await expectOnlyCrescendo(page, "birdsview");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/birdsview$/);
});

test("touch press, release, and tap work on the birdsview tile", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const tile = tileOf(page, "birdsview").getByRole("link");
    await tile.scrollIntoViewIfNeeded();
    await tile.dispatchEvent("pointerdown", { pointerType: "touch" });
    await expectOnlyCrescendo(page, "birdsview");
    await tile.dispatchEvent("pointerup", { pointerType: "touch" });
    await expect(tileOf(page, "birdsview")).toHaveAttribute("data-crescendo", "false");
    await tile.tap();
    await expect(page).toHaveURL(/\/work\/birdsview$/);
  } finally {
    await context.close();
  }
});
