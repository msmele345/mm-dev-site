import { expect, test } from "@playwright/test";
import { rmSync } from "node:fs";
import type { ChildProcess } from "node:child_process";
import { addPreparedFixtureProject, writeFeaturedSelection, writePublishedSelection, createShowcaseApp } from "./support/showcase-app";
import { buildTransmissionApp, serveTransmissionApp, runTransmissionBuild } from "./support/transmission-app";
import selection from "@/content/projects/selection.json";

test("build rejects a featured project without a published case study", async () => {
  test.setTimeout(180_000);
  const dir = createShowcaseApp();
  try {
    writePublishedSelection(dir, selection.published.filter((slug) => slug !== "elevated-bpm"));
    const result = await runTransmissionBuild(dir);
    expect(result.exitCode, result.output).not.toBe(0);
    expect(result.output).toContain('Featured selection "elevated-bpm": no published case-study destination');
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("unfeaturing and rebuilding retains published identity, metadata, images and sitemap", async ({ page, request }) => {
  test.setTimeout(600_000);
  const dir = createShowcaseApp();
  let server: ChildProcess | undefined;
  const origin = "http://127.0.0.1:3035";
  const published = selection.published;
  // `next start` drains open connections on SIGTERM; force it down rather
  // than let a lingering browser connection hold the test until it times out.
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
  async function retainedPage() {
    expect((await page.goto(`${origin}/work/elevated-bpm`, { timeout: 60_000 }))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Elevated BPM");
    await expect(page.getByText("Draft copy — pending review")).toHaveCount(0);
    await expect(page.getByRole("heading", { name: "Learning techno starts in the wrong place" })).toBeVisible();
    const identity = await page.locator("article.case").evaluate((element) => ({
      className: element.className,
      style: element.getAttribute("style"),
      story: element.querySelector(".case__story")?.textContent,
      artwork: element.querySelector(".case__hero .faceplate")?.outerHTML,
    }));
    expect(identity.artwork).toBeTruthy();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.mitchmele.dev/work/elevated-bpm");
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Elevated BPM/);
    const imageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
    expect(imageUrl).toBeTruthy();
    const image = await request.get(`${origin}${new URL(imageUrl!).pathname}`);
    expect(image.status()).toBe(200);
    expect(image.headers()["content-type"]).toContain("image/png");
    expect((await image.body()).length).toBeGreaterThan(1000);
    const sitemap = await request.get(`${origin}/sitemap.xml`);
    expect(sitemap.status()).toBe(200);
    expect(await sitemap.text()).toContain("https://www.mitchmele.dev/work/elevated-bpm</loc>");
    return identity;
  }
  try {
    // A fully authored, reviewed record is still unavailable unless explicitly published.
    const before = await test.step("build and serve with elevated-bpm featured", async () => {
      addPreparedFixtureProject(dir, { draft: false });
      writePublishedSelection(dir, published);
      await buildTransmissionApp(dir);
      server = await serveTransmissionApp(dir, 3035);
      await page.goto(origin, { timeout: 60_000 });
      await expect(page.getByRole("region", { name: "Project wall" }).locator('a[href="/work/elevated-bpm"]')).toHaveCount(1);
      return retainedPage();
    });
    await test.step("stop the first server", stopServer);

    const remaining = selection.featured.filter((slug) => slug !== "elevated-bpm");
    await test.step("rebuild and serve with elevated-bpm unfeatured", async () => {
      writeFeaturedSelection(dir, remaining);
      await buildTransmissionApp(dir);
      server = await serveTransmissionApp(dir, 3035);
    });
    await test.step("unfeatured wall keeps the published case study", async () => {
      await page.goto(origin, { timeout: 60_000 });
      const wall = page.getByRole("region", { name: "Project wall" });
      await expect(wall.getByRole("link")).toHaveCount(remaining.length);
      await expect(wall.locator('a[href="/work/elevated-bpm"]')).toHaveCount(0);
      expect(await retainedPage()).toEqual(before);
    });
    await test.step("published and unpublished routes", async () => {
      for (const slug of published) {
        expect((await request.get(`${origin}/work/${slug}`)).status()).toBe(200);
      }
      for (const slug of ["orbit-lab", "unknown-project"]) {
        expect((await request.get(`${origin}/work/${slug}`)).status()).toBe(404);
        expect((await request.get(`${origin}/work/${slug}/opengraph-image`)).status()).toBe(404);
        expect(await (await request.get(`${origin}/sitemap.xml`)).text()).not.toContain(`/work/${slug}`);
      }
    });
  } finally {
    await stopServer();
    rmSync(dir, { recursive: true, force: true });
  }
});
