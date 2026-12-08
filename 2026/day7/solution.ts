import { Solution, readInput, title, withTime } from "../../common/types";

const getLines = (data: string) =>
  data.split("\n");


type Location = {
  x: number;
  y: number;
};

// Every instruction is a linear equation over the unknown points:
//   "A is at x,y"          ->  A          = (x, y)
//   "A is dx,dy from B"    ->  A - B      = (dx, dy)
//   "A is between B and C" ->  2A - B - C = (0, 0)
type Equation = {
  coefs: Map<string, number>;
  rhs: Location;
};

const parse = (data: string): Equation[] =>
  getLines(data).map((line) => {
    const [id, rest] = line.split(" is ");
    const coefs = new Map<string, number>();
    const add = (name: string, c: number) =>
      coefs.set(name, (coefs.get(name) ?? 0) + c);

    if (rest.startsWith("at ")) {
      const [x, y] = rest.slice("at ".length).split(",").map(Number);
      add(id, 1);
      return { coefs, rhs: { x, y } };
    }
    if (rest.includes(" from ")) {
      const [diff, from] = rest.split(" from ");
      const [x, y] = diff.split(",").map(Number);
      add(id, 1);
      add(from, -1);
      return { coefs, rhs: { x, y } };
    }
    const [from, to] = rest.slice("between ".length).split(" and ");
    add(id, 2);
    add(from, -1);
    add(to, -1);
    return { coefs, rhs: { x: 0, y: 0 } };
  });

const EPS = 1e-9;

// row += k * other
const addScaled = (row: Equation, other: Equation, k: number) => {
  for (const [name, c] of other.coefs) {
    const v = (row.coefs.get(name) ?? 0) + k * c;
    if (Math.abs(v) < EPS) row.coefs.delete(name);
    else row.coefs.set(name, v);
  }
  row.rhs = {
    x: row.rhs.x + k * other.rhs.x,
    y: row.rhs.y + k * other.rhs.y,
  };
};

// Gauss-Jordan elimination, one instruction at a time.
const searchKey = (data: string, query: string): Location => {
  // pivot name -> equation where that pivot has coef 1
  // and no other pivot name appears
  const pivots: Map<string, Equation> = new Map();

  for (const eq of parse(data)) {
    // substitute everything we already have a pivot for
    for (const [name, c] of [...eq.coefs]) {
      const row = pivots.get(name);
      if (row) addScaled(eq, row, -c);
    }
    if (eq.coefs.size === 0) continue; // redundant instruction

    // pick the biggest coefficient as pivot and normalise it to 1
    const [pivot, pc] = [...eq.coefs].reduce((a, b) =>
      Math.abs(b[1]) > Math.abs(a[1]) ? b : a
    );
    for (const [name, c] of eq.coefs) eq.coefs.set(name, c / pc);
    eq.rhs = { x: eq.rhs.x / pc, y: eq.rhs.y / pc };

    // remove the new pivot from all older rows
    for (const row of pivots.values()) {
      const k = row.coefs.get(pivot);
      if (k) addScaled(row, eq, -k);
    }
    pivots.set(pivot, eq);
  }

  const row = pivots.get(query);
  if (!row || row.coefs.size !== 1) {
    throw new Error("location can't be determined: " + query);
  }
  return { x: Math.round(row.rhs.x), y: Math.round(row.rhs.y) };
};

const part1 = (data: string) => {
  const keyLocation = searchKey(data, "SHOVEL");
  return `${keyLocation.x},${keyLocation.y}`;
};

const part2 = (data: string) => {
  const keyLocation = searchKey(data, "X");
  return `${keyLocation.x},${keyLocation.y}`;
};

export const solve: Solution = (source) => {
  title("Day 7: Lava Flows");
  const data = readInput(source, import.meta.dir);
  withTime(part1)(data);
  withTime(part2)(data);
};
