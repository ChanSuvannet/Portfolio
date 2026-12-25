// The plan of a made-up town for the Research section. No real place and no real data.
// Positions are [x, z] on the ground: x runs along the main road, z towards the river. One floor is 1.6 high.

export const FLOOR = 1.6;
export const PLATE = 0.5; // how far each block stands above the streets

// Bends the straight plan a little, so the streets feel grown instead of ruled.
export const bend = ([x, z]) => [x + 0.14 * z, z + 4.5 * Math.sin(x / 42)];

const random = (i, n = 1) => Math.abs(Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1;
const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const middle = (points) => points.reduce(([a, b], [x, z]) => [a + x / points.length, b + z / points.length], [0, 0]);

const COLUMNS = { A: [-62, -34], B: [-30, 2], C: [6, 34], D: [38, 64] };
const ROWS = { 1: [-42, -25], 2: [-21, -4.5], 3: [4.5, 21], 4: [25, 41] };
export const AREAS = Object.keys(COLUMNS);

export const plates = AREAS.flatMap((area) =>
  Object.keys(ROWS).map((row) => ({ area, row, outline: rect(COLUMNS[area][0], ROWS[row][0], COLUMNS[area][1], ROWS[row][1]) })));

// A building is a list of solid parts: { outline, hole, from, to, roof }.
const block = (use, outline, floors, extra = {}) => ({ use, parts: [{ outline, from: 0, to: floors * FLOOR, ...extra }] });

const ring = (use, [x0, z0, x1, z1], floors, wall = 4.4) =>
  block(use, rect(x0, z0, x1, z1), floors, { hole: rect(x0 + wall, z0 + wall, x1 - wall, z1 - wall) });

// Three sides of a courtyard, open towards the north or the south.
const court = (use, [x0, z0, x1, z1], floors, open, wall = 4.4) => {
  const [shut, gap] = open === "south" ? [z0, z1] : [z1, z0];
  const inner = open === "south" ? z0 + wall : z1 - wall;
  return block(use, [[x0, shut], [x1, shut], [x1, gap], [x1 - wall, gap], [x1 - wall, inner], [x0 + wall, inner], [x0 + wall, gap], [x0, gap]], floors);
};

// Shophouses: narrow houses side by side, as in Cambodian towns.
const row = (use, [x0, z0, x1, z1], floors) => {
  const step = (x1 - x0) / floors.length;
  return floors.map((f, i) => block(use, rect(x0 + i * step, z0, x0 + (i + 1) * step - 0.25, z1), f));
};

// Small houses with a pointed roof, each in its own garden.
const houses = ([x0, z0, x1, z1], across, down, seed) =>
  Array.from({ length: across * down }, (_, i) => {
    const w = (x1 - x0) / across, d = (z1 - z0) / down;
    const x = x0 + (i % across) * w + 0.7 + random(i, seed) * 0.7;
    const z = z0 + Math.floor(i / across) * d + 0.8 + random(i, seed + 1) * 0.8;
    return block("home", rect(x, z, x + w - 2.4, z + d - 2.8), 1 + Math.round(random(i, seed + 2)), { roof: 1.9 });
  });

const tower = (use, base, top, floors) => ({
  use,
  parts: [{ outline: rect(...base), from: 0, to: 2 * FLOOR }, { outline: rect(...top), from: 2 * FLOOR, to: floors * FLOOR }],
});

const plus = (x, z, arm, width) => [
  [x - width, z - arm], [x + width, z - arm], [x + width, z - width], [x + arm, z - width], [x + arm, z + width], [x + width, z + width],
  [x + width, z + arm], [x - width, z + arm], [x - width, z + width], [x - arm, z + width], [x - arm, z - width], [x - width, z - width],
];
const square = (x, z, half) => rect(x - half, z - half, x + half, z + half);

// A covered market with four halls around a stepped dome.
const market = (x, z) => ({
  name: "market",
  use: "shop",
  parts: [
    { outline: plus(x, z, 7, 2.6), from: 0, to: 2.4 },
    ...[4.2, 3.2, 2.2].map((half, i) => ({ outline: square(x, z, half), from: 2.4 + i * 1.5 - (i ? 0 : 2.4), to: 3.9 + i * 1.5 })),
    { outline: square(x, z, 1.2), from: 6.9, to: 7.7, roof: 2.4 },
  ],
});

// A pagoda with stacked roofs and a spire.
const pagoda = (x, z) => ({
  name: "pagoda",
  use: "public",
  parts: [
    { outline: square(x, z, 4.4), from: 0, to: 0.8 },
    { outline: square(x, z, 2.9), from: 0.8, to: 3.4 },
    { outline: square(x, z, 3.5), from: 3.4, to: 3.8, roof: 2 },
    { outline: square(x, z, 1.5), from: 3.8, to: 5.6 },
    { outline: square(x, z, 1.9), from: 5.6, to: 5.9, roof: 4.4 },
  ],
});

const place = (area, list) => list.map((building) => ({ ...building, area }));

export const SCHOOL = [-17, -36];
export const HEALTH = [-48, -13];
const MARKET = [-14, 12.8];

const drawn = [
  ...place("A", [
    ...houses([-61, -41, -35, -26], 4, 2, 3),
    { name: "health", ...block("public", plus(HEALTH[0], HEALTH[1], 6.6, 2.7), 3) },
    block("public", rect(-39.5, -19.5, -35.5, -6), 2),
    ...row("shop", [-61, 5.6, -35, 11], [3, 4, 3, 5, 4, 3]),
    ...row("home", [-61, 14.4, -35, 19.8], [3, 2, 3, 3, 2, 3]),
    pagoda(-52, 33),
  ]),
  ...place("B", [
    { name: "school", ...court("public", [-29, -41, -5, -28], 3, "south", 4) },
    court("shop", [-29, -20, -10, -5.6], 5, "north"),
    ...row("shop", [-6.5, -20, 1, -13.6], [4, 6]),
    ...row("shop", [-6.5, -11, 1, -5.6], [5, 4]),
    ...row("home", [-29, 5.6, -23.6, 19.8], [4]),
    market(...MARKET),
    ...row("home", [-4.4, 5.6, 1, 19.8], [5]),
    ...houses([-29.5, 25.5, 1.5, 40.5], 5, 2, 11),
  ]),
  ...place("C", [
    ring("home", [7, -41, 33, -26], 5),
    tower("shop", [7, -20, 19, -5.6], [9, -17.5, 17, -8], 13),
    tower("shop", [22, -20, 33, -5.6], [24, -18, 31.5, -10], 9),
    ring("shop", [7, 5.6, 33, 19.8], 5),
    ...row("home", [7, 26, 33, 31], [3, 3, 4, 3]),
    ...row("home", [7, 34.6, 33, 39.8], [2, 3, 2, 3]),
  ]),
  ...place("D", [
    ...houses([39, -41, 63.5, -26], 4, 2, 21),
    ...row("shop", [39, -10.6, 63, -5.6], [4, 3, 5, 3, 4]),
    ...row("home", [39, -20, 63, -14.4], [3, 3, 2, 3]),
    ...houses([39, 5, 63.5, 20.5], 4, 2, 31),
    ...houses([39, 25.5, 63.5, 40.5], 4, 2, 41),
  ]),
];

const distance = ([x, z], [a, b]) => Math.hypot(x - a, z - b);
const WALK = 34; // how far people walk to a school or a health centre in this town

// A toy version of a land value model. Each reason adds to the value or takes away from it.
const reasonsFor = (at) => ({
  road: 0.5 * Math.exp(-Math.max(0, Math.abs(at[1]) - 5) / 9),
  school: 0.34 * Math.exp(-distance(at, SCHOOL) / 32),
  market: 0.2 * Math.exp(-distance(at, MARKET) / 16),
  flood: -0.26 * Math.min(1, Math.max(0, (at[1] - 8) / 22)),
});

export const buildings = drawn.map((building, id) => {
  const at = middle(building.parts[0].outline);
  const reasons = reasonsFor(at);
  const value = 0.3 + Object.values(reasons).reduce((sum, r) => sum + r, 0);
  return {
    ...building, id, at, reasons,
    height: Math.max(...building.parts.map((part) => part.to + (part.roof ?? 0))),
    level: building.use === "public" ? null : Math.min(4, Math.max(0, Math.floor((value - 0.1) / 0.155))), // 0 lowest, 4 highest
    remote: building.use === "home" && distance(at, SCHOOL) > WALK && distance(at, HEALTH) > WALK && at[0] > 36 && at[1] > 0,
  };
});

export const walkingCircles = [SCHOOL, HEALTH].map((centre) => Array.from({ length: 73 }, (_, i) => {
  const turn = (i / 72) * Math.PI * 2;
  return [centre[0] + Math.cos(turn) * WALK, centre[1] + Math.sin(turn) * WALK];
}));

// Lines that follow the bend need more than two points.
const along = (points, step = 4) => points.flatMap(([x, z], i) => {
  const next = points[(i + 1) % points.length];
  const parts = Math.max(1, Math.round(distance([x, z], next) / step));
  return Array.from({ length: parts }, (_, k) => [x + ((next[0] - x) * k) / parts, z + ((next[1] - z) * k) / parts]);
});
const closed = (points) => { const line = along(points); return [...line, line[0]]; };

export const boundary = closed([[-66, -46], [60, -46], [68, -38], [68, 36], [60, 45], [-58, 45], [-66, 37]]);
export const remoteArea = closed([[36.4, 3], [66, 3], [66, 42.6], [36.4, 42.6]]);

const range = (from, to, step) => Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step);
const bank = (x, side) => (side ? 76 : 54) + 3.5 * Math.sin(x / 27 + (side ? 0.5 : 0));
export const river = [...range(-230, 230, 5).map((x) => [x, bank(x, 0)]), ...range(-230, 230, 5).reverse().map((x) => [x, bank(x, 1)])];
export const ripples = range(-210, 210, 9).map((x, i) => {
  const z = bank(x, 0) + 4 + random(i, 5) * 13;
  return range(0, 6 + random(i, 6) * 6, 1.5).map((d) => [x + d, z + 0.35 * Math.sin(d * 1.6)]);
});
export const floodLines = range(-66, 66, 2.2).map((x) => [[x, 47], [x + 9, 24]]).map(([a, b]) => (b[0] > 67 ? [a, [67, a[1] - ((67 - a[0]) / 9) * 23]] : [a, b]));

export const roadLine = range(-230, 230, 4).map((x) => [x, 0]);
export const roadStrip = [...range(-66, 68, 4).map((x) => [x, -2.6]), ...range(-66, 68, 4).reverse().map((x) => [x, 2.6])];

// Parks, school yard and pagoda garden: flat green ground.
export const greens = [
  { area: "A", outline: rect(-61, 26, -35, 40) },
  { area: "B", outline: rect(-3.6, -41, 1, -26) },
  { area: "C", outline: rect(11.8, -36.2, 28.2, -30.8) },
];
export const pitch = { area: "B", outline: rect(-23.5, -35.5, -10.5, -27) };

export const trees = [
  ...range(-62, 64, 4.2).flatMap((x, i) => [-3.7, 3.7].map((z) => ({ at: [x, z], size: 0.75 + random(i, z) * 0.35 }))),
  ...Array.from({ length: 26 }, (_, i) => ({ area: "A", at: [-60 + random(i, 7) * 24, 27 + random(i, 8) * 12], size: 0.9 + random(i, 9) * 0.8 }))
    .filter(({ at }) => distance(at, [-52, 33]) > 6.4),
  ...Array.from({ length: 6 }, (_, i) => ({ area: "B", at: [-2.4 + random(i, 2) * 2.4, -40 + i * 2.5], size: 1 + random(i, 3) * 0.5 })),
  ...Array.from({ length: 7 }, (_, i) => ({ area: "C", at: [13 + i * 2.3, -35 + random(i, 4) * 3], size: 0.8 + random(i, 5) * 0.4 })),
  ...Array.from({ length: 5 }, (_, i) => ({ area: "C", at: [13.5 + i * 3, 12.2 + random(i, 6)], size: 0.8 + random(i, 7) * 0.4 })),
  ...Array.from({ length: 9 }, (_, i) => ({ area: "D", at: [39.4 + i * 2.9, i % 2 ? 23.6 : 41.8], size: 0.7 + random(i, 8) * 0.4 })).filter(({ at }) => at[1] > 25),
  ...range(-120, 130, 7).map((x, i) => ({ at: [x, 49.6 + random(i, 9) * 2], size: 1 + random(i, 10) * 0.9 })),
];

// The rest of the city, in outline only: a grid of blocks around the town and across the river.
const outside = [];
range(-206, 194, 32).forEach((x0, column) => {
  [[-130, -112], [-108, -90], [-86, -68], [-64, -49], ...Object.values(ROWS), [84, 100], [104, 120], [124, 142]].forEach(([z0, z1], line) => {
    const seed = column * 20 + line;
    const inTown = z0 > -48 && z0 < 48;
    const x1 = x0 + 28;
    if (inTown && x1 > -70 && x0 < 72) return;
    const lots = 3 + Math.floor(random(seed) * 3);
    for (let i = 0; i < lots * 2; i++) {
      if (random(seed + i, 2) < 0.12) continue;
      const w = (x1 - x0) / lots, d = (z1 - z0) / 2;
      const x = x0 + (i % lots) * w, z = z0 + (i < lots ? 0 : d);
      const tall = random(seed + i, 3);
      outside.push({ outline: rect(x + 0.6, z + 0.6, x + w - 0.6 - random(seed + i, 4) * 2, z + d - 0.8 - random(seed + i, 5) * 1.5), from: 0, to: (1 + Math.floor(tall * 4) + (tall > 0.96 ? 6 : 0)) * FLOOR });
    }
  });
});
export const city = outside;
