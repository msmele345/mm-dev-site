import { expect, test } from "@playwright/test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TileMeta from "@/components/tiles/TileMeta";
import { birdsview } from "@/content/projects/authored/birdsview";
import { elevatedDecks } from "@/content/projects/authored/elevated-decks";
import type { EnrichedProject } from "@/content/projects/enrichment";

const render = (project: EnrichedProject, index: number, classPrefix: string) =>
  renderToStaticMarkup(createElement(TileMeta, { project, index, classPrefix }));

test("private-source tiles with a demo render the curated ledger between pitch and case-study link", () => {
  const cases = [
    {
      project: { ...birdsview, stats: null },
      index: 2,
      classPrefix: "birdsview-tile",
      expectedChips: ["TypeScript", "React 19", "Vite"],
      omittedChip: "CesiumJS",
    },
    {
      project: { ...elevatedDecks, stats: null },
      index: 1,
      classPrefix: "elevated-decks-tile",
      expectedChips: ["Vite", "React", "TypeScript"],
      omittedChip: "Tone.js",
    },
  ] as const;

  for (const item of cases) {
    const html = render(item.project, item.index, item.classPrefix);

    const pitchAt = html.indexOf(`${item.classPrefix}__pitch`);
    const ledgerAt = html.indexOf("tile-ledger");
    const goAt = html.indexOf(`${item.classPrefix}__go`);

    expect(pitchAt, `${item.project.slug} pitch`).toBeGreaterThan(-1);
    expect(ledgerAt, `${item.project.slug} ledger`).toBeGreaterThan(pitchAt);
    expect(goAt, `${item.project.slug} go`).toBeGreaterThan(ledgerAt);

    expect(html).not.toContain("enrichment");

    const ledgerMatch = html.match(/<p class="tile-ledger">([\s\S]*?)<\/p>/);
    expect(ledgerMatch, `${item.project.slug} ledger markup`).not.toBeNull();
    const ledgerHtml = ledgerMatch![1];

    expect(ledgerHtml).not.toMatch(/<(?:a|button)\b/i);

    const figures = [...ledgerHtml.matchAll(/<span class="tile-ledger__figure">([^<]*)<\/span>/g)].map(
      (match) => match[1],
    );
    expect(figures).toEqual(["Private source", "Live demo"]);

    const chips = [...ledgerHtml.matchAll(/<span class="tile-ledger__chip">([^<]*)<\/span>/g)].map(
      (match) => match[1],
    );
    expect(chips).toEqual(item.expectedChips);
    expect(ledgerHtml).not.toContain(item.omittedChip);
  }
});

test("a private-source fixture with no demo shows Private source alone and its first three stack chips", () => {
  const html = render(
    {
      ...birdsview,
      slug: "private-fixture",
      title: "Private Fixture",
      links: {},
      stack: ["Rust", "WebAssembly", "Canvas", "Vite"],
      stats: null,
    },
    0,
    "fixture-tile",
  );

  expect(html).not.toContain("enrichment");
  const ledgerMatch = html.match(/<p class="tile-ledger">([\s\S]*?)<\/p>/);
  expect(ledgerMatch).not.toBeNull();
  const ledgerHtml = ledgerMatch![1];

  const figures = [...ledgerHtml.matchAll(/<span class="tile-ledger__figure">([^<]*)<\/span>/g)].map(
    (match) => match[1],
  );
  expect(figures).toEqual(["Private source"]);
  expect(ledgerHtml).not.toContain("Live demo");

  const chips = [...ledgerHtml.matchAll(/<span class="tile-ledger__chip">([^<]*)<\/span>/g)].map(
    (match) => match[1],
  );
  expect(chips).toEqual(["Rust", "WebAssembly", "Canvas"]);
  expect(ledgerHtml).not.toContain("Vite");
});

test("a public project with stats: null renders neither Enrichment nor a ledger line", () => {
  const html = render(
    {
      ...birdsview,
      slug: "public-no-stats",
      title: "Public No Stats",
      links: { repo: "https://github.com/msmele345/example" },
      stats: null,
    },
    0,
    "public-tile",
  );

  expect(html).not.toContain("enrichment");
  expect(html).not.toContain("tile-ledger");
  expect(html).not.toContain("Private source");
});

test("a public project with live stats renders Enrichment unchanged and no ledger line", () => {
  const html = render(
    {
      ...birdsview,
      slug: "public-with-stats",
      title: "Public With Stats",
      links: { repo: "https://github.com/msmele345/example" },
      stats: {
        commitCount: 42,
        lastPushedAt: "2026-08-22T02:00:00Z",
        languages: [{ name: "TypeScript", share: 1 }],
      },
    },
    0,
    "public-tile",
  );

  expect(html).toContain("enrichment--tile");
  expect(html).toContain("42 commits");
  expect(html).not.toContain("tile-ledger");
  expect(html).not.toContain("Private source");
});
