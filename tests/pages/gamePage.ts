import { Locator, Page, expect } from "@playwright/test";

export class GamePage {
  readonly page: Page;
  readonly url: string;
  readonly squares: Locator;
  readonly status: Locator;
  readonly resetButton: Locator;
  readonly goToGameStartButton: Locator;
  readonly historyButtons: Locator;

  constructor(page: Page) {
    this.page = page;
    this.url = "http://localhost:5173/";
    this.squares = page.locator(".square");
    this.status = page.locator(".status");
    this.resetButton = page.getByRole("button", { name: "Reset" });
    this.goToGameStartButton = page.getByRole("button", {
      name: "Go to game start",
    });
    this.historyButtons = page.locator(".game-info ol button");
  }

  /**
   * Navigates to a given URL
   * @param url to navigate to
   */
  async goto(url: string = "/") {
    console.log(`Navigating to page ${this.url}.`);
    await this.page.goto(this.url);
  }

  /**
   * Verify if navigated to correct URL
   */
  async navigatedToUrl() {
    await this.page.waitForURL(this.url);
    expect(this.page.url()).toBe(this.url);
    console.log(`Navigated to page ${this.url}.`);
  }

  /**
   * Reload the current page
   */
  async reloadPage() {
    await this.page.reload();
  }

  /**
   * Click square at certain index
   * @param index to click
   */
  async clickSquare(index: number) {
    console.log(`Click on square #${index}.`);
    await this.squares.nth(index).click();
  }

  /**
   * Get the text of a square
   * @param index to get text of
   * @returns text content of the square
   */
  async getSquareText(index: number) {
    console.log(`Get index of square #${index}.`);
    return await this.squares.nth(index).textContent();
  }

  /**
   * Play a sequence of moves
   * @param moves to play / click on
   */
  async playMoves(moves: number[]) {
    for (const move of moves) {
      await this.clickSquare(move);
    }
  }

  /**
   * Get the text of a status box
   * @returns text content of a status box
   */
  async getStatusText() {
    console.log(`Status text content is: ${this.status.textContent()}.`);
    return await this.status.textContent();
  }

  /**
   * Get the status at the end of a game of a random sequence of moves
   * @param expectedPattern to verify the status
   */
  async statusFromRandomSequence(
    //expectedPattern: RegExp = /Winner: [XO]|Next player: [O]/
    expectedPattern: RegExp = /Winner: [XO]|Draw/
  ) {
    const statusText = await this.getStatusText();
    expect(statusText).toMatch(expectedPattern);
    //if (statusText?.toString() == "Next player: O")
      //console.log("Game ended with a draw.");
    console.log(statusText);
  }

  /**
   * Clicks a game info button at a certain index
   * @param index of game info button to click
   */
  async clickHistory(index: number) {
    console.log(`Click history buton #${index}.`);
    await this.historyButtons.nth(index).click();
  }

  /**
   * Resets the game - back to game start
   */
  async resetGame() {
    await this.resetButton.click();
    console.log(`Game is now reset.`);
  }

  /**
   * Gets the count of all squares
   */
  async squaresCount() {
    await expect(this.squares).toHaveCount(9);
    console.log(`Squares count is 9.`);
  }

  /**
   * Get the initial content of all squares
   */
  async initialSquaresContent() {
    for (let i = 0; i < 9; i++) {
      await expect(this.squares.nth(i)).toHaveText("");
      console.log(`Initial content of square #${i} is ""`);
    }
  }

  /**
   * Get the initial status of the game
   */
  async initialGameStatus() {
    await expect(this.status).toContainText("Next player: X");
  }

  /**
   * Verify the count and state of the initial game info buttons
   */
  async initialHistoryButtons() {
    await expect(this.historyButtons).toHaveCount(1);
    await expect(this.goToGameStartButton).toBeVisible();
  }

  /**
   * Verify the state of the reset button
   */
  async resetButtonVisible() {
    await expect(this.resetButton).toBeVisible();
  }

  /**
   * Verify the status / game winner
   * @param winner that verifies the game winner / status
   */
  async expectedGameStatus(winner: string) {
    await expect(this.status).toContainText(winner);
    console.log(`Game status is ${winner}.`);
  }

  /**
   * Verify the count of the game info buttons
   * @param count which is expected for the game info buttons
   */
  async historyButtonsCount(count: number) {
    await expect(this.historyButtons).toHaveCount(count + 1);
    await expect(this.historyButtons.getByText("Go to move")).toHaveCount(
      count
    );
    await expect(this.goToGameStartButton).toHaveCount(1);
    console.log(
      `History buttons count is ${
        count + 1
      }, including the "Go to game start" button.`
    );
  }

  /**
   * Verify the content of a square at a certain index
   * @param index of the square
   * @param content of the square
   */
  async verifySquareContent(index: number, content: string) {
    await expect(this.getSquareText(index)).resolves.toBe(content);
    console.log(`Square #${index}, has content ${content}.`);
  }

  /**
   * Click the Go To Game Start button
   */
  async clickGoToGameStart() {
    await this.goToGameStartButton.click();
  }

  /**
   * This is a function for an improvement scenario
   * @returns the content of the buttons which are played
   */
  async getHistoryTexts(): Promise<string[]> {
    return await this.historyButtons.allTextContents();
  }

  /**
   * This is a function for an improvement scenario - get the index of the selected button
   * @returns the selected button index
   */
  async getSelectedHistoryButtonIndex(): Promise<number> {
    const buttons = await this.page.$$(".game-info ol li button");
    for (let i = 0; i < buttons.length; i++) {
      const className = await buttons[i].getAttribute("class");
      if (className?.includes("selected")) return i;
    }
    return -1;
  }
}
