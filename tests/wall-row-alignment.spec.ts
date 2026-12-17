import { expect, test, type Page } from "@playwright/test";
import type { ChildProcess } from "node:child_process";
import { rmSync } from "node:fs";
import { listWallProjects } from "@/content/projects/catalog";
import { createShowcaseApp, writeFeaturedSelection } from "./support/showcase-app";
import { buildTransmissionApp, serveTransmissionApp } from "./support/transmission-app";

type TileMetrics = {
  slug: string;
  tileTop: number;
  tileLeft: number;
  tileInnerLeft: number;
  tileInnerRight: number;
  artTop: number;
  artBottom: number;
  artLeft: number;
  artRight: number;
  artHeight: number;
  metaTop: number;
  indexTop: number;
  titleTop: number;
};

async function measureTile(page: Page, slug: string): Promise<TileMetrics> {
  const link = page.locator(`#work [data-tile-slug="${slug}"]`).getByRole("link");
  return link.evaluate((el, tileSlug) => {
    const tile = el.getBoundingClientRect();
    const style = getComputedStyle(el);
    const art = el.firstElementChild!.getBoundingClientRect();
    const meta = el.querySelector('[class$="__meta"]')!;
    const metaRect = meta.getBoundingClientRect();
    const index = meta.querySelector('[class$="__index"]')!.getBoundingClientRect();
    const title = meta.querySelector("strong")!.getBoundingClientRect();
    return {
      slug: tileSlug,
      tileTop: tile.top,
      tileLeft: tile.left,
      tileInnerLeft: tile.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft),
      tileInnerRight: tile.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight),
      artTop: art.top,
      artBottom: art.bottom,
      artLeft: art.left,
      artRight: art.right,
      artHeight: art.height,
      metaTop: metaRect.top,
      indexTop: index.top,
      titleTop: title.top,
    };
  }, slug);
}

async function assertWallRowAlignment(page: Page, slugs: readonly string[]) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));

  const metrics: TileMetrics[] = [];
  for (const slug of slugs) {
    metrics.push(await measureTile(page, slug));
  }

  // Every tile's art stays inside its tile frame horizontally (never widened past the column by aspect-ratio).
  for (const tile of metrics) {
    expect(tile.artLeft, `${tile.slug} art left inside tile padding`).toBeGreaterThanOrEqual(tile.tileInnerLeft - 1);
    expect(tile.artRight, `${tile.slug} art right inside tile padding`).toBeLessThanOrEqual(tile.tileInnerRight + 1);
  }

  // Every two-column row aligns art band height, index top, and title top within 1px.
  for (let i = 0; i + 1 < metrics.length; i += 2) {
    const left = metrics[i];
    const right = metrics[i + 1];
    const pair = `${left.slug} / ${right.slug}`;
    expect(Math.abs(left.tileTop - right.tileTop), `${pair} tile top`).toBeLessThanOrEqual(1);
    expect(Math.abs(left.artHeight - right.artHeight), `${pair} art height`).toBeLessThanOrEqual(1);
    expect(Math.abs(left.indexTop - right.indexTop), `${pair} index row`).toBeLessThanOrEqual(1);
    expect(Math.abs(left.titleTop - right.titleTop), `${pair} title row`).toBeLessThanOrEqual(1);
    expect(left.metaTop - left.artBottom, `${left.slug} art-to-meta gap`).toBeGreaterThanOrEqual(15);
    expect(left.metaTop - left.artBottom, `${left.slug} art-to-meta gap`).toBeLessThanOrEqual(17);
  }

  // If odd length, the final solo tile sits in column 1 with its natural 1rem art-to-meta gap.
  if (metrics.length % 2 === 1) {
    const last = metrics[metrics.length - 1];
    expect(Math.abs(last.tileLeft - metrics[0].tileLeft), `${last.slug} solo column`).toBeLessThanOrEqual(1);
    expect(last.metaTop - last.artBottom, `${last.slug} solo art-to-meta gap`).toBeGreaterThanOrEqual(15);
    expect(last.metaTop - last.artBottom, `${last.slug} solo art-to-meta gap`).toBeLessThanOrEqual(17);
  }

  // Below 56rem, tiles stack in a single column at their natural heights with 1rem art-to-meta gap.
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    const stacked: TileMetrics[] = [];
    for (const slug of slugs) {
      stacked.push(await measureTile(page, slug));
    }
    for (let i = 0; i < stacked.length; i += 1) {
      expect(Math.abs(stacked[i].tileLeft - stacked[0].tileLeft), `${stacked[i].slug} column at ${width}px`).toBeLessThanOrEqual(1);
      expect(stacked[i].metaTop - stacked[i].artBottom, `${stacked[i].slug} gap at ${width}px`).toBeGreaterThanOrEqual(15);
      expect(stacked[i].metaTop - stacked[i].artBottom, `${stacked[i].slug} gap at ${width}px`).toBeLessThanOrEqual(17);
      if (i > 0) {
        expect(stacked[i].tileTop, `${stacked[i].slug} stacks below previous at ${width}px`).toBeGreaterThan(stacked[i - 1].tileTop);
      }
    }
  }
}

test("every two-column Project wall row aligns its art, index, and title at 1440px", async ({ page }) => {
  await page.goto("/");
  const slugs = listWallProjects().map((project) => project.slug);
  await assertWallRowAlignment(page, slugs);
});

test("row alignment holds for the six-tile Birdsview-first order and an odd-length wall", async ({ page }) => {
  test.setTimeout(360_000);
  const dir = createShowcaseApp();
  let server: ChildProcess | undefined;
  const origin = "http://127.0.0.1:3048";

  async function stopServer() {
    if (server && server.exitCode === null) {
      const running = server;
      const exited = new Promise((resolve) => running.once("exit", resolve));
      running.kill();
      const forced = setTimeout(() => running.kill("SIGKILL"), 10_000);
      await exited;
      clearTimeout(forced);
    }
    server = undefined;
  }

  try {
    const sixOrder = ["birdsview", "elevated-bpm", "elevated-decks", "terminal-one", "telescope", "sound-city"];
    writeFeaturedSelection(dir, sixOrder);
    await buildTransmissionApp(dir);
    server = await serveTransmissionApp(dir, 3048);
    await page.goto(origin, { timeout: 60_000 });
    await assertWallRowAlignment(page, sixOrder);
    await stopServer();

    // Odd-length wall: final tile sits alone in row 2 at its natural height.
    const oddOrder = ["birdsview", "elevated-bpm", "sound-city"];
    writeFeaturedSelection(dir, oddOrder);
    await buildTransmissionApp(dir);
    server = await serveTransmissionApp(dir, 3048);
    await page.goto(origin, { timeout: 60_000 });
    await assertWallRowAlignment(page, oddOrder);
  } finally {
    await stopServer();
    rmSync(dir, { recursive: true, force: true });
  }
});
