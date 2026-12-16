import { expect, test, type Page } from "@playwright/test";
import type { ChildProcess } from "node:child_process";
import { rmSync } from "node:fs";
import { elevatedBpm } from "@/content/projects/authored/elevated-bpm";
import { elevatedDecks } from "@/content/projects/authored/elevated-decks";
import { contrast, cssColor, parseColor, type Rgb } from "./support/color";
import { expectRenderedFont } from "./support/rendered-font";
import {
  createShowcaseApp,
  writeFeaturedSelection,
  writePublishedSelection,
} from "./support/showcase-app";
import { buildTransmissionApp, serveTransmissionApp } from "./support/transmission-app";

const PORT = 3047;
const ORIGIN = `http://127.0.0.1:${PORT}`;
const CHROME_LIME = "#c6ff00";

test.describe("elevated-decks booth tile and Site intro seam", () => {
  test.describe.configure({ mode: "serial" });
  let dir = "";
  let server: ChildProcess | undefined;

  async function stopServer() {
    const running = server;
    server = undefined;
    if (running && running.exitCode === null && running.signalCode === null) {
      const exited = new Promise((resolve) => running.once("exit", resolve));
      running.kill();
      await exited;
    }
  }

  test.beforeAll(async () => {
    test.setTimeout(240_000);
    dir = createShowcaseApp();
    writePublishedSelection(dir, ["elevated-bpm", "elevated-decks"]);
    writeFeaturedSelection(dir, ["elevated-bpm", "elevated-decks"]);
    await buildTransmissionApp(dir);
    server = await serveTransmissionApp(dir, PORT);
  });

  test.afterAll(async () => {
    await stopServer();
    if (dir) rmSync(dir, { recursive: true, force: true });
  });

  test("renders booth tile beside elevated-bpm with Chakra Petch, IBM Plex Mono, distinct cyan accent, and AA contrast", async ({
    page,
  }) => {
    await page.goto(ORIGIN);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => document.fonts.ready);

    const wall = page.getByRole("region", { name: "Project wall" });
    const siteIndex = page.getByRole("navigation", { name: "Featured projects" });

    // Wall order and Site intro index destinations place elevated-decks directly after elevated-bpm
    expect(
      await wall.locator("[data-tile-slug]").evaluateAll((tiles) =>
        tiles.map((t) => t.getAttribute("data-tile-slug")),
      ),
    ).toEqual(["elevated-bpm", "elevated-decks"]);

    expect(
      await siteIndex.getByRole("link").evaluateAll((links) =>
        links.map((l) => l.getAttribute("href")),
      ),
    ).toEqual(["/work/elevated-bpm", "/work/elevated-decks"]);

    const indexRow = siteIndex.getByRole("link").nth(1);
    await expect(indexRow).toHaveAccessibleName(
      `${elevatedDecks.invitation} ${elevatedDecks.title}`,
    );

    const motion = wall.locator('[data-tile-slug="elevated-decks"]');
    const links = motion.getByRole("link");
    await expect(links).toHaveCount(1);
    const tile = links.first();
    await expect(tile).toHaveAttribute("href", "/work/elevated-decks");

    // Shared TileMeta fields
    await expect(tile).toContainText("02");
    await expect(tile.locator("strong")).toHaveText(elevatedDecks.title);
    await expect(tile).toContainText(elevatedDecks.pitch);
    await expect(tile).toContainText(/Open case study/);

    // Decorative stage is hidden from assistive technology; CSS/SVG only; no unfinished marker
    const decorativeStage = tile.locator('[aria-hidden="true"]').first();
    await expect(decorativeStage).toBeVisible();
    await expect(tile).not.toContainText(/UNFINISHED/i);
    await expect(tile.locator(".enrichment")).toHaveCount(0);
    await expect(tile.locator("canvas, img, audio")).toHaveCount(0);

    const boothSvg = decorativeStage.locator("svg").first();
    await expect(boothSvg).toBeVisible();
    const svgBox = await boothSvg.boundingBox();
    expect(svgBox?.width ?? 0).toBeGreaterThan(150);
    expect(svgBox?.height ?? 0).toBeGreaterThan(80);

    // Accessible text excludes decorative booth labels
    const accessibleText = await tile.evaluate((el) => {
      const clone = el.cloneNode(true) as HTMLElement;
      clone.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
      return clone.textContent?.replace(/\s+/g, " ").trim() ?? "";
    });
    expect(accessibleText).toContain(elevatedDecks.title);
    expect(accessibleText).toContain(elevatedDecks.pitch);
    expect(accessibleText).not.toContain("MX-02");
    expect(accessibleText).not.toContain("DK-A");
    expect(accessibleText).not.toContain("DK-B");

    // Real browser font checks: Chakra Petch display + IBM Plex Mono readouts
    await expectRenderedFont(tile.locator("strong"), "Chakra Petch");
    await expectRenderedFont(tile.getByText(elevatedDecks.pitch), "IBM Plex Mono");

    // Palette, distinct rendered accent, and AA contrast checks
    const palette = elevatedDecks.tile.palette;
    const bpmTile = wall.locator('[data-tile-slug="elevated-bpm"]').getByRole("link");
    await expect(tile).toHaveCSS("background-color", cssColor(palette.ground));
    await expect(tile).toHaveCSS("--tile-accent", palette.accent);

    const renderedAccent = await tile.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--tile-accent").trim(),
    );
    const renderedBpmAccent = await bpmTile.evaluate((el) =>
      getComputedStyle(el).getPropertyValue("--tile-accent").trim(),
    );
    const renderedChromeLime = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-lime").trim(),
    );
    expect(cssColor(renderedAccent)).toBe(cssColor(palette.accent));
    expect(cssColor(renderedAccent)).toBe(cssColor("#2ee6ff"));
    expect(cssColor(renderedAccent)).not.toBe(cssColor(renderedChromeLime || CHROME_LIME));
    expect(cssColor(renderedAccent)).not.toBe(cssColor(renderedBpmAccent));
    expect(cssColor(renderedBpmAccent)).toBe(cssColor(elevatedBpm.tile.palette.accent));

    expect(contrast(palette.ink, palette.ground), "ink on ground").toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette.mute, palette.ground), "mute on ground").toBeGreaterThanOrEqual(4.5);
    expect(contrast(palette.accent, palette.ground), "accent on ground").toBeGreaterThanOrEqual(4.5);

    const chromeInk = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
    const composited = (color: string, groundColor = chromeInk): Rgb => {
      const [r, g, b, alpha = 1] = (color.match(/[\d.]+/g) ?? []).map(Number);
      const ground = parseColor(groundColor);
      return [r, g, b].map((ch, i) => ch * alpha + ground[i] * (1 - alpha)) as Rgb;
    };
    const expectRowSpansMeetAA = async (label: string) => {
      const colors = await indexRow
        .locator("span")
        .evaluateAll((spans) => spans.map((s) => getComputedStyle(s).color));
      for (const color of colors) {
        expect(contrast(composited(color), chromeInk), label).toBeGreaterThanOrEqual(4.5);
      }
    };

    // Site intro row contrast at rest and hover + focus ring
    await expectRowSpansMeetAA("Site intro row at rest");
    await indexRow.hover();
    await expect(indexRow.getByText(elevatedDecks.invitation)).toHaveCSS(
      "color",
      cssColor(palette.accent),
    );
    await expectRowSpansMeetAA("Site intro row on hover");

    await page.mouse.move(0, 0);
    await page.keyboard.press("Tab");
    await indexRow.focus();
    const rowRing = await indexRow.evaluate((el) => getComputedStyle(el).outlineColor);
    expect(contrast(composited(rowRing), chromeInk), "Site intro row focus ring").toBeGreaterThanOrEqual(3);

    // Tile meta text contrast on tile ground
    for (const locator of [
      tile.locator("strong"),
      tile.getByText("02", { exact: true }),
      tile.getByText(elevatedDecks.pitch),
      tile.getByText(/Open case study/),
    ]) {
      const color = await locator.evaluate((el) => getComputedStyle(el).color);
      expect(contrast(composited(color, palette.ground), palette.ground)).toBeGreaterThanOrEqual(4.5);
    }
  });

  test("reduced motion freezes deliberate static booth art across 390, 768, and 1440px and renders static case-study artwork", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(ORIGIN);

    const wall = page.getByRole("region", { name: "Project wall" });
    const siteIndex = page.getByRole("navigation", { name: "Featured projects" });
    const motion = wall.locator('[data-tile-slug="elevated-decks"]');
    const link = motion.getByRole("link");

    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expectNoOverflow(page);
    }

    await page.setViewportSize({ width: 1440, height: 900 });
    await link.scrollIntoViewIfNeeded();

    const boothSvg = link.locator('[aria-hidden="true"] svg').first();
    await expect(boothSvg).toBeVisible();
    const box = await boothSvg.boundingBox();
    expect(box?.width ?? 0).toBeGreaterThan(150);
    expect(box?.height ?? 0).toBeGreaterThan(80);

    const animatedParts = motion.locator("[data-anim]");
    expect(await animatedParts.count()).toBeGreaterThan(0);
    expect(
      await animatedParts.evaluateAll((els) =>
        els.every((el) => getComputedStyle(el).animationName === "none"),
      ),
    ).toBe(true);

    // No running animations at rest, on tile hover, or on index-row hover/focus
    const runningAnimations = () =>
      motion.evaluate((el) =>
        el
          .getAnimations({ subtree: true })
          .filter((a) => Number(a.effect?.getComputedTiming().duration ?? 0) > 1).length,
      );

    expect(await runningAnimations()).toBe(0);
    await link.hover();
    expect(await runningAnimations()).toBe(0);

    const indexRow = siteIndex.getByRole("link").nth(1);
    await indexRow.hover();
    expect(await runningAnimations()).toBe(0);
    await indexRow.focus();
    expect(await runningAnimations()).toBe(0);

    // Keyboard focus and Enter activation reach the case study with finished static artwork
    await page.keyboard.press("Tab");
    await link.focus();
    await expect(link).toHaveCSS("outline-style", "solid");
    await expect(link).toHaveCSS("outline-color", cssColor(CHROME_LIME));
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`${ORIGIN}/work/elevated-decks`);

    const caseHero = page.locator("article header");
    await expect(caseHero).not.toContainText(/UNFINISHED/i);
    await expectRenderedFont(caseHero.locator("h1"), "Chakra Petch");
    const caseArtSvg = caseHero.locator('[aria-hidden="true"] svg').first();
    await expect(caseArtSvg).toBeVisible();
    const artBox = await caseArtSvg.boundingBox();
    expect(artBox?.width ?? 0).toBeGreaterThan(200);
    expect(artBox?.height ?? 0).toBeGreaterThan(80);
    await expect(caseHero.locator("canvas, audio")).toHaveCount(0);

    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await expectNoOverflow(page);
    }
  });

  test("ambient, crescendo transition, exclusivity with elevated-bpm, index coupling, compositor keyframes, off-screen pause, and mobile touch", async ({
    page,
    browser,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(ORIGIN);
    await page.mouse.move(0, 0);

    const wall = page.getByRole("region", { name: "Project wall" });
    const siteIndex = page.getByRole("navigation", { name: "Featured projects" });
    const bpmMotion = wall.locator('[data-tile-slug="elevated-bpm"]');
    const decksMotion = wall.locator('[data-tile-slug="elevated-decks"]');
    const bpmLink = bpmMotion.getByRole("link");
    const decksLink = decksMotion.getByRole("link");
    const bpmRow = siteIndex.getByRole("link").first();
    const decksRow = siteIndex.getByRole("link").nth(1);

    const activeAnimations = () =>
      decksMotion.evaluate((el) =>
        [...el.querySelectorAll("[data-anim]")].map((node) => {
          const cs = getComputedStyle(node);
          return `${cs.animationName}|${cs.animationDuration}`;
        }),
      );

    // Ambient motion runs when in view
    await decksLink.scrollIntoViewIfNeeded();
    await expect(decksMotion).toHaveAttribute("data-in-view", "true");
    await expect(decksMotion).toHaveAttribute("data-crescendo", "false");
    const ambientState = await activeAnimations();
    expect(ambientState.length).toBeGreaterThan(0);
    expect(ambientState.some((entry) => !entry.startsWith("none|"))).toBe(true);
    expect(
      await decksMotion.locator("[data-anim]").evaluateAll((els) =>
        els
          .filter((el) => getComputedStyle(el).animationName !== "none")
          .every((el) => getComputedStyle(el).animationPlayState === "running"),
      ),
    ).toBe(true);

    // Hover crescendo on elevated-decks + exclusivity against elevated-bpm
    await decksLink.hover();
    await expect(decksMotion).toHaveAttribute("data-crescendo", "true");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);
    const crescendoState = await activeAnimations();
    expect(crescendoState).not.toEqual(ambientState);

    // Compositor-only motion contract (transform and opacity only; no keyframe names asserted)
    const animatedProperties = await page.evaluate(() => {
      const used = new Set<string>();
      for (const el of document.querySelectorAll('[data-tile-slug="elevated-decks"] [data-anim]')) {
        for (const name of getComputedStyle(el).animationName.split(",")) {
          const trimmed = name.trim();
          if (trimmed && trimmed !== "none") used.add(trimmed);
        }
      }
      const properties = new Set<string>();
      for (const sheet of [...document.styleSheets]) {
        let rules: CSSRuleList;
        try {
          rules = sheet.cssRules;
        } catch {
          continue;
        }
        for (const rule of [...rules]) {
          if (!(rule instanceof CSSKeyframesRule) || !used.has(rule.name)) continue;
          for (const frame of [...rule.cssRules] as CSSKeyframeRule[]) {
            for (const prop of [...frame.style]) properties.add(prop);
          }
        }
      }
      return [...properties].sort();
    });
    expect(animatedProperties.length).toBeGreaterThan(0);
    for (const prop of animatedProperties) {
      expect(["opacity", "transform"]).toContain(prop);
    }

    // Hover handoff to elevated-bpm preserves one crescendo at a time
    await bpmLink.hover();
    await expect(decksMotion).toHaveAttribute("data-crescendo", "false");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Keyboard focus crescendo + handoff between companions
    await page.mouse.move(0, 0);
    await bpmLink.focus();
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "true");
    await expect(decksMotion).toHaveAttribute("data-crescendo", "false");
    await page.keyboard.press("Tab");
    await expect(decksMotion).toHaveAttribute("data-crescendo", "true");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Site intro index-row hover and focus drive elevated-decks crescendo exclusively
    await page.mouse.move(0, 0);
    await decksRow.hover();
    await expect(decksMotion).toHaveAttribute("data-crescendo", "true");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    await bpmRow.hover();
    await expect(decksMotion).toHaveAttribute("data-crescendo", "false");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    await page.mouse.move(0, 0);
    await decksRow.focus();
    await expect(decksMotion).toHaveAttribute("data-crescendo", "true");
    await expect(bpmMotion).toHaveAttribute("data-crescendo", "false");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);

    // Off-screen pause
    await page.locator("footer").scrollIntoViewIfNeeded();
    await expect(decksMotion).toHaveAttribute("data-in-view", "false");
    expect(
      await decksMotion
        .locator("[data-anim]")
        .evaluateAll((els) =>
          els.every((el) => getComputedStyle(el).animationPlayState === "paused"),
        ),
    ).toBe(true);

    // Mobile touch press/release/navigation
    const touch = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    try {
      const phone = await touch.newPage();
      await phone.goto(ORIGIN);
      await expectNoOverflow(phone);
      const phoneMotion = phone.locator('[data-tile-slug="elevated-decks"]');
      const phoneLink = phoneMotion.getByRole("link");
      await phoneLink.scrollIntoViewIfNeeded();
      await phoneLink.dispatchEvent("pointerdown", { pointerType: "touch" });
      await expect(phoneMotion).toHaveAttribute("data-crescendo", "true");
      await expect(phone.locator('[data-crescendo="true"]')).toHaveCount(1);
      await phoneLink.dispatchEvent("pointerup", { pointerType: "touch" });
      await expect(phoneMotion).toHaveAttribute("data-crescendo", "false");
      await phoneLink.tap();
      await expect(phone).toHaveURL(`${ORIGIN}/work/elevated-decks`);
    } finally {
      await touch.close();
    }
  });
});

async function expectNoOverflow(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    await new Promise<void>((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
    );
  });
  const dimensions = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));
  expect(dimensions.scroll).toBeLessThanOrEqual(dimensions.viewport);
}
