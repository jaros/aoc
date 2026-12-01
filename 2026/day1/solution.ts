
import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) => data.split("\n")
  // .map(items => items.split("\n")
  // .map(Number)
// .reduce((a, b) => a + b), 0);

const part1 = (data: string) => {
  const nums = getLines(data);
  const freqs: Record<string, number> = {};
  for (let num of nums) {
    freqs[num] = (freqs[num] ?? 0) + 1
  }
  const tuples = Object.entries(freqs);
  tuples.sort((a,b) => b[1] - a[1]);
  const [a, b, c] = tuples;
  return Number(a[0]) * Number(b[0]) * Number(c[0]);
}

const part2 = (data: string) => {
  const nums = getLines(data);
  const freqs: Record<string, number> = {};
  for (let num of nums) {
    freqs[num] = (freqs[num] ?? 0) + 1
  }
  const tuples = Object.entries(freqs);
  tuples.sort((a,b) => a[1] - b[1]);
  const [a, b, c] = tuples;
  return Number(a[0]) * Number(b[0]) * Number(c[0]);
}

export const solve: Solution = (source) => {
  title("Day 1: Dusty Shed");
  const data = readInput(source, import.meta.dir)
  withTime(part1)(data);
  withTime(part2)(data);
};
