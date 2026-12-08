import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) =>
  data.split("\n");


type Location = {
  x: number;
  y: number;
};

const part1 = (data: string) => {
  const lines = getLines(data);
  const rawLocs: Map<string, string> = new Map();
  for (const line of lines) {
    const [key, rest] = line.split(" is ");
    rawLocs.set(key, rest);
  }

  const locations: Map<string, Location> = new Map();


  const compute = (id: string): Location => {
    const cached = locations.get(id);
    if (cached) {
      return cached;
    }

    const line = rawLocs.get(id);
    if (!line) {
      throw new Error("linked location is not found: " + id);
    }

    let location = {x: 0, y:0}
    if (line.startsWith("at")) {
      const [x, y] = line.split("at ")[1].split(",");
      location = {x: Number(x), y: Number(y)};
    }
    else if (line.includes("from")) {
      const [diff, from] = line.split(" from ");
      const fromLoc = compute(from);
      const [xStr, yStr] = diff.split(",");
      const dX = Number(xStr);
      const dY = Number(yStr);
      const x = fromLoc.x + dX;
      const y = fromLoc.y + dY;
      location = {x, y};
    }
    else if (line.includes("between")) {
      const [from, to] = line.split("between ")[1].split(" and ");
      const {x: fromX, y: fromY} = compute(from);
      const {x: toX, y: toY} = compute(to);
      const x = Math.round(Math.abs(toX - fromX) / 2) + Math.min(toX, fromX);
      const y = Math.round(Math.abs(toY - fromY) / 2) + Math.min(toY, fromY);
      location = {x, y};
    }
    locations.set(id, location);
    // console.log(id, location)
    return location;
  }

  const shovel = compute("SHOVEL");
  return `${shovel.x},${shovel.y}`;
};

const part2 = (data: string) => {
  
  return 0;
};

export const solve: Solution = (source) => {
  title("Day 7: Lava Flows");
  const data = readInput(source, import.meta.dir);
  withTime(part1)(data);
  withTime(part2)(data);
};
