import { expect, test } from "@playwright/test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * `next/font/google` fetches from Google on every uncached build, and throws
 * ("Cannot read properties of null") when Google answers with a font URL that
 * has no file extension. Vendored faces keep builds independent of the network.
 */
test("no source file loads fonts from Google at build time", () => {
  const root = join(process.cwd(), "src");
  const offenders = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx?|mdx|css)$/.test(file))
    .filter((file) => /next\/font\/google|fonts\.(googleapis|gstatic)\.com/.test(readFileSync(join(root, file), "utf8")));

  expect(offenders).toEqual([]);
});
