import { expect, test } from "@playwright/test";
import selection from "@/content/projects/selection.json";

test("terminal-one publishes its sourced case study", async ({ page }) => {
  const response = await page.goto("/work/terminal-one");

  expect(response?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "Terminal One", level: 1 }),
  ).toBeVisible();
  await expect(main.getByText(/suggests options trades, with the reasoning behind each one/i)).toBeVisible();
  await expect(main.getByRole("img", { name: /portfolio console/i })).toBeVisible();
  await expect(main.getByRole("listitem").filter({ hasText: /^Spring Boot$/ })).toBeVisible();
  await expect(main.getByRole("link", { name: /repository/i })).toHaveAttribute(
    "href",
    "https://github.com/msmele345/terminal-one",
  );
  await expect(main.getByText(/draft copy/i)).toHaveCount(0);
});

test("telescope publishes its sourced case study", async ({ page }) => {
  const response = await page.goto("/work/telescope");

  expect(response?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "Telescope", level: 1 }),
  ).toBeVisible();
  await expect(main.getByText(/9,000 real stars/i)).toBeVisible();
  await expect(main.getByRole("img", { name: /local sky at 22:14/i })).toBeVisible();
  await expect(main.getByRole("listitem").filter({ hasText: /^Three.js$/ })).toBeVisible();
  await expect(main.getByRole("link", { name: /repository/i })).toHaveAttribute(
    "href",
    "https://github.com/msmele345/telescope",
  );
  await expect(main.getByRole("link", { name: /live demo/i })).toHaveAttribute(
    "href",
    "https://www.my-telescope.dev",
  );
  await expect(main.getByText(/draft copy/i)).toHaveCount(0);
});

test("sound-city publishes its sourced case study", async ({ page }) => {
  const response = await page.goto("/work/sound-city");

  expect(response?.status()).toBe(200);
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: "Sound City", level: 1 }),
  ).toBeVisible();
  await expect(main.getByText(/every listing links to its source/i)).toBeVisible();
  await expect(main.getByRole("img", { name: /chicago review queue/i })).toBeVisible();
  await expect(main.getByRole("listitem").filter({ hasText: /^Drizzle ORM$/ })).toBeVisible();
  await expect(main.getByRole("link", { name: /repository/i })).toHaveAttribute(
    "href",
    "https://github.com/msmele345/sound-city",
  );
  await expect(main.getByRole("link", { name: /live demo/i })).toHaveAttribute(
    "href",
    "https://sound-city-ten.vercel.app",
  );
  await expect(main.getByText(/draft copy/i)).toHaveCount(0);
});

test("each case study carries its project identity into the hero", async ({ page }) => {
  const identities = [
    { slug: "terminal-one", motif: ".case-motif--terminal", color: "rgb(215, 255, 227)" },
    { slug: "telescope", motif: ".case-motif--telescope", color: "rgb(238, 246, 255)" },
    { slug: "sound-city", motif: ".case-motif--sound-city", color: "rgb(241, 238, 232)" },
  ] as const;

  for (const identity of identities) {
    await page.goto(`/work/${identity.slug}`);
    await expect(page.locator(`article.case--${identity.slug}`)).toBeVisible();
    await expect(page.locator(identity.motif)).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
      "color",
      identity.color,
    );
  }
});

test("the project wall presents a chameleon tile for every featured project", async ({ page }) => {
  await page.goto("/");

  const wall = page.locator("#work");
  await expect(wall.locator(".tile-motion")).toHaveCount(selection.featured.length);

  const terminal = wall.getByRole("link", { name: /terminal one/i });
  await expect(terminal).toHaveAttribute("href", "/work/terminal-one");
  await expect(terminal.locator(".terminal-tile__ticker")).toBeVisible();

  const telescope = wall.getByRole("link", { name: /telescope/i });
  await expect(telescope).toHaveAttribute("href", "/work/telescope");
  await expect(telescope.locator(".telescope-tile__star")).toHaveCount(12);

  const soundCity = wall.getByRole("link", { name: /sound city/i });
  await expect(soundCity).toHaveAttribute("href", "/work/sound-city");
  await expect(soundCity.locator(".sound-city-tile__tonight")).toHaveText("TONIGHT");
});

test("ambient tiles hand off a single crescendo", async ({ page }) => {
  await page.goto("/");

  const wall = page.getByRole("region", { name: "Project wall" });
  const terminal = wall.getByRole("link", { name: /terminal one/i });
  const telescope = wall.getByRole("link", { name: /telescope/i });
  const soundCity = wall.getByRole("link", { name: /sound city/i });

  await expect(terminal.locator(".terminal-tile__ticker")).toHaveCSS(
    "animation-name",
    "terminal-tape",
  );
  await expect(telescope.locator(".telescope-tile__star").first()).toHaveCSS(
    "animation-name",
    "sky-twinkle",
  );
  await expect(soundCity.locator("[data-anim]").first()).not.toHaveCSS(
    "animation-name",
    "none",
  );

  await terminal.hover();
  await expect(terminal.locator(".terminal-tile__reels span").first()).toHaveCSS(
    "animation-name",
    "terminal-reel",
  );
  await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(1);

  await telescope.hover();
  await expect(telescope.locator(".telescope-tile__line").first()).toHaveCSS(
    "animation-name",
    "constellation-draw",
  );
  await expect(terminal.locator("..")).toHaveAttribute("data-crescendo", "false");
  await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(1);

  await soundCity.hover();
  await expect(soundCity.locator("..")).toHaveAttribute("data-crescendo", "true");
  await expect(page.locator('.tile-motion[data-crescendo="true"]')).toHaveCount(1);
});

test("reduced motion freezes every featured tile into deliberate static art", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  for (const slug of selection.featured) {
    const tile = page.locator(`[data-tile-slug="${slug}"]`);
    const animatedParts = tile.locator("[data-anim]");
    await expect(animatedParts.first()).toHaveCSS("animation-name", "none");
    expect(await animatedParts.count()).toBeGreaterThan(0);
  }

  await expect(page.locator(".telescope-tile__line").first()).toHaveCSS(
    "opacity",
    "0.75",
  );
  await expect(page.locator(".sound-city-tile__tonight")).toBeVisible();
  await expect(page.locator(".terminal-tile__score")).toHaveText("87.4");
});

test("github enrichment appears on every new tile and case study", async ({ page }) => {
  const projects = [
    { slug: "terminal-one", name: /terminal one/i, commits: "321" },
    { slug: "telescope", name: /telescope/i, commits: "222" },
    { slug: "sound-city", name: /sound city/i, commits: "444" },
  ] as const;

  await page.goto("/");
  for (const project of projects) {
    const tile = page.getByRole("region", { name: "Project wall" }).getByRole("link", { name: project.name });
    await expect(tile.locator(".enrichment--tile")).toContainText(
      `${project.commits} commits`,
    );
  }

  for (const project of projects) {
    await page.goto(`/work/${project.slug}`);
    await expect(page.locator(".enrichment--case dd").first()).toHaveText(
      project.commits,
    );
  }
});

test("each new case study includes a reviewable screenshot set", async ({ page }) => {
  for (const slug of ["terminal-one", "telescope", "sound-city"]) {
    await page.goto(`/work/${slug}`);
    await expect(page.locator(".case__shots img")).toHaveCount(2);
    await expect(page.locator(".case__shots figcaption")).toHaveCount(2);
  }
});

test("tap-and-hold owns the mobile crescendo and off-screen motion pauses", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const widths = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(widths.content).toBe(widths.viewport);

  const motion = page.locator('[data-tile-slug="sound-city"]');
  const tile = page.getByRole("region", { name: "Project wall" }).getByRole("link", { name: /sound city/i });
  const animated = tile.locator("[data-anim]").first();
  await motion.scrollIntoViewIfNeeded();
  await expect(motion).toHaveAttribute("data-in-view", "true");
  await expect(animated).toHaveCSS("animation-play-state", "running");

  await tile.dispatchEvent("pointerdown", { pointerType: "touch" });
  await expect(motion).toHaveAttribute("data-crescendo", "true");
  await tile.dispatchEvent("pointerup", { pointerType: "touch" });
  await expect(motion).toHaveAttribute("data-crescendo", "false");

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(motion).toHaveAttribute("data-in-view", "false");
  await expect(animated).toHaveCSS("animation-play-state", "paused");
});

test("terminal-one screen fills its art band with no dead space below the reels", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const terminal = page.locator('#work [data-tile-slug="terminal-one"]').getByRole("link");

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const { reelsBottom, screenInnerBottom } = await terminal.evaluate((el) => {
      const screen = el.querySelector(".terminal-tile__screen")!;
      const style = getComputedStyle(screen);
      const rect = screen.getBoundingClientRect();
      return {
        reelsBottom: screen.querySelector(".terminal-tile__reels")!.getBoundingClientRect().bottom,
        screenInnerBottom: rect.bottom - parseFloat(style.borderBottomWidth) - parseFloat(style.paddingBottom),
      };
    });
    // The reels sit on the screen's floor whatever height a taller row partner stretches it to.
    expect(Math.abs(screenInnerBottom - reelsBottom), `reels on screen floor at ${width}px`).toBeLessThanOrEqual(1);
  }
});
