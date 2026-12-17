import { expect, test } from "@playwright/test";
import { elevatedDecks } from "@/content/projects/authored/elevated-decks";
import { listWallProjects } from "@/content/projects/catalog";
import selection from "@/content/projects/selection.json";
import { cssColor } from "./support/color";

const DEMO_URL = "https://elevated-decks-silk.vercel.app";

test("published elevated-decks case study renders reviewed copy, three plates, the demo link, and metadata", async ({
  page,
  request,
}) => {
  const response = await page.goto("/work/elevated-decks");
  expect(response?.status()).toBe(200);

  const article = page.locator("article.case");
  await expect(article).toHaveClass(/case--elevated-decks/);
  await expect(article).toHaveCSS("--case-accent", elevatedDecks.tile.palette.accent);
  await expect(article.getByRole("heading", { level: 1 })).toHaveText(elevatedDecks.title);
  await expect(article.locator(".case__pitch")).toHaveText(elevatedDecks.pitch);
  await expect(article.locator(".case__silkscreen")).toHaveText(`${elevatedDecks.tile.motif} · elevated-decks`);
  await expect(page.getByText("Draft copy — pending review")).toHaveCount(0);
  await expect(article).not.toContainText(/UNFINISHED/i);

  // Story sections in order, and stack
  const story = article.locator(".case__story-list > li");
  expect(await story.evaluateAll((items) => items.map((item) => item.getAttribute("data-kind")))).toEqual([
    "problem",
    "build",
    "result",
  ]);
  for (const section of elevatedDecks.story) {
    const item = article.locator(`.case__story-list > li[data-kind="${section.kind}"]`);
    await expect(item.getByRole("heading", { level: 3 })).toHaveText(section.heading);
    await expect(item.locator("p").last()).toHaveText(section.body);
  }
  await expect(article.locator(".case__stack li")).toHaveText([...elevatedDecks.stack]);

  // Three plates: Booth, lesson, Coach Replay
  const figures = article.locator(".case__shots figure");
  await expect(figures).toHaveCount(3);
  for (const [index, shot] of elevatedDecks.screenshots.entries()) {
    const image = figures.nth(index).getByRole("img", { name: shot.alt, exact: true });
    await image.scrollIntoViewIfNeeded();
    await expect(image).toHaveAttribute("src", shot.src);
    await expect(figures.nth(index).locator("figcaption")).toHaveText(shot.caption);
    await expect
      .poll(() => image.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }

  // Demo link with the exact URL; no repository link and no enrichment stats
  await expect(article.getByRole("link", { name: /Live demo/i })).toHaveAttribute("href", DEMO_URL);
  await expect(article.getByRole("link", { name: /Repository/i })).toHaveCount(0);
  await expect(article.locator(".enrichment")).toHaveCount(0);

  // Canonical, Open Graph, social image, and sitemap
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.mitchmele.dev/work/elevated-decks",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Elevated Decks/);
  const social = await request.get("/work/elevated-decks/opengraph-image");
  expect(social.status()).toBe(200);
  expect(social.headers()["content-type"]).toContain("image/png");
  expect((await social.body()).byteLength).toBeGreaterThan(1000);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("https://www.mitchmele.dev/work/elevated-decks</loc>");
});

test.describe("featured elevated-decks follows elevated-bpm on the wall and in the Site intro index", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  test("the selection features elevated-decks once, directly after elevated-bpm on the same row, and the wall renders it", async ({
    page,
  }) => {
    const featured: readonly string[] = selection.featured;
    const bpmIndex = featured.indexOf("elevated-bpm");
    expect(featured.filter((slug) => slug === "elevated-decks")).toHaveLength(1);
    expect(featured.indexOf("elevated-decks")).toBe(bpmIndex + 1);
    expect(bpmIndex % 2, "elevated-bpm starts a two-column row so elevated-decks shares it").toBe(0);

    const wall = page.getByRole("region", { name: "Project wall" });
    expect(
      await wall.locator("[data-tile-slug]").evaluateAll((tiles) => tiles.map((tile) => tile.getAttribute("data-tile-slug"))),
    ).toEqual(featured);
    await expect(wall.locator(".project-wall__grid > li")).toHaveCount(featured.length);
    await expect(wall.getByRole("link")).toHaveCount(featured.length);
    await expect(wall.locator('[class$="__index"]')).toHaveText(
      featured.map((_, index) => String(index + 1).padStart(2, "0")),
    );
    await expect(wall.locator("li:empty")).toHaveCount(0);

    const bpmBox = await wall.locator('[data-tile-slug="elevated-bpm"]').boundingBox();
    const decksBox = await wall.locator('[data-tile-slug="elevated-decks"]').boundingBox();
    expect(bpmBox).not.toBeNull();
    expect(decksBox).not.toBeNull();
    expect(Math.abs(bpmBox!.y - decksBox!.y), "elevated-bpm and elevated-decks share a row at 1440px").toBeLessThanOrEqual(1);
    expect(decksBox!.x, "elevated-decks sits to the right of elevated-bpm").toBeGreaterThan(bpmBox!.x);
  });

  test("the Site intro index lists Elevated Decks after Elevated BPM with its invitation and accent", async ({ page }) => {
    const wallProjects = listWallProjects();
    const position = wallProjects.findIndex((project) => project.slug === "elevated-decks");
    expect(wallProjects[position - 1]?.slug).toBe("elevated-bpm");

    const rows = page.getByRole("navigation", { name: "Featured projects" }).getByRole("link");
    await expect(rows).toHaveCount(wallProjects.length);
    const row = rows.nth(position);
    await expect(row).toHaveAttribute("href", "/work/elevated-decks");
    await expect(row).toHaveAccessibleName(`${elevatedDecks.invitation} ${elevatedDecks.title}`);
    await expect(row.locator(".site-intro__position")).toHaveCSS(
      "color",
      cssColor(elevatedDecks.tile.palette.accent),
    );
  });

  test("hover and keyboard focus on the row crescendo the tile, one at a time, and Enter navigates", async ({ page }) => {
    const position = listWallProjects().findIndex((project) => project.slug === "elevated-decks");
    const rows = page.getByRole("navigation", { name: "Featured projects" }).getByRole("link");
    const decks = page.locator('[data-tile-slug="elevated-decks"]');
    const bpm = page.locator('[data-tile-slug="elevated-bpm"]');
    const active = page.locator('.tile-motion[data-crescendo="true"]');

    await rows.nth(position).hover();
    await expect(decks).toHaveAttribute("data-crescendo", "true");
    await expect(active).toHaveCount(1);

    await rows.nth(position - 1).hover();
    await expect(bpm).toHaveAttribute("data-crescendo", "true");
    await expect(decks).toHaveAttribute("data-crescendo", "false");
    await expect(active).toHaveCount(1);

    await page.mouse.move(0, 0);
    await rows.nth(position).focus();
    await expect(decks).toHaveAttribute("data-crescendo", "true");
    await expect(active).toHaveCount(1);

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/\/work\/elevated-decks$/);
  });

  test("a mobile tap on the row navigates without a stray crescendo", async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    try {
      const page = await context.newPage();
      await page.goto("/");
      const position = listWallProjects().findIndex((project) => project.slug === "elevated-decks");
      await page.route("**/work/elevated-decks", async (route) => {
        await new Promise((resolve) => setTimeout(resolve, 250));
        await route.continue();
      });
      await page.getByRole("navigation", { name: "Featured projects" }).getByRole("link").nth(position).tap();
      await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(0);
      await expect(page).toHaveURL(/\/work\/elevated-decks$/);
    } finally {
      await context.close();
    }
  });
});
