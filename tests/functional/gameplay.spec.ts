import { expect, test } from "@playwright/test";

import { GamePage } from "../pages/gamePage";
import { getRandomMoveSequence } from "../utils/gameUtils";

test.describe("Gameplay scenarios", async () => {
  test.beforeEach("Navigate to game", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("Given: I am navigated to page", async () => {
      await game.goto();
      await game.navigatedToUrl();
    });
  });

  test("Player X wins - horizontal", { tag: ["@sanity"] }, async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 3, 1, 4, 2]);
    });

    await test.step('Then: I expect the winner to be "Player X"', async () => {
      await game.expectedGameStatus("Winner: X");
    });
    await test.step("And: I expect the history buttons count to be 5", async () => {
      await game.historyButtonsCount(5);
    });
  });

  test("Player O wins - horizontal", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 3, 1, 4, 8, 5]);
    });

    await test.step('Then: I expect the winner to be "Player O"', async () => {
      await game.expectedGameStatus("Winner: O");
    });
    await test.step("And: I expect the history buttons count to be 6", async () => {
      await game.historyButtonsCount(6);
    });
  });

  test("Player X wins - vertical", { tag: ["@sanity"] }, async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 3, 5, 6]);
    });

    await test.step('Then: I expect the winner to be "Player X", and the history buttons count to be 5', async () => {
      await game.expectedGameStatus("Winner: X");
    });
    await test.step("And: I expect the history buttons count to be 5", async () => {
      await game.historyButtonsCount(5);
    });
  });

  test("Player O wins - vertical", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 2, 4, 8, 7]);
    });

    await test.step('Then: I expect the winner to be "Player O"', async () => {
      await game.expectedGameStatus("Winner: O");
    });
    await test.step("And: I expect the history buttons count to be 6", async () => {
      await game.historyButtonsCount(6);
    });
  });

  test("Player X wins - diagonal", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 4, 5, 8]);
    });

    await test.step('Then: I expect the winner to be "Player X"', async () => {
      await game.expectedGameStatus("Winner: X");
    });
    await test.step("And: I expect the history buttons count to be 5", async () => {
      await game.historyButtonsCount(5);
    });
  });

  test("Player O wins - diagonal", { tag: ["@sanity"] }, async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 2, 1, 4, 8, 6]);
    });

    await test.step('Then: I expect the winner to be "Player O", and the history buttons count to be 6', async () => {
      await game.expectedGameStatus("Winner: O");
    });
    await test.step("And: I expect the history buttons count to be 6", async () => {
      await game.historyButtonsCount(6);
    });
  });

  // Improvement here is to have status 'Draw'
  test("Game ends in draw", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 2, 4, 3, 5, 7, 6, 8]);
    });

    await test.step("Then: I expect the game to be a draw", async () => {
      await game.expectedGameStatus("Draw");
    });
    await test.step("And: I expect the history buttons count to be 9", async () => {
      await game.historyButtonsCount(9);
    });
  });

  test(
    "Random move simulation with winner or draw",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I play random moves", async () => {
        const moves = getRandomMoveSequence();
        await game.playMoves(moves);
      });

      await test.step('Then: I expect the game to have winner "X" or "O" or be a "Draw"', async () => {
        await game.statusFromRandomSequence();
      });
    }
  );

  // Improvement scenario - disabled squares after a move
  test.skip("Played squares are disabled after move", async ({ page }) => {
    const game = new GamePage(page);
    await game.goto();

    await game.clickSquare(0);
    const square = page.locator(".square").nth(0);
    await expect(square).toBeDisabled();
  });

  // Improvement scenario - selected move / square is highlighted in history
  test.skip("Selected move is highlighted in history", async ({ page }) => {
    const game = new GamePage(page);
    await game.goto();

    await game.clickSquare(0);
    await game.clickSquare(1);
    const historyButtons = await page.$$(".game-info ol li button");
    await historyButtons[1].click();

    const selectedIndex = await game.getSelectedHistoryButtonIndex();
    expect(selectedIndex).toBe(1);
  });
});
