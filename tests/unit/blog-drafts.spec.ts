import { expect, test } from "@playwright/test";
import matter from "gray-matter";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { GET as getFeed } from "@/app/feed.xml/route";
import sitemap from "@/app/sitemap";
import { listPosts } from "@/lib/posts";

const ROOT = process.cwd();
const DRAFTS_DIR = join(ROOT, "docs", "blog-drafts");
const SOUND_CITY_IMAGES_DIR = join(DRAFTS_DIR, "images", "sound-city");

const EXPECTED_DRAFTS = [
  {
    slug: "sound-city-light-rig",
    title: "Lighting a room without losing the data",
  },
  {
    slug: "elevated-decks-mix-by-ear",
    title: "Teaching people to mix by ear",
  },
] as const;

const readDraft = (slug: string): string =>
  readFileSync(join(DRAFTS_DIR, `${slug}.mdx`), "utf8");

test("both drafts in docs/blog-drafts parse with the real frontmatter validator and carry no draft flag", () => {
  const drafts = listPosts(DRAFTS_DIR);

  expect(drafts.map((post) => post.slug).sort()).toEqual(
    EXPECTED_DRAFTS.map((draft) => draft.slug).sort(),
  );

  for (const expected of EXPECTED_DRAFTS) {
    const parsed = drafts.find((post) => post.slug === expected.slug);
    expect(parsed, `Missing parsed draft ${expected.slug}`).toBeDefined();
    expect(parsed?.title).toBe(expected.title);
    expect(parsed?.summary.trim().length).toBeGreaterThan(0);
    expect(parsed?.tags.length).toBeGreaterThan(0);
    expect(parsed?.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);

    const raw = readDraft(expected.slug);
    const { data } = matter(raw);
    expect("draft" in data).toBe(false);
    expect(raw).toMatch(/^date:\s*\d{4}-\d{2}-\d{2}\s*#.*placeholder/im);
  }
});

test("files in docs/blog-drafts are excluded from the post loader, RSS feed, and sitemap", async () => {
  const productionSlugs = listPosts().map((post) => post.slug);
  const feedXml = await getFeed().text();
  const sitemapUrls = sitemap().map((entry) => entry.url);

  for (const { slug, title } of EXPECTED_DRAFTS) {
    expect(productionSlugs).not.toContain(slug);
    expect(feedXml).not.toContain(slug);
    expect(feedXml).not.toContain(title);
    expect(sitemapUrls.some((url) => url.includes(slug))).toBe(false);
  }
});

test("both drafts record sources at the top, carry required assets, and avoid banned phrasing", () => {
  for (const { slug } of EXPECTED_DRAFTS) {
    const raw = readDraft(slug);
    expect(raw).toMatch(/^---[\s\S]*?---\r?\n\r?\n\{\/\*[\s\S]*?Sources:/);
    expect(raw).not.toMatch(/\blaunched\b/i);
  }

  const soundCityRaw = readDraft("sound-city-light-rig");
  const elevatedDecksRaw = readDraft("elevated-decks-mix-by-ear");

  // Sound City draft: 2–3 copied before/after PNGs referenced in the draft
  expect(existsSync(SOUND_CITY_IMAGES_DIR)).toBe(true);
  const copiedImages = readdirSync(SOUND_CITY_IMAGES_DIR).filter((name) =>
    /\.(png|jpg|jpeg|webp)$/i.test(name),
  );
  expect(copiedImages.length).toBeGreaterThanOrEqual(2);
  expect(copiedImages.length).toBeLessThanOrEqual(3);
  for (const image of copiedImages) {
    expect(soundCityRaw).toContain(image);
  }

  // Elevated Decks draft: groovebox link, three plates, and marked embed placeholder
  expect(elevatedDecksRaw).toContain(
    "/blog/shipping-a-groovebox-that-teaches-techno",
  );
  for (const plate of [
    "/projects/elevated-decks/booth.svg",
    "/projects/elevated-decks/lesson.svg",
    "/projects/elevated-decks/replay.svg",
  ]) {
    expect(elevatedDecksRaw).toContain(plate);
  }
  expect(elevatedDecksRaw).toContain(
    "{/* EMBED: drift demo — owner decides */}",
  );
});
