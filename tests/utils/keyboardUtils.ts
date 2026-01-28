import { Page } from "@playwright/test";

/**
 * Press "Tab" on keyboard for a given number of times
 * @param page Page
 * @param count - number of times to press "Tab"
 */
export async function tabTo(page: Page, count: number) {
  for (let i = 0; i < count; i++) {
    await page.keyboard.press("Tab");
    console.log(`Pressed "Tab" ${i} times.`)
  }
}

/**
 * Press "Enter" on keyboard
 * @param page Page
 */
export async function pressEnter(page: Page) {
  await page.keyboard.press("Enter");
  console.log(`Press "Enter"`)
}

/**
 * Press "Tab" on keyboard for a given number of times and "Enter"
 * @param page Page
 * @param tabCount number of times to press "Tab"
 */
export async function tabAndEnter(page: Page, tabCount: number) {
  await tabTo(page, tabCount);
  await pressEnter(page);
  await page.locator(".status").click();
}

/**
 * Populate indexes from a given array on the board
 * @param page Page
 * @param squareIndices - to be played
 */
export async function playGameWithKeyboard(
  page: Page,
  squareIndices: number[]
) {
  for (const index of squareIndices) {
    await tabAndEnter(page, index);
  }
}
