export function calculateWinner(grid) {
  // Check rows
  for (let r = 0; r < 4; r++) {
    if (grid[r][0] !== null && grid[r][0] === grid[r][1] && grid[r][0] === grid[r][2] && grid[r][0] === grid[r][3]) {
      return { winner: grid[r][0], line: [[r, 0], [r, 1], [r, 2], [r, 3]] };
    }
  }
  // Check cols
  for (let c = 0; c < 4; c++) {
    if (grid[0][c] !== null && grid[0][c] === grid[1][c] && grid[0][c] === grid[2][c] && grid[0][c] === grid[3][c]) {
      return { winner: grid[0][c], line: [[0, c], [1, c], [2, c], [3, c]] };
    }
  }
  // Check diagonals
  if (grid[0][0] !== null && grid[0][0] === grid[1][1] && grid[0][0] === grid[2][2] && grid[0][0] === grid[3][3]) {
    return { winner: grid[0][0], line: [[0, 0], [1, 1], [2, 2], [3, 3]] };
  }
  if (grid[0][3] !== null && grid[0][3] === grid[1][2] && grid[0][3] === grid[2][1] && grid[0][3] === grid[3][0]) {
    return { winner: grid[0][3], line: [[0, 3], [1, 2], [2, 1], [3, 0]] };
  }
  return null;
}
