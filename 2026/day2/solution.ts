import { Solution, readInput, title, withTime } from "../../common/types";

const pattern = "roygbv";

const getLines = (data: string) => data.split("");
// .map(items => items.split("\n")
// .map(Number)
// .reduce((a, b) => a + b), 0);

const countDistSum = (path: string[]): number => {
  let sum = 0;
  let currentIdx = 0;
  let len = pattern.length;
  for (let waypoint of path) {
    const idx = pattern.indexOf(waypoint);
    if (idx == currentIdx) {
      sum += len;
    } else if (idx > currentIdx) {
      sum += idx - currentIdx;
      currentIdx = idx;
    } else {
      sum += len - currentIdx + idx;
      currentIdx = idx;
    }
  }

  return sum;
};

const part1 = (data: string) => {
  const path = getLines(data);
  return countDistSum(path);
};

const part2 = (data: string) => {
  const freqs: Record<string, number> = {};
  const path = getLines(data);
  for (let waypoint of path) {
    freqs[waypoint] = (freqs[waypoint] ?? 0) + 1;
  }
  let newPath = [];

  //const pattern = "roygbv";
  for (let way of ["r", "v", "b", "g", "y", "o"]) {
    if (freqs[way]) {
      for (let i = 0; i < freqs[way]; i++) {
        newPath.push(way);
      }
    }
  }

  return countDistSum(newPath);
};

export const solve: Solution = (source) => {
  title("Day 2: Fulminating Farmland");
  const data = readInput(source, import.meta.dir);
  withTime(part1)(data);
  withTime(part2)(data);
};
