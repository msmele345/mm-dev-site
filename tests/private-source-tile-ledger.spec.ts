import { expect, test } from "@playwright/test";
import { birdsview } from "@/content/projects/authored/birdsview";
import { elevatedDecks } from "@/content/projects/authored/elevated-decks";
import { cssColor } from "./support/color";

const PRIVATE_TILES = [
  {
    project: birdsview,
    classPrefix: "birdsview-tile",
    expectedChips: ["TypeScript", "React 19", "Vite"],
  },
  {
    project: elevatedDecks,
    classPrefix: "elevated-decks-tile",
    expectedChips: ["Vite", "React", "TypeScript"],
  },
] as const;

test("private-source tiles show a chrome-lime curated ledger between pitch and Open case study", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);

  const wall = page.getByRole("region", { name: "Project wall" });
  const enrichmentStyle = await wall
    .locator('[data-tile-slug="elevated-bpm"] .enrichment--tile')
    .evaluate((el) => {
      const strip = getComputedStyle(el);
      const figure = getComputedStyle(el.querySelector(".enrichment__figure")!);
      const secondFigureBefore = getComputedStyle(
        el.querySelectorAll(".enrichment__figure")[1]!,
        "::before",
      );
      const chip = getComputedStyle(el.querySelector(".enrichment__chip")!);
      return {
        fontFamily: strip.fontFamily,
        textTransform: strip.textTransform,
        figureColor: figure.color,
        separatorContent: secondFigureBefore.content,
        separatorColor: secondFigureBefore.color,
        chipColor: chip.color,
        chipBorderColor: chip.borderTopColor,
      };
    });

  expect(enrichmentStyle.figureColor).toBe("rgb(198, 255, 0)");
  expect(enrichmentStyle.chipColor).toBe("rgb(198, 255, 0)");
  expect(enrichmentStyle.separatorContent).toBe('"·"');

  for (const { project, classPrefix, expectedChips } of PRIVATE_TILES) {
    const motion = wall.locator(`[data-tile-slug="${project.slug}"]`);
    const tile = motion.getByRole("link");
    const ledger = tile.locator(".tile-ledger");

    await expect(ledger).toBeVisible();
    await expect(tile.locator(".enrichment")).toHaveCount(0);

    // Figures & chips
    await expect(ledger.locator(".tile-ledger__figure")).toHaveText([
      "Private source",
      "Live demo",
    ]);
    await expect(ledger.locator(".tile-ledger__chip")).toHaveText([...expectedChips]);

    // DOM order and vertical geometry inside meta
    const order = await tile.locator(`.${classPrefix}__meta`).evaluate((meta, prefix) => {
      const pitch = meta.querySelector(`.${prefix}__pitch`)!;
      const ledgerEl = meta.querySelector(".tile-ledger")!;
      const go = meta.querySelector(`.${prefix}__go`)!;
      const children = [...meta.children];
      return {
        pitchIndex: children.indexOf(pitch),
        ledgerIndex: children.indexOf(ledgerEl),
        goIndex: children.indexOf(go),
        pitchBottom: pitch.getBoundingClientRect().bottom,
        ledgerTop: ledgerEl.getBoundingClientRect().top,
        ledgerBottom: ledgerEl.getBoundingClientRect().bottom,
        goTop: go.getBoundingClientRect().top,
      };
    }, classPrefix);

    expect(order.ledgerIndex).toBeGreaterThan(order.pitchIndex);
    expect(order.goIndex).toBeGreaterThan(order.ledgerIndex);
    expect(order.pitchBottom).toBeLessThanOrEqual(order.ledgerTop + 1);
    expect(order.ledgerBottom).toBeLessThanOrEqual(order.goTop + 1);

    // Chrome lime styles match Enrichment, not the project's palette accent
    const ledgerStyle = await ledger.evaluate((el) => {
      const strip = getComputedStyle(el);
      const figures = el.querySelectorAll(".tile-ledger__figure");
      const firstBefore = getComputedStyle(figures[0]!, "::before");
      const secondBefore = getComputedStyle(figures[1]!, "::before");
      const figure = getComputedStyle(figures[0]!);
      const chip = getComputedStyle(el.querySelector(".tile-ledger__chip")!);
      return {
        fontFamily: strip.fontFamily,
        textTransform: strip.textTransform,
        figureColor: figure.color,
        firstBeforeContent: firstBefore.content,
        separatorContent: secondBefore.content,
        separatorColor: secondBefore.color,
        chipColor: chip.color,
        chipBorderColor: chip.borderTopColor,
      };
    });

    expect(ledgerStyle.fontFamily).toBe(enrichmentStyle.fontFamily);
    expect(ledgerStyle.textTransform).toBe("uppercase");
    expect(ledgerStyle.figureColor).toBe(enrichmentStyle.figureColor);
    expect(ledgerStyle.firstBeforeContent).toBe("none");
    expect(ledgerStyle.separatorContent).toBe(enrichmentStyle.separatorContent);
    expect(ledgerStyle.separatorColor).toBe(enrichmentStyle.separatorColor);
    expect(ledgerStyle.chipColor).toBe(enrichmentStyle.chipColor);
    expect(ledgerStyle.chipBorderColor).toBe(enrichmentStyle.chipBorderColor);
    expect(ledgerStyle.figureColor).not.toBe(cssColor(project.tile.palette.accent));
    expect(ledgerStyle.chipColor).not.toBe(cssColor(project.tile.palette.accent));

    // Plain text only — zero nested interactive elements
    await expect(
      ledger.locator("a, button, input, select, textarea, [tabindex]"),
    ).toHaveCount(0);

    // Accessible name (first line of ariaSnapshot) includes each ledger phrase and chip once, in order between pitch and Open case study
    const snapshot = await tile.ariaSnapshot();
    const accessibleName = snapshot.split("\n", 1)[0] ?? "";
    const expectedParts = [
      project.pitch,
      "Private source",
      "Live demo",
      ...expectedChips,
      "Open case study",
    ];
    let lastPos = -1;
    for (const part of expectedParts) {
      const escaped = part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const matches = accessibleName.match(new RegExp(escaped, "g")) ?? [];
      if (part !== project.pitch && !project.pitch.includes(part)) {
        expect(matches, `${project.slug} accessible name occurrences of "${part}"`).toHaveLength(1);
      }
      const pos = accessibleName.indexOf(part, lastPos + 1);
      expect(pos, `${project.slug} accessible name order for "${part}"`).toBeGreaterThan(lastPos);
      lastPos = pos;
    }

    // Keyboard focus, exclusive crescendo, and Enter activation remain intact
    await page.mouse.move(0, 0);
    await tile.focus();
    await expect(tile).toHaveCSS("outline-style", "solid");
    await expect(tile).toHaveCSS("outline-color", "rgb(198, 255, 0)");
    await expect(motion).toHaveAttribute("data-crescendo", "true");
    await expect(wall.locator('[data-crescendo="true"]')).toHaveCount(1);
  }

  // Enter activates the focused tile (elevated-decks was focused last)
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/elevated-decks$/);
});

test("public tiles keep their GitHub Enrichment line and render no ledger line", async ({
  page,
}) => {
  await page.goto("/");
  const wall = page.getByRole("region", { name: "Project wall" });
  const publicTiles = [
    { slug: "elevated-bpm", commits: "1,234 commits" },
    { slug: "terminal-one", commits: "321 commits" },
    { slug: "telescope", commits: "222 commits" },
    { slug: "sound-city", commits: "444 commits" },
  ] as const;

  for (const { slug, commits } of publicTiles) {
    const tile = wall.locator(`[data-tile-slug="${slug}"]`).getByRole("link");
    await expect(tile.locator(".enrichment--tile")).toContainText(commits);
    await expect(tile.locator(".tile-ledger")).toHaveCount(0);
  }
});
