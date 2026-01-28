import { expect, test } from "@playwright/test";

import { fileURLToPath } from "url";
import fs from "fs/promises";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test.describe("Visual verifications", async () => {
  test("Initial state", { tag: ["@visual"] }, async ({ page }) => {
    const filePath = path.join(
      __dirname,
      "visual-scenarios",
      "initial-state.html"
    );
    const html = await fs.readFile(filePath, "utf8");

    await page.goto("/");
    await page.setContent(html);

    await expect(page).toHaveScreenshot("initial-state.png");
  });

  test("Player X wins", { tag: ["@visual"] }, async ({ page }) => {
    const filePath = path.join(__dirname, "visual-scenarios", "winner-x.html");
    const html = await fs.readFile(filePath, "utf8");

    await page.goto("/");
    await page.setContent(html);

    await expect(page).toHaveScreenshot("winner-x.png");
  });

  test("Player O wins", { tag: ["@visual"] }, async ({ page }) => {
    const filePath = path.join(__dirname, "visual-scenarios", "winner-o.html");
    const html = await fs.readFile(filePath, "utf8");

    await page.goto("/");
    await page.setContent(html);

    await expect(page).toHaveScreenshot("winner-o.png");
  });

  test("Draw", { tag: ["@visual"] }, async ({ page }) => {
    const filePath = path.join(__dirname, "visual-scenarios", "draw.html");
    const html = await fs.readFile(filePath, "utf8");

    await page.goto("/");
    await page.setContent(html);

    await expect(page).toHaveScreenshot("draw.png");
  });
});
