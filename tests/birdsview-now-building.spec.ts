import { expect, test } from "@playwright/test";
import { liveTransmission, updatedLabel } from "./support/transmission-editorial";

test("Now Building points to the birdsview case study in the same tab with the internal cue", async ({ page }) => {
  await page.goto("/");

  const ledger = page.getByRole("region", { name: "Current Transmission" });
  const { updatedOn, nowBuilding, nextExperiment, dispatch } = liveTransmission();

  await expect(ledger.getByRole("heading", { level: 3 })).toHaveText([
    nowBuilding.headline,
    dispatch.title,
    nextExperiment.headline,
  ]);
  const buildingArticle = ledger.getByRole("article", { name: nowBuilding.headline });
  const buildingLink = ledger.getByRole("link", { name: nowBuilding.headline, exact: true });
  await expect(buildingLink).toHaveAttribute("href", "/work/birdsview");
  await expect(buildingLink).not.toHaveAttribute("target");
  await expect(buildingLink).not.toHaveAttribute("rel");
  await expect(buildingLink).toHaveAccessibleDescription("Case study");

  await expect(buildingArticle.locator("p").last()).toHaveText("Case study →");
  await expect(ledger.getByText("Repository", { exact: false })).toHaveCount(0);

  await expect(ledger.getByText(updatedLabel(updatedOn))).toBeVisible();
  await expect(ledger.locator("header time")).toHaveAttribute("datetime", updatedOn);

  await expect(buildingArticle.locator("p").nth(1)).toHaveText(nowBuilding.supportingText);

  const experimentArticle = ledger.getByRole("article", { name: nextExperiment.headline });
  await expect(experimentArticle.locator("p").nth(1)).toHaveText(nextExperiment.supportingText);
  await expect(experimentArticle.locator("p").last()).toHaveText("IN CONCEPT");

  await expect(page.locator('a[href*="github.com/msmele345/birdsview"]')).toHaveCount(0);

  const originalDocument = await page.evaluateHandle(() => document);
  const pageCount = page.context().pages().length;
  await buildingLink.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/work\/birdsview$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Birdsview");
  expect(await page.evaluate((original) => original === document, originalDocument)).toBe(true);
  expect(page.context().pages()).toHaveLength(pageCount);
  await originalDocument.dispose();

  await expect(page.locator('a[href*="github.com/msmele345/birdsview"]')).toHaveCount(0);
});
