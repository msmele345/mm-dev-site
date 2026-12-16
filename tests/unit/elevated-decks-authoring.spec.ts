import { expect, test } from "@playwright/test";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { getProject, listAuthoredFileRecords, listCaseStudySlugs, listProjects } from "@/content/projects/catalog";
import { collectShowcaseFilesystemFacts } from "@/content/projects/filesystem-facts";
import { collectShowcaseFindings } from "@/content/projects/readiness";
import selection from "@/content/projects/selection.json";

const ROOT = process.cwd();
const HARDWARE_BRAND_PATTERN = /\b(CDJ|Pioneer|Technics|Traktor|Serato|Rekordbox|Xone|Allen\s*&\s*Heath)\b/i;
const FORBIDDEN_PLATE_TEXT_PATTERN = /draft plate|replace with a live capture|crispymix/i;
const SHARED_STACK = ["Vite", "React", "TypeScript", "Tone.js", "IndexedDB"] as const;

test("elevated-decks passes project check with content ready and presentation registered", () => {
  const result = spawnSync("npm", ["run", "project", "--", "check", "elevated-decks"], {
    cwd: ROOT,
    encoding: "utf8",
  });

  expect(result.status, result.stderr || result.stdout).toBe(0);
  expect(result.stdout).toContain("Project: elevated-decks");
  expect(result.stdout).toContain("Content ready: yes");
  expect(result.stdout).toContain("Presentation registered: yes");

  const findings = collectShowcaseFindings({
    projects: listProjects(),
    publishedSlugs: listCaseStudySlugs(),
    featuredSlugs: selection.featured,
    ...collectShowcaseFilesystemFacts(ROOT, listAuthoredFileRecords()),
  }).filter((finding) => finding.slug === "elevated-decks");

  expect(findings.filter((finding) => finding.gate === "content")).toEqual([]);
  expect(findings.filter((finding) => finding.gate === "presentation-registered")).toEqual([]);
});

test("elevated-decks authored record carries source-grounded metadata, story, and links", () => {
  const project = getProject("elevated-decks");
  expect(project).toBeDefined();
  if (!project) return;

  expect(project.title).toBe("Elevated Decks");
  expect(project.slug).toBe("elevated-decks");
  expect(project.draft).toBe(false);
  expect(project.invitation.trim().length).toBeGreaterThan(0);
  expect(project.pitch.trim().length).toBeGreaterThan(0);

  expect(project.links.demo).toBe("https://elevated-decks-silk.vercel.app");
  expect(project.links.repo).toBeUndefined();

  expect(project.tile?.motif).toBe("two-deck DJ booth");
  expect(project.tile?.displayFace).toBe("Chakra Petch");
  expect(project.tile?.palette).toEqual({
    ground: "#0c0d0f",
    panel: "#1a1c1f",
    ink: "#e8e4da",
    mute: "#8b8578",
    accent: "#2ee6ff",
  });

  const elevatedBpm = getProject("elevated-bpm");
  expect(elevatedBpm).toBeDefined();
  expect(project.stack).toEqual([...SHARED_STACK]);
  for (const sharedTech of SHARED_STACK) {
    expect(elevatedBpm?.stack).toContain(sharedTech);
  }

  expect(project.story.map((section) => section.kind)).toEqual(["problem", "build", "result"]);
  const combinedCopy = [
    project.title,
    project.pitch,
    project.invitation,
    ...project.story.flatMap((section) => [section.heading, section.body]),
  ].join("\n");

  expect(combinedCopy).not.toMatch(/crispymix/i);
  expect(combinedCopy).not.toMatch(/\blaunched\b/i);
  expect(combinedCopy).not.toMatch(/\bbeatmatch(?:ing)?\b/i);
  expect(combinedCopy).not.toMatch(/Set Log analysis/i);
  expect(combinedCopy).not.toMatch(HARDWARE_BRAND_PATTERN);

  const resultSection = project.story.find((section) => section.kind === "result");
  expect(resultSection?.body).toMatch(/^Seventeen lessons across three Arcs/i);
  expect(resultSection?.body).toMatch(/Practice Gym/);
  expect(resultSection?.body).toMatch(/Coach Replay/);
  expect(resultSection?.body).toMatch(/record a mix/i);
  expect(resultSection?.body).toMatch(/Elevated BPM/);
});

test("elevated-decks has three visitor-facing SVG plates under public/projects/elevated-decks", () => {
  const project = getProject("elevated-decks");
  expect(project).toBeDefined();
  if (!project) return;

  expect(project.screenshots.map((shot) => shot.src)).toEqual([
    "/projects/elevated-decks/booth.svg",
    "/projects/elevated-decks/lesson.svg",
    "/projects/elevated-decks/replay.svg",
  ]);

  for (const shot of project.screenshots) {
    expect(shot.alt.trim().length).toBeGreaterThan(0);
    expect(shot.caption.trim().length).toBeGreaterThan(0);
    expect(shot.alt).not.toMatch(FORBIDDEN_PLATE_TEXT_PATTERN);
    expect(shot.caption).not.toMatch(FORBIDDEN_PLATE_TEXT_PATTERN);
    expect(shot.alt).not.toMatch(HARDWARE_BRAND_PATTERN);
    expect(shot.caption).not.toMatch(HARDWARE_BRAND_PATTERN);

    const filePath = join(ROOT, "public", shot.src);
    expect(existsSync(filePath), `Expected SVG plate at ${filePath}`).toBe(true);
    const svg = readFileSync(filePath, "utf8");
    expect(svg.trimStart().startsWith("<svg")).toBe(true);
    expect(svg).toContain("</svg>");
    expect(svg).not.toMatch(FORBIDDEN_PLATE_TEXT_PATTERN);
    expect(svg).not.toMatch(HARDWARE_BRAND_PATTERN);
  }
});

test("docs/project-review/elevated-decks.md records the deployed commit and production URL", () => {
  const reviewPath = join(ROOT, "docs/project-review/elevated-decks.md");
  expect(existsSync(reviewPath)).toBe(true);
  const notes = readFileSync(reviewPath, "utf8");
  expect(notes).toContain("595899d827bb55545367394fc8e66088078373f4");
  expect(notes).toContain("https://elevated-decks-silk.vercel.app");
});
