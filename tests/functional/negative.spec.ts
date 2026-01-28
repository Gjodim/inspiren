import { GamePage } from "../pages/gamePage";
import { test } from "@playwright/test";

test.describe("Negative scenarios", async () => {
  test.beforeEach("Navigate to game", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("Given: I am navigated to page", async () => {
      await game.goto();
      await game.navigatedToUrl();
    });
  });

  test("No new moves allowed after game is over", async ({ page }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves and game is over", async () => {
      await game.playMoves([0, 3, 1, 4, 2]);
      await game.expectedGameStatus("Winner: X");
      await game.historyButtonsCount(5);
    });

    await test.step("Then: I am not able to play new moves anyomre", async () => {
      await game.clickSquare(5);
      await game.verifySquareContent(5, "");
      await game.expectedGameStatus("Winner: X");
    });
  });

  test("No moves allowed on populated fields after game is over", async ({
    page,
  }) => {
    const game = new GamePage(page);

    await test.step("When: I play moves and game is over", async () => {
      await game.playMoves([0, 3, 1, 4, 2]);
      await game.expectedGameStatus("Winner: X");
      await game.historyButtonsCount(5);
    });

    await test.step("Then: I am not able to play same moves anyomre", async () => {
      await game.clickSquare(1);
      await game.verifySquareContent(1, "X");
      await game.expectedGameStatus("Winner: X");
    });
  });

  test(
    "No moves allowed on populated fields during game",
    { tag: ["@sanity"] },
    async ({ page }) => {
      const game = new GamePage(page);

      await test.step("When: I play moves and game is ongoing", async () => {
        await game.playMoves([0, 3, 1, 4]);
        await game.expectedGameStatus("Next player: X");
        await game.historyButtonsCount(4);
      });

      await test.step("Then: I am not able to play same moves anyomre", async () => {
        await game.clickSquare(3);
        await game.verifySquareContent(3, "O");
      });

      await test.step("And: Correct player should be next to move", async () => {
        await game.expectedGameStatus("Next player: X");
      });
    }
  );
});
