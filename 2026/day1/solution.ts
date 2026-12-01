
import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) => data.split("\n")
  // .map(items => items.split("\n")
  // .map(Number)
// .reduce((a, b) => a + b), 0);

const getSortedTuples = (data: string): [string, number][] => {
  const nums = getLines(data);
  const freqs: Record<string, number> = {};
  for (let num of nums) {
    freqs[num] = (freqs[num] ?? 0) + 1
  }
  const tuples = Object.entries(freqs);
  return tuples.sort((a,b) => b[1] - a[1]);
}

const product = (triple: [string, number][]): number => 
  Number(triple[0][0]) * Number(triple[1][0]) * Number(triple[2][0]);

const part1 = (data: string) => {
  return product(getSortedTuples(data));
}

const part2 = (data: string) => {
  return product(getSortedTuples(data).reverse());
}

export const solve: Solution = (source) => {
  title("Day 1: Dusty Shed");
  const data = readInput(source, import.meta.dir)
  withTime(part1)(data);
  withTime(part2)(data);
};
