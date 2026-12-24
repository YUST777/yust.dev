/*
 * Tuft, the site's duck, drawn in code: a few flat blocks per pose, facing left.
 * Moves are lists of poses played at TUFT_FPS. Every distinct pose becomes one
 * 21x21-block cell of an SVG sheet, and the exported moves are cell numbers.
 */
export const TUFT_FPS = 12;
export const SHEET_COLS = 10;
const CELL = 21;
const LEFT = 3;
const TOP = 5;
const OUTLINE = 0.5;

const INK = "#1a1a1a";
const WHITE = "#ffffff";
const ORANGE = "#ff9320";
const RED = "#a3202b";
const PINK = "#ff9db0";

type Block = [x: number, y: number, w: number, h: number, color: string];
type Foot = [forward: number, lift: number];

type Pose = {
  /** Head offset from its resting place on the body. */
  hx?: number;
  hy?: number;
  look?: "ahead" | "viewer" | "back";
  /** Body height: negative is up, 2 is sitting. */
  body?: number;
  /** How far the whole duck is off the ground. */
  air?: number;
  feet?: [front: Foot, back: Foot];
  tail?: number;
  open?: boolean;
  blink?: boolean;
  blush?: boolean;
  wing?: "half" | "up" | "waveIn" | "waveOut";
  /** How far the Z has floated up, 1 to 3. */
  snore?: number;
};

const WINGS: Record<NonNullable<Pose["wing"]>, Block[]> = {
  half: [[10, 7.5, 3, 1.5, WHITE]],
  up: [
    [10, 7, 3, 2, WHITE],
    [11, 4.5, 2, 3, WHITE],
  ],
  waveIn: [
    [1, 9, 2, 2, WHITE],
    [0, 5.5, 2, 4, WHITE],
  ],
  waveOut: [
    [1, 9, 2, 2, WHITE],
    [-1, 6.5, 2, 3.5, WHITE],
  ],
};

function drawHead({ look = "ahead", open, blink, blush }: Pose): Block[] {
  const blocks: Block[] = [
    [4, 1, 6, 1, WHITE],
    [3, 2, 8, 5, WHITE],
    [6, 0, 2, 1, WHITE],
    [7, -1, 2, 1, WHITE],
  ];
  const facing = look === "viewer";
  for (const x of facing ? [4, 9] : [4, 8]) {
    blocks.push(blink ? [facing ? x - 0.5 : x, 4, 2, 1, INK] : [x, 3, 1, 2, INK]);
  }
  if (blush) blocks.push([3, 5, 1.5, 1, PINK], [9.5, 5, 1.5, 1, PINK]);
  if (facing) blocks.push([5, 5, 4, 2, ORANGE]);
  else if (open) blocks.push([1, 5, 4, 1, ORANGE], [3, 6, 2, 1, RED], [1, 7, 4, 1, ORANGE]);
  else blocks.push([1, 5, 4, 2, ORANGE]);
  return look === "back" ? blocks.map(([x, y, w, h, c]) => [14 - x - w, y, w, h, c]) : blocks;
}

function drawPose(pose: Pose): Block[] {
  const { hx = 0, hy = 0, body = 0, air = 0, tail = 0, wing, snore } = pose;
  const [front, back] = pose.feet ?? [
    [0, 0],
    [0, 0],
  ];
  const blocks: Block[] = [];

  for (const [x, lift] of [
    [4 - front[0], front[1]],
    [9 - back[0], back[1]],
  ]) {
    blocks.push([x + 1, 13 + body, 2, 1 - body - lift, ORANGE], [x, 14 - lift, 3, 1, ORANGE]);
  }
  blocks.push(
    [3, 9 + body, 10, 3, WHITE],
    [4, 12 + body, 8, 1, WHITE],
    [13, 7 + body - tail, 1, 4, WHITE],
    [12, 8 + body - tail, 1, 1 + tail, WHITE],
  );
  if (wing) for (const [x, y, w, h, c] of WINGS[wing]) blocks.push([x, y + body, w, h, c]);

  // The neck follows the head and vanishes when the head is down
  blocks.push([4 + Math.max(-1, Math.min(1, hx)), 6 + body + hy, 5, 4 - hy, WHITE]);
  for (const [x, y, w, h, c] of drawHead(pose)) blocks.push([x + hx, y + body + hy, w, h, c]);

  if (snore) {
    const x = 12 + snore;
    const y = 5 - snore * 2.5;
    blocks.push(
      [x, y, 2.5, 0.5, WHITE],
      [x + 1.5, y + 0.5, 0.5, 0.5, WHITE],
      [x + 1, y + 1, 0.5, 0.5, WHITE],
      [x + 0.5, y + 1.5, 0.5, 0.5, WHITE],
      [x, y + 2, 2.5, 0.5, WHITE],
    );
  }
  return blocks
    .filter(([, , w, h]) => w > 0 && h > 0)
    .map(([x, y, w, h, c]) => [x, y - air, w, h, c]);
}

// ── Sheet cells: equal poses share one ──
const cells: Block[][] = [];
const cellOf = new Map<string, number>();

function addCell(blocks: Block[]) {
  const key = JSON.stringify(blocks);
  const known = cellOf.get(key);
  if (known !== undefined) return known;
  cellOf.set(key, cells.push(blocks) - 1);
  return cells.length - 1;
}

const move = (...poses: (Pose | Pose[])[]) => poses.flat().map((pose) => addCell(drawPose(pose)));
const hold = (count: number, pose: Pose) => Array.from({ length: count }, () => pose);
const repeat = (count: number, poses: Pose[]) => Array.from({ length: count }, () => poses).flat();
const withPose = (poses: Pose[], extra: Pose) =>
  poses.map((pose) => ({ ...pose, ...extra, hy: (pose.hy ?? 0) + (extra.hy ?? 0) }));

// ── Walking: each foot pushes back for 4 frames, then swings forward for 4 ──
const STRIDE: Foot[] = [
  [1.5, 0],
  [0.5, 0],
  [-0.5, 0],
  [-1.5, 0],
  [-1, 1],
  [0, 1.5],
  [1, 1],
  [1.5, 0.5],
];
const STEPS: Pose[] = STRIDE.map((foot, i) => {
  const rising = i % 4 === 1 || i % 4 === 2;
  return {
    feet: [foot, STRIDE[(i + 4) % 8]],
    body: rising ? -0.5 : 0,
    hx: rising ? 0 : -0.5,
    tail: i < 4 ? 0.5 : 0,
  };
});
const RUN: Pose[] = STEPS.map((step, i) => ({
  ...step,
  body: i % 4 === 1 || i % 4 === 2 ? -1 : 0,
  hx: -2,
  hy: 1,
  wing: i % 4 < 2 ? "up" : "half",
}));

const BREATH: Pose[] = [
  ...hold(8, {}),
  ...hold(2, { hy: 0.5 }),
  ...hold(8, { hy: 1 }),
  ...hold(2, { hy: 0.5 }),
];
const WAG = repeat(4, [{ tail: 0.5 }, { tail: 1 }, { tail: 0.5 }, {}]);
const TURN = hold(2, { look: "viewer" });
const PETTED: Pose = { look: "viewer", blink: true, blush: true };
const SIT_DOWN: Pose[] = [0.5, 1, 1.5, 2].map((body) => ({ body, hy: body / 4 }));
const DOZE: Pose[] = [
  ...hold(4, { body: 2, hy: 1, blink: true }),
  ...hold(3, { body: 2, hy: 1 }),
  ...hold(5, { body: 2, hy: 1.5, blink: true }),
  { body: 2, hy: 1.5, look: "viewer", blink: true },
  { body: 2, hx: 1, hy: 2, look: "back", blink: true },
];
const reversed = (poses: Pose[]) => [...poses].reverse();

export const ANIM = {
  idle: move(BREATH, BREATH.slice(0, 5), hold(2, { blink: true }), BREATH.slice(7)),
  walk: move(STEPS),
  run: move(RUN),
  chase: move(RUN.map((step) => ({ ...step, open: true }))),
  carry: move(withPose(STEPS, { hy: -0.5 })),
  drag: move(withPose(STEPS, { hy: 1 })),
  honk: move(
    hold(2, { hx: 0.5, hy: 1 }),
    repeat(4, [
      { hx: -1.5, hy: -0.5, open: true, wing: "up" },
      { hx: -1, hy: -0.5, open: true, wing: "half" },
    ]),
    hold(2, { hy: 0.5 }),
  ),
  turn: move(TURN),
  wag: move(WAG),
  look: move(
    TURN,
    hold(9, { look: "back" }),
    hold(2, { look: "back", blink: true }),
    hold(5, { look: "back" }),
    TURN,
    hold(4, {}),
  ),
  peck: move(
    [{ hy: 1 }, { hx: -1, hy: 3 }, { hx: -2, hy: 5.5 }],
    repeat(3, [
      { hx: -2, hy: 7, tail: 0.5 },
      { hx: -2, hy: 7, tail: 0.5 },
      { hx: -2, hy: 6 },
    ]),
    [{ hx: -1, hy: 3 }, { hy: 1 }],
    hold(3, { hy: -0.5, blink: true }),
    hold(2, { hy: 0.5, open: true }),
    hold(4, {}),
  ),
  preen: move(
    TURN,
    [
      { look: "back", hx: 1, hy: 0.5 },
      { look: "back", hx: 2, hy: 1.5 },
    ],
    repeat(6, [
      { look: "back", hx: 3, hy: 2.5, blink: true, tail: 0.5 },
      { look: "back", hx: 2.5, hy: 2, blink: true },
    ]),
    [{ look: "back", hx: 1, hy: 0.5 }],
    TURN,
    WAG.slice(0, 8),
  ),
  flap: move(
    hold(2, { body: 0.5, hy: 0.5 }),
    repeat(5, [
      { hx: -0.5, hy: -1, wing: "up" },
      { hx: -0.5, hy: -1, wing: "half" },
    ]),
    hold(2, { hy: 0.5 }),
    WAG.slice(0, 8),
  ),
  hop: move(
    [
      { body: 0.5, hy: 0.5 },
      { body: 1, hy: 0.5 },
      { body: 1, hy: 0.5 },
    ],
    [1.5, 2.5, 3, 2.5, 1.5].map((air, i) => ({ air, wing: i % 2 ? "half" : "up" }) as Pose),
    [
      { body: 1, hy: 0.5 },
      { body: 0.5, hy: 0.5 },
    ],
    hold(3, {}),
  ),
  wave: move(
    TURN,
    repeat(4, [
      { look: "viewer", wing: "waveIn" },
      { look: "viewer", wing: "waveIn" },
      { look: "viewer", wing: "waveOut" },
      { look: "viewer", wing: "waveOut" },
    ]),
    TURN,
  ),
  pet: move(
    repeat(3, [
      { ...PETTED, hy: 0.5, tail: 0.5 },
      { ...PETTED, hy: 1, tail: 1 },
      { ...PETTED, body: 0.5, hy: 1, tail: 0.5 },
      { ...PETTED, body: 0.5, hy: 1 },
      { ...PETTED, hy: 1, tail: 0.5 },
      { ...PETTED, hy: 0.5, tail: 1 },
    ]),
    hold(6, { look: "viewer", blush: true }),
  ),
  sitDown: move(SIT_DOWN),
  sit: move(BREATH.map((pose) => ({ body: 2, hy: 0.5 + (pose.hy ?? 0) / 2 }))),
  standUp: move(reversed(SIT_DOWN)),
  doze: move(DOZE),
  sleep: move(
    [0, 1, 2, 3].flatMap((snore) =>
      hold(8, {
        body: 2,
        hx: 1,
        hy: snore % 3 ? 3 : 2.5,
        look: "back",
        blink: true,
        snore,
      }),
    ),
  ),
  wakeUp: move(
    [
      { body: 2, hx: 1, hy: 2, look: "back", blink: true },
      { body: 2, hy: 1, look: "viewer", blink: true },
    ],
    hold(3, { body: 2, hy: 0.5, look: "viewer" }),
    hold(4, { body: 2, hy: 0.5 }),
  ),
};

/** The "!" that pops up over its head. */
export const EXCLAMATION = addCell([
  [6.5, 7, 2, 4, ORANGE],
  [6.5, 12, 2, 1.5, ORANGE],
]);

export const SHEET_ROWS = Math.ceil(cells.length / SHEET_COLS);

function path(blocks: Block[], color: string, grow = 0) {
  const d = blocks
    .map(([x, y, w, h]) => {
      const width = w + grow * 2;
      return `M${x - grow} ${y - grow}h${width}v${h + grow * 2}h${-width}z`;
    })
    .join("");
  return `<path fill="${color}" d="${d}"/>`;
}

/** The whole sheet, or only the cell of one pose. */
export function tuftSvg(cell?: number) {
  const width = SHEET_COLS * CELL;
  const height = SHEET_ROWS * CELL;
  const drawn = cells.map((blocks, index) => {
    const x = (index % SHEET_COLS) * CELL + LEFT;
    const y = Math.floor(index / SHEET_COLS) * CELL + TOP;
    const fills = [WHITE, PINK, ORANGE, RED, INK].map((color) =>
      path(
        blocks.filter((block) => block[4] === color),
        color,
      ),
    );
    return `<g transform="translate(${x} ${y})">${path(blocks, INK, OUTLINE)}${fills.join("")}</g>`;
  });
  const [x, y, w, h] =
    cell === undefined
      ? [0, 0, width, height]
      : [(cell % SHEET_COLS) * CELL, Math.floor(cell / SHEET_COLS) * CELL, CELL, CELL];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * 8}" height="${h * 8}" viewBox="${x} ${y} ${w} ${h}" shape-rendering="crispEdges">${drawn.join("")}</svg>`;
}

let sheetUrl: string | undefined;

/** Browser only: the sheet is a blob, so it never ends up in server-rendered HTML. */
export function tuftSheetUrl() {
  sheetUrl ??= URL.createObjectURL(new Blob([tuftSvg()], { type: "image/svg+xml" }));
  return sheetUrl;
}
