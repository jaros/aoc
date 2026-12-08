import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) =>
  data.split("\n").map((items) => items.split(""));

const part1 = (data: string) => {
  
  return 0;
};

const part2 = (data: string) => {
  
  return 0;
};

export const solve: Solution = (source) => {
  title("Day 4: Perilous Pier");
  const data = readInput(source, import.meta.dir);
  withTime(part1)(data);
  withTime(part2)(data);
};
