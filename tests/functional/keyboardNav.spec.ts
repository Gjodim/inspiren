import { expect, test } from "@playwright/test";
import { playGameWithKeyboard, tabAndEnter } from "../utils/keyboardUtils";

import { AxeBuilder } from "@axe-core/playwright";
import { GamePage } from "../pages/gamePage";

test.describe("Keyboard Navigation", () => {
  test.beforeEach(async ({ page }) => {
    const game = new GamePage(page);

    await test.step("Given: I am navigated to page", async () => {
      await game.goto();
      await game.navigatedToUrl();
    });
  });

  test(
    "Play a game using Tab + Enter (5 moves - X wins)",
    { tag: ["@accessibility"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: Using keyboard, I play moves and game is over", async () => {
        await playGameWithKeyboard(page, [1, 5, 4, 3, 7]);
      });

      await test.step('Then: I expect the winner to be "Player X"', async () => {
        await game.expectedGameStatus("Winner: X");
      });
    }
  );

  test(
    "Reset a game using Tab + Enter",
    { tag: ["@accessibility"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: Using keyboard, I play moves", async () => {
        await playGameWithKeyboard(page, [0, 1, 2]);
      });

      await test.step("And: Using keyboard, I click Reset button", async () => {
        await tabAndEnter(page, 10);
      });

      await test.step("Then: I expect the game to be reset to the initial state", async () => {
        await game.expectedGameStatus("Next player: X");
        await game.initialSquaresContent();
        await game.initialHistoryButtons();
      });
    }
  );

  test(
    "Go to game start using Tab + Enter",
    { tag: ["@accessibility"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: Using keyboard, I play moves", async () => {
        await playGameWithKeyboard(page, [0, 1, 2]);
      });

      await test.step("And: Using keyboard, I click Go to game start button", async () => {
        await tabAndEnter(page, 11);
      });

      await test.step("Then: I expect the game to be reset to the initial state", async () => {
        await game.expectedGameStatus("Next player: X");
        await game.initialSquaresContent();
        await game.historyButtonsCount(2);
      });
    }
  );

  test(
    "Go to history move #3 using Tab + Enter",
    { tag: ["@accessibility"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: Using keyboard, I play moves", async () => {
        await playGameWithKeyboard(page, [0, 1, 2, 3, 4]);
      });

      await test.step("And: Using keyboard, I click on the third History button", async () => {
        await tabAndEnter(page, 14);
      });

      await test.step("Then: I expect the game and squares to have the correct historical state of play", async () => {
        await game.verifySquareContent(0, "X");
        await game.verifySquareContent(1, "O");
        await game.verifySquareContent(2, "X");
      });

      await test.step("And: I expect the game to have the correct status", async () => {
        await game.expectedGameStatus("Next player: O");
        await game.historyButtonsCount(4);
      });
    }
  );

  // Check if upto accessibility standards
  test.skip("Accessibility check", { tag: ["@accessibility"] }, async ({ page }) => {
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
});
