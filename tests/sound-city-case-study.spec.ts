import { expect, test } from "@playwright/test";

test("sound-city case study renders the rig plate, keeps queue.svg, and rewrites only the result story", async ({
  page,
  request,
}) => {
  const response = await page.goto("/work/sound-city");
  expect(response?.status()).toBe(200);

  const main = page.getByRole("main");
  const article = main.getByRole("article");

  // Unchanged identity, pitch, palette accent, and published state
  await expect(main.getByRole("heading", { name: "Sound City", level: 1 })).toBeVisible();
  await expect(
    main.getByText(
      "A Chicago house and techno guide that helps you find smaller, underground shows. Every listing links to its source, and a person checks each change before it goes live.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(main.getByText(/draft copy/i)).toHaveCount(0);
  await expect(article).toHaveCSS("--case-accent", "#ffb000");

  // Unchanged problem and build stories
  const storyRegion = main.getByRole("region", { name: "The story" });
  await expect(storyRegion.getByRole("heading", { name: "A scene scattered across sources", level: 3 })).toBeVisible();
  await expect(
    storyRegion.getByText(
      "Chicago’s house and techno nights are spread across venue calendars, Resident Advisor, ticket pages, promoters, and social posts. Finding the smaller and underground ones often means already knowing which venues, promoters, or artists to follow.",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(storyRegion.getByRole("heading", { name: "Find events widely, publish carefully", level: 3 })).toBeVisible();
  await expect(
    storyRegion.getByText(
      "Sound City checks a set of trusted sources, such as Resident Advisor and official venue calendars, for upcoming events. It doesn’t publish what it finds. Each find becomes a suggestion in a review queue, where a maintainer sees exactly what changed and accepts or rejects it. It reads only the sources it’s given rather than crawling the web, and nothing reaches the public listings without review.",
      { exact: true },
    ),
  ).toBeVisible();

  // Rewritten result story keeps existing points and adds plain-English light-show copy
  const resultItem = storyRegion
    .getByRole("listitem")
    .filter({ has: page.getByRole("heading", { name: "Discovery with receipts", level: 3 }) });
  await expect(resultItem).toContainText(
    "Visitors get a dense feed of upcoming events, with recommendations tuned to the taste they set in their browser, no account needed.",
  );
  await expect(resultItem).toContainText(
    "Each event shows its source link and when it was last verified, and venues come with notes on sound, crowd, and room size.",
  );
  await expect(resultItem).toContainText(/For You/i);
  await expect(resultItem).toContainText(/warehouse room/i);
  await expect(resultItem).toContainText(/six color looks/i);
  await expect(resultItem).toContainText(/Lights button/i);
  await expect(resultItem).toContainText(/readable/i);
  await expect(resultItem).not.toContainText(/borrows from Chicago warehouse clubs/i);
  await expect(resultItem).not.toContainText(/webgl|shader|gpu|fps|frame rate|admin/i);

  // Plates: queue.svg retained, rig.svg replaces events.svg
  const platesRegion = main.getByRole("region", { name: "Plates" });
  const figures = platesRegion.locator("figure");
  const expectedPlates = [
    {
      src: "/projects/sound-city/queue.svg",
      altPattern:
        /^Chicago review queue with Smartbar, Podlasie, and Spybar rows, source evidence, and accept or reject controls\.$/,
      caption: "The review queue and its source trail.",
    },
    {
      src: "/projects/sound-city/rig.svg",
      altPattern: /for you.*violet haze.*sound city.*smartbar.*podlasie club/i,
      caption: "For You under the rig.",
    },
  ] as const;

  await expect(figures).toHaveCount(expectedPlates.length);
  for (const [index, plate] of expectedPlates.entries()) {
    const figure = figures.nth(index);
    const img = figure.getByRole("img", { name: plate.altPattern });
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveAttribute("src", plate.src);
    await expect(figure.locator("figcaption")).toHaveText(plate.caption);
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0))
      .toBe(true);
  }

  // Old events.svg is removed
  const removedEventsPlate = await request.get("/projects/sound-city/events.svg");
  expect(removedEventsPlate.status()).toBe(404);

  // Unchanged stack and links
  const stackRegion = main.getByRole("region", { name: "Stack" });
  await expect(stackRegion.getByRole("list").first().getByRole("listitem")).toHaveText([
    "Next.js",
    "React",
    "TypeScript",
    "Neon Postgres",
    "Drizzle ORM",
    "Vercel",
  ]);
  await expect(stackRegion.getByRole("link", { name: /repository/i })).toHaveAttribute(
    "href",
    "https://github.com/msmele345/sound-city",
  );
  await expect(stackRegion.getByRole("link", { name: /live demo/i })).toHaveAttribute(
    "href",
    "https://sound-city-ten.vercel.app",
  );

  // Unchanged URL metadata, social image, and sitemap entry
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://www.mitchmele.dev/work/sound-city",
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /Sound City/);
  const social = await request.get("/work/sound-city/opengraph-image");
  expect(social.status()).toBe(200);
  expect(social.headers()["content-type"]).toContain("image/png");
  expect((await social.body()).byteLength).toBeGreaterThan(1000);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("https://www.mitchmele.dev/work/sound-city</loc>");

  // Responsive check at 390, 768, and 1440px
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(resolve)));
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
});
