import { expect, test } from "@playwright/test";
import { soundCity } from "@/content/projects/authored/sound-city";
import { cssColor } from "./support/color";
import { expectRenderedFont } from "./support/rendered-font";

const projectWall = (page: import("@playwright/test").Page) =>
  page.getByRole("region", { name: "Project wall" });

const featuredIndex = (page: import("@playwright/test").Page) =>
  page.getByRole("navigation", { name: "Featured projects" });

test.describe("Sound City Violet haze rig tile", () => {
  test("renders one link, Bebas Neue display face, SVG rig art hidden from AT, no meter, and unchanged amber accent", async ({
    page,
  }) => {
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => document.fonts.ready);

    const wall = projectWall(page);
    const motion = wall.locator('[data-tile-slug="sound-city"]');
    const links = motion.getByRole("link");
    await expect(links).toHaveCount(1);

    const tile = links.first();
    await expect(tile).toHaveAttribute("href", "/work/sound-city");

    // Record palette and amber accent remain unchanged
    expect(soundCity.tile.palette).toEqual({
      ground: "#08090b",
      panel: "#17171b",
      ink: "#f1eee8",
      mute: "#97949a",
      accent: "#ffb000",
    });
    await expect(tile).toHaveCSS("--tile-accent", "#ffb000");

    // Flyer copy remains visible while decorative art stays hidden from assistive technology
    const decorativePoster = tile.locator('[aria-hidden="true"]').first();
    await expect(decorativePoster).toBeVisible();
    await expect(decorativePoster).toContainText("CHI / SOURCE VERIFIED");
    await expect(decorativePoster).toContainText("TONIGHT");
    await expect(decorativePoster).toContainText("HOUSE · TECHNO");
    await expect(decorativePoster).toContainText("AFTER DARK");

    const accessibleName = await tile.evaluate((el) => {
      const clone = el.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
      return clone.textContent?.replace(/\s+/g, " ").trim() ?? "";
    });
    expect(accessibleName).toContain("Sound City");
    expect(accessibleName).not.toContain("TONIGHT");
    expect(accessibleName).not.toContain("CHI / SOURCE VERIFIED");

    // Bebas Neue is actually rendered on the tile's display face
    await expectRenderedFont(tile.locator("strong"), "Bebas Neue");
    await expectRenderedFont(tile.getByText("TONIGHT", { exact: true }), "Bebas Neue");

    // SVG rig renders inside the decorative area; no canvas/img; old 12-bar meter is gone
    const rigSvg = decorativePoster.locator("svg");
    await expect(rigSvg).toBeVisible();
    const rigBox = await rigSvg.boundingBox();
    expect(rigBox?.width ?? 0).toBeGreaterThan(100);
    expect(rigBox?.height ?? 0).toBeGreaterThan(60);
    await expect(tile.locator("canvas, img")).toHaveCount(0);
    await expect(tile.locator(".sound-city-tile__meter")).toHaveCount(0);

    // Amber exclusion: neither the rig SVG nor the gutter battens paint amber (#ffb000)
    const rigUsesAmber = await decorativePoster.evaluate((poster) => {
      const amber = "rgb(255, 176, 0)";
      const rigNodes = [
        ...poster.querySelectorAll("svg, svg *, [data-anim], [data-anim] *"),
      ];
      return rigNodes.some((node) => {
        const style = getComputedStyle(node);
        return (
          style.fill === amber ||
          style.stroke === amber ||
          style.stopColor === amber ||
          style.backgroundColor === amber ||
          style.backgroundImage.includes(amber) ||
          style.boxShadow.includes(amber)
        );
      });
    });
    expect(rigUsesAmber).toBe(false);

    // Site intro index row accent remains #ffb000
    const soundCityRow = featuredIndex(page).getByRole("link", { name: /sound city/i });
    await soundCityRow.hover();
    await expect(soundCityRow.getByText(soundCity.invitation)).toHaveCSS(
      "color",
      cssColor("#ffb000"),
    );
  });

  test("reduced motion holds static rig art in converge pose with no running animations", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });

    const wall = projectWall(page);
    const motion = wall.locator('[data-tile-slug="sound-city"]');
    const tile = motion.getByRole("link");
    await tile.scrollIntoViewIfNeeded();

    const rigSvg = tile.locator('[aria-hidden="true"] svg');
    await expect(rigSvg).toBeVisible();
    await expect(tile.getByText("TONIGHT", { exact: true })).toBeVisible();

    // Animated rig layers freeze with non-zero static opacity and unrotated converge geometry
    const animatedParts = motion.locator("[data-anim]");
    expect(await animatedParts.count()).toBeGreaterThan(0);
    const staticState = await animatedParts.evaluateAll((els) =>
      els.map((el) => {
        const cs = getComputedStyle(el);
        return {
          animationName: cs.animationName,
          opacity: Number(cs.opacity),
          transform: cs.transform,
        };
      }),
    );
    expect(staticState.every((s) => s.animationName === "none")).toBe(true);
    expect(staticState.every((s) => s.opacity >= 0.7)).toBe(true);
    expect(staticState.every((s) => s.transform === "none" || s.transform === "matrix(1, 0, 0, 1, 0, 0)")).toBe(true);

    // No running animations at rest, on hover, or on index-row hover/focus
    const runningAnimations = () =>
      motion.evaluate((el) =>
        el
          .getAnimations({ subtree: true })
          .filter((a) => Number(a.effect?.getComputedTiming().duration ?? 0) > 1).length,
      );

    expect(await runningAnimations()).toBe(0);
    await tile.hover();
    expect(await runningAnimations()).toBe(0);

    const soundCityRow = featuredIndex(page).getByRole("link", { name: /sound city/i });
    await soundCityRow.hover();
    expect(await runningAnimations()).toBe(0);
    await soundCityRow.focus();
    expect(await runningAnimations()).toBe(0);
  });

  test("index-row hover/focus and tile hover/focus crescendo Sound City one tile at a time, and off-screen motion pauses", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.mouse.move(0, 0);

    const wall = projectWall(page);
    const motion = wall.locator('[data-tile-slug="sound-city"]');
    const tile = motion.getByRole("link");
    const otherTile = wall.locator('[data-tile-slug="telescope"]').getByRole("link");
    const soundCityRow = featuredIndex(page).getByRole("link", { name: /sound city/i });
    const otherRow = featuredIndex(page).getByRole("link", { name: /telescope/i });

    const activeRigAnimations = () =>
      motion.evaluate((el) =>
        [...el.querySelectorAll("[data-anim]")].map((node) => getComputedStyle(node).animationName),
      );

    // Ambient motion runs when in view
    await tile.scrollIntoViewIfNeeded();
    await expect(motion).toHaveAttribute("data-in-view", "true");
    await expect(motion).toHaveAttribute("data-crescendo", "false");
    const ambientNames = await activeRigAnimations();
    expect(ambientNames.length).toBeGreaterThan(0);
    expect(ambientNames.every((name) => name !== "none")).toBe(true);

    // Tile hover crescendos Sound City exclusively and switches rig layers into crescendo state
    await tile.hover();
    await expect(motion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);
    const crescendoNames = await activeRigAnimations();
    expect(crescendoNames).not.toEqual(ambientNames);

    // Handoff to another tile keeps only one crescendo active
    await otherTile.hover();
    await expect(motion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Tile keyboard focus crescendos Sound City exclusively and hands off on focus move
    await page.mouse.move(0, 0);
    await tile.focus();
    await expect(motion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    await otherTile.focus();
    await expect(motion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Site intro index-row hover crescendos Sound City exclusively
    await page.mouse.move(0, 0);
    await soundCityRow.hover();
    await expect(motion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Hovering another index row hands off crescendo
    await otherRow.hover();
    await expect(motion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Site intro index-row keyboard focus crescendos Sound City exclusively
    await page.mouse.move(0, 0);
    await soundCityRow.focus();
    await expect(motion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    await otherRow.focus();
    await expect(motion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Off-screen pause: scroll to top on mobile viewport so Sound City is below the fold
    await page.setViewportSize({ width: 390, height: 844 });
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(motion).toHaveAttribute("data-in-view", "false");
    expect(
      await motion
        .locator("[data-anim]")
        .evaluateAll((els) =>
          els.every((el) => getComputedStyle(el).animationPlayState === "paused"),
        ),
    ).toBe(true);
  });

  test("poster drops its amber frame while keeping amber signal elements, full-bleed rig, and visible gutter battens", async ({
    page,
  }) => {
    await page.goto("/");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => document.fonts.ready);

    const wall = projectWall(page);
    const tile = wall.locator('[data-tile-slug="sound-city"]').getByRole("link");
    const decorativePoster = tile.locator('[aria-hidden="true"]').first();
    const rigSvg = decorativePoster.locator("svg");

    await tile.scrollIntoViewIfNeeded();

    // Poster has no visible border
    await expect(decorativePoster).toHaveCSS("border-top-width", "0px");
    await expect(decorativePoster).toHaveCSS("border-right-width", "0px");
    await expect(decorativePoster).toHaveCSS("border-bottom-width", "0px");
    await expect(decorativePoster).toHaveCSS("border-left-width", "0px");

    // Rig SVG runs to the poster's edge
    const posterBox = await decorativePoster.boundingBox();
    const rigBox = await rigSvg.boundingBox();
    expect(posterBox).not.toBeNull();
    expect(rigBox).not.toBeNull();
    expect(Math.abs(rigBox!.x - posterBox!.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(rigBox!.y - posterBox!.y)).toBeLessThanOrEqual(1);
    expect(Math.abs(rigBox!.width - posterBox!.width)).toBeLessThanOrEqual(1);
    expect(Math.abs(rigBox!.height - posterBox!.height)).toBeLessThanOrEqual(1);

    // Flyer signal elements stay amber (#ffb000)
    const amber = cssColor("#ffb000");
    await expect(
      decorativePoster.getByText("CHI / SOURCE VERIFIED", { exact: true }),
    ).toHaveCSS("color", amber);
    const lineup = decorativePoster.locator(".sound-city-tile__lineup");
    await expect(lineup).toHaveCSS("border-top-width", "4px");
    await expect(lineup).toHaveCSS("border-top-color", amber);
    await expect(tile.locator(".sound-city-tile__index")).toHaveCSS("color", amber);
    await expect(tile.locator(".sound-city-tile__go")).toHaveCSS("color", amber);

    // Shared tile shell hover border stays amber while poster stays unframed
    await tile.hover();
    await expect(tile).toHaveCSS("border-top-color", amber);
    await expect(decorativePoster).toHaveCSS("border-top-width", "0px");
    await page.mouse.move(0, 0);

    // Side battens stay pinned to poster gutters and visible from 320px to 1536px
    for (const width of [320, 390, 768, 1440, 1536]) {
      await page.setViewportSize({ width, height: 900 });
      await tile.scrollIntoViewIfNeeded();
      await page.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(resolve)),
      );

      const layout = await decorativePoster.evaluate((poster) => {
        const posterRect = poster.getBoundingClientRect();
        const battens = [...poster.querySelectorAll(".sound-city-tile__batten")].map(
          (batten) => {
            const rect = batten.getBoundingClientRect();
            return {
              left: rect.left,
              right: rect.right,
              top: rect.top,
              bottom: rect.bottom,
              width: rect.width,
              height: rect.height,
            };
          },
        );
        return {
          poster: {
            left: posterRect.left,
            right: posterRect.right,
            top: posterRect.top,
            bottom: posterRect.bottom,
          },
          battens,
        };
      });

      expect(layout.battens, `batten count at ${width}px`).toHaveLength(2);
      const [leftBatten, rightBatten] = layout.battens;

      for (const [label, batten] of [
        ["left", leftBatten],
        ["right", rightBatten],
      ] as const) {
        expect(batten.width, `${label} batten width at ${width}px`).toBeGreaterThanOrEqual(2);
        expect(batten.height, `${label} batten height at ${width}px`).toBeGreaterThan(100);
        expect(batten.top, `${label} batten top at ${width}px`).toBeGreaterThanOrEqual(
          layout.poster.top,
        );
        expect(batten.bottom, `${label} batten bottom at ${width}px`).toBeLessThanOrEqual(
          layout.poster.bottom,
        );
      }

      expect(leftBatten.left, `left batten inside at ${width}px`).toBeGreaterThanOrEqual(
        layout.poster.left,
      );
      expect(
        leftBatten.left - layout.poster.left,
        `left batten gutter at ${width}px`,
      ).toBeLessThanOrEqual(16);
      expect(rightBatten.right, `right batten inside at ${width}px`).toBeLessThanOrEqual(
        layout.poster.right,
      );
      expect(
        layout.poster.right - rightBatten.right,
        `right batten gutter at ${width}px`,
      ).toBeLessThanOrEqual(16);
    }
  });
});
