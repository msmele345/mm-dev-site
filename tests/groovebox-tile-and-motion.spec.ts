import { expect, test, type Locator, type Page } from "@playwright/test";
import { elevatedBpm } from "@/content/projects/authored/elevated-bpm";
import { listWallProjects } from "@/content/projects/catalog";

// Elevated Decks' pitch also names Elevated BPM, so find the tile by its slug.
const tile = (page: Page) => page.locator('#work [data-tile-slug="elevated-bpm"]').getByRole("link");
const playhead = (page: Page) => page.locator(".groovebox-tile__playhead");
const litGlow = (page: Page) =>
  page.locator('.groovebox-tile__step[data-lit="true"] .groovebox-tile__step-glow').first();

// The worked acid line from elevated-bpm's field guide 04 (1-based steps).
const ACID_NOTES = [1, 2, 4, 5, 6, 7, 9, 10, 12, 13, 15, 16];
const ACID_ACCENTS = [4, 10, 12];
const ACID_SLIDES = [6, 12];
// Sixteen sixteenths at the deck's default 130 BPM.
const BAR_SECONDS = (60 / 130) * 4;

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

  // Faceplate: a small hardware label and tempo readout, 16 sequencer steps,
  // the BL-303 bass lane, 4 hardware pads, and 4 filter knobs.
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
  await expect(card.locator(".groovebox-tile__readout")).toHaveText("130");
  await expect(card.locator(".groovebox-tile__lane-step")).toHaveCount(16);
  await expect(card.locator(".groovebox-tile__knob")).toHaveCount(4);
  await expect(card.locator(".groovebox-tile__knob-label")).toHaveText([
    "CUTOFF",
    "RES",
    "DECAY",
    "ENV MOD",
  ]);

  // Drawings, not controls: the tile is one link with nothing focusable inside.
  await expect(
    card.locator("a, button, input, select, textarea, [tabindex]"),
  ).toHaveCount(0);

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

test("the bass lane plays the field guide's acid line", async ({ page }) => {
  await page.goto("/");

  const lane = tile(page).locator(".groovebox-tile__lane");
  const notes = lane.locator(".groovebox-tile__note");
  await expect(notes).toHaveCount(ACID_NOTES.length);
  expect(
    await notes.evaluateAll((nodes) => nodes.map((node) => Number(node.getAttribute("data-step")))),
  ).toEqual(ACID_NOTES);

  // Three pitch heights: C2, E♭2, C3, drawn low to high.
  const pitches = await notes.evaluateAll((nodes) =>
    nodes.map((node) => ({
      pitch: node.getAttribute("data-pitch"),
      y: node.getBoundingClientRect().top,
    })),
  );
  expect(new Set(pitches.map(({ pitch }) => pitch))).toEqual(new Set(["C2", "Eb2", "C3"]));
  const yOf = (pitch: string) => pitches.find((note) => note.pitch === pitch)!.y;
  expect(yOf("C3")).toBeLessThan(yOf("Eb2"));
  expect(yOf("Eb2")).toBeLessThan(yOf("C2"));

  const accents = lane.locator('.groovebox-tile__note[data-accent="true"]');
  expect(
    await accents.evaluateAll((nodes) => nodes.map((node) => Number(node.getAttribute("data-step")))),
  ).toEqual(ACID_ACCENTS);

  const ties = lane.locator(".groovebox-tile__tie");
  expect(
    await ties.evaluateAll((nodes) => nodes.map((node) => Number(node.getAttribute("data-from")))),
  ).toEqual(ACID_SLIDES);
});

test("the faceplate has no empty band at any width", async ({ page }) => {
  await page.goto("/");
  const faceplate = tile(page).locator(".groovebox-tile__faceplate");

  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => document.fonts.ready);
    const layout = await faceplate.evaluate((el) => {
      const sections = [".groovebox-tile__topline", ".groovebox-tile__sequencer", ".groovebox-tile__strip"]
        .map((selector) => el.querySelector(selector)!.getBoundingClientRect());
      const lane = el.querySelector(".groovebox-tile__lane")!.getBoundingClientRect();
      return {
        gaps: sections.slice(1).map((rect, i) => rect.top - sections[i].bottom),
        laneShare: lane.height / el.getBoundingClientRect().height,
      };
    });
    for (const gap of layout.gaps) {
      expect(gap, `${width}px gap between faceplate sections`).toBeLessThanOrEqual(16);
    }
    expect(layout.laneShare, `${width}px bass lane share`).toBeGreaterThanOrEqual(0.3);
  }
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
  await expect(litGlow(page)).toHaveCSS("animation-name", "groove-ambient");
  await expect(litGlow(page)).toHaveCSS("animation-play-state", "running");
  await expect(page.locator(".groovebox-tile__knob--cutoff .groovebox-tile__pointer")).toHaveCSS(
    "animation-name",
    "groove-drift",
  );
  // The playhead only runs in the crescendo.
  await expect(playhead(page)).toHaveCSS("opacity", "0");
});

async function expectRunningGroove(page: Page) {
  await expect(playhead(page)).toHaveCSS("animation-name", "groove-playhead");
  await expect(playhead(page)).toHaveCSS("animation-duration", `${BAR_SECONDS.toFixed(3).replace(/0+$/, "")}s`);
  await expect(playhead(page)).toHaveCSS("animation-timing-function", "steps(16)");
  await expect(playhead(page)).toHaveCSS("opacity", "1");
  for (const knob of ["cutoff", "env-mod"]) {
    await expect(
      page.locator(`.groovebox-tile__knob--${knob} .groovebox-tile__pointer`),
    ).toHaveCSS("animation-name", "groove-sweep");
  }
  await expect(
    page.locator('.groovebox-tile__note[data-accent="true"]').first(),
  ).toHaveCSS("animation-name", "groove-accent");
  await expect(page.locator(".groovebox-tile__tie").first()).toHaveCSS("animation-name", "groove-tie");
}

test("hover triggers the crescendo", async ({ page }) => {
  await page.goto("/");

  await tile(page).hover();
  await expectRunningGroove(page);
  await expect(playhead(page)).toHaveCSS("animation-play-state", "running");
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

  await expectRunningGroove(page);
  await expect(card).toHaveCSS("outline-color", "rgb(198, 255, 0)");
});

test("reduced motion renders the deliberate static state", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  const card = tile(page);
  await expect(card).toBeVisible();
  await expect(card).toHaveAttribute("href", "/work/elevated-bpm");

  // Nothing on the faceplate moves, even mid-crescendo.
  await card.hover();
  const animated = await card.locator(".groovebox-tile__faceplate").evaluate((el) =>
    [el, ...el.querySelectorAll("*")]
      .filter((node) => getComputedStyle(node).animationName !== "none")
      .map((node) => node.className),
  );
  expect(animated).toEqual([]);

  // The frozen art: beat LEDs lit, playhead parked on step 4 (the accented C3).
  await expect(litGlow(page)).toHaveCSS("opacity", "1");
  await expect(playhead(page)).toHaveCSS("opacity", "1");
  const parked = await playhead(page).evaluate((el) => {
    const lane = el.parentElement!.querySelector(".groovebox-tile__lane-step:nth-child(4)")!;
    const head = el.getBoundingClientRect();
    const step = lane.getBoundingClientRect();
    return Math.abs(head.left + head.width / 2 - (step.left + step.width / 2));
  });
  expect(parked).toBeLessThanOrEqual(1);
});

test("ambient animation pauses off-screen and resumes on re-entry", async ({
  page,
}) => {
  await page.goto("/");

  const motion = page.locator(".tile-motion").first();
  const pointer = page.locator(".groovebox-tile__knob--cutoff .groovebox-tile__pointer");

  await motion.scrollIntoViewIfNeeded();
  await expect(motion).toHaveAttribute("data-in-view", "true");
  await expect(litGlow(page)).toHaveCSS("animation-play-state", "running");
  await expect(pointer).toHaveCSS("animation-play-state", "running");

  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await expect(motion).toHaveAttribute("data-in-view", "false");
  await expect(litGlow(page)).toHaveCSS("animation-play-state", "paused");
  await expect(pointer).toHaveCSS("animation-play-state", "paused");

  await motion.scrollIntoViewIfNeeded();
  await expect(motion).toHaveAttribute("data-in-view", "true");
  await expect(litGlow(page)).toHaveCSS("animation-play-state", "running");
});
