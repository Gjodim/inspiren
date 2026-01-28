/**
 * Function to get random moves sequence
 * @returns @param moves - from a random moves sequence 
 */
export function getRandomMoveSequence(): number[] {
  const moves = Array.from({ length: 9 }, (_, i) => i);
  for (let i = moves.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [moves[i], moves[j]] = [moves[j], moves[i]];
  }
  console.log(`Random moves are: ${moves}`)
  return moves;
}

/**
 * Returns an array of all the moves
 * @param moveCount - number of moves played
 * @returns The total array of moves
 */
export function generateExpectedHistory(moveCount: number): string[] {
    const history = ["Go to game start"];
    for (let i = 1; i <= moveCount; i++) {
      history.push(`Go to move #${i}`);
    }
    return history;
  }