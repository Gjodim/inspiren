import { expect, test } from "@playwright/test";
import {
  generateExpectedHistory,
  getRandomMoveSequence,
} from "../utils/gameUtils";

import { GamePage } from "../pages/gamePage";

test.describe("Revert and Reset", async () => {
  test.beforeEach("Navigate to game", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("Given: I am navigated to page", async () => {
      await game.goto();
      await game.navigatedToUrl();
    });
  });

  test(
    "Step history buttons are created",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I play moves", async () => {
        await game.playMoves([0, 2, 1, 3, 5, 4, 6, 8, 7]);
      });

      await test.step("Then: I expect the history buttons to have a correct count of 9", async () => {
        await game.historyButtonsCount(9);
      });
    }
  );

  test(
    "Step history buttons can revert game state",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I play moves", async () => {
        await game.playMoves([0, 1, 2]);
      });
      await test.step("And: I use history buttons to move backward", async () => {
        await game.historyButtonsCount(3);
        await game.clickHistory(2);
      });

      await test.step("Then: I expect the game squares to have the correct historical state of play", async () => {
        await game.verifySquareContent(2, "");
        await game.verifySquareContent(1, "O");
        await game.verifySquareContent(0, "X");
      });
    }
  );

  test("Step history buttons can move game forward", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 2]);
      await game.historyButtonsCount(3);
      await game.clickGoToGameStart();
      await game.initialSquaresContent();
    });
    await test.step("And: I use history buttons to move backward", async () => {
      await game.clickHistory(3);
    });

    await test.step("Then: I expect the game squares to have the correct future state of play", async () => {
      await game.verifySquareContent(2, "X");
      await game.verifySquareContent(1, "O");
      await game.verifySquareContent(0, "X");
    });
  });

  test("Go to game start takes game to initial state while ongoing game", async ({
    page,
  }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 1, 2]);
      await game.historyButtonsCount(3);
    });
    await test.step("And: I use history buttons to move backward", async () => {
      await game.clickGoToGameStart();
    });

    await test.step("Then: I expect the game to be reset to the initial state during an ongoing game", async () => {
      await game.initialSquaresContent();
      await game.historyButtonsCount(3);
    });
  });

  test("Go to game start takes game to initial state when game is over", async ({
    page,
  }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 2, 1, 3, 5, 4, 6, 8, 7]);
      await game.historyButtonsCount(9);
      await game.expectedGameStatus("Draw");
    });
    await test.step("And: I use history buttons to move backward", async () => {
      await game.clickGoToGameStart();
    });

    await test.step("Then: I expect the game to be reset to the initial state when game is over", async () => {
      await game.initialSquaresContent();
      await game.expectedGameStatus("Next player: X");
      await game.historyButtonsCount(9);
    });
  });

  test(
    "Reset button resets board and history at the end of a game",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I play random moves", async () => {
        const moves = getRandomMoveSequence();
        await game.playMoves(moves);
      });
      await test.step("And: I use 'Reset game' button", async () => {
        await game.resetGame();
      });

      await test.step("Then: I expect the game to be reset to the initial state", async () => {
        await game.initialSquaresContent();
        await game.initialGameStatus();
        await game.initialHistoryButtons();
      });
    }
  );

  test("Reset button resets board and history in the middle of a game", async ({
    page,
  }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 2, 1]);
    });
    await test.step("And: I use 'Reset game' button", async () => {
      await game.resetGame();
    });

    await test.step("Then: I expect the game to be reset to the initial state", async () => {
      await game.initialSquaresContent();
      await game.initialGameStatus();
      await game.initialHistoryButtons();
    });
  });

  test("Reload page resets the game", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves", async () => {
      await game.playMoves([0, 2, 1]);
    });
    await test.step("And: I use Reload on page", async () => {
      await game.reloadPage();
      await game.navigatedToUrl();
    });

    await test.step("Then: I expect the game to be reset to the initial state", async () => {
      await game.initialSquaresContent();
      await game.initialGameStatus();
      await game.initialHistoryButtons();
    });
  });

  // Improvent scenario - show history number for moves
  test("Game history shows correct move numbers", async ({ page }) => {
    const game = new GamePage(page);
    let moves;

    await test.step("When: I play moves", async () => {
      moves = [0, 1, 2, 4, 3];
      await game.playMoves(moves);
    });

    await test.step("Then: I expect game history texts to be according to the number of moves played", async () => {
      const historyTexts = await game.getHistoryTexts();
      const expected = generateExpectedHistory(moves.length);
      expect(historyTexts).toEqual(expected);
    });
  });
});
