import { GamePage } from "../pages/gamePage";
import { test } from "@playwright/test";

test.describe("Initial state", async () => {
  test(
    "Initial game board structure and setting",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I navigate to page", async () => {
        await game.goto();
        await game.navigatedToUrl();
      });

      await test.step("Then: I expect for the game to have the correct initial state", async () => {
        await game.squaresCount();
        await game.initialSquaresContent();
        await game.initialGameStatus();
        await game.initialHistoryButtons();
        await game.resetButtonVisible();
      });
    }
  );
});
