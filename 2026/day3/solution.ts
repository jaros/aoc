import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) =>
  data.split("\n").map((items) => items.split(""));

const part1 = (data: string) => {
  const lines = getLines(data);
  const len = lines.length;
  let count = 0;
  for (let i = 0; i < len - 1; i++) {
    for (let j = 0; j < len - 1; j++) {
      if (lines[i][j] != "#") {
        continue;
      }
      let maxI = len - i - 1;
      let maxJ = len - j - 1;
      let max = Math.min(maxI, maxJ);
      for (let k = 1; k <= max; k++) {
        if (
          lines[i + k][j] == "#" &&
          lines[i + k][j + k] == "#" &&
          lines[i][j + k] == "#"
        ) {
          count++;
        }
      }
    }
  }
  return count;
};

const part2 = (data: string) => {
  const grid = getLines(data);
  const rows = grid.length;
  const cols = grid[0].length;
  const isTree = (r: number, c: number) =>
    r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === "#";

  // row-major order, so trees[j] with j > i never has a smaller row
  const trees: [number, number][] = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) if (grid[r][c] === "#") trees.push([r, c]);

  let count = 0;
  for (let i = 0; i < trees.length; i++) {
    const [r, c] = trees[i];
    for (let j = i + 1; j < trees.length; j++) {
      const [r2, c2] = trees[j];
      const dr = r2 - r;
      const dc = c2 - c;
      if (dr < 1 || dc < 0) continue; // only the one side per square we count
      // v = (dr, dc), rotated 90° = (-dc, dr)
      if (isTree(r - dc, c + dr) && isTree(r2 - dc, c2 + dr)) count++;
    }
  }
  return count;
};

export const solve: Solution = (source) => {
  title("Day 3: Foggy Forest");
  const data = readInput(source, import.meta.dir);
  withTime(part1)(data);
  withTime(part2)(data);
};
