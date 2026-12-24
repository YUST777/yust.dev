/*
 * The banner's landscapes. A scene gives every pixel a brightness from 0 to 1;
 * SkyBanner dithers that down to a handful of shades.
 */

const PAGE = "#1a1a1a";
export const TONES = 9;
// 8x8 ordered dithering: spreads two neighbouring shades into an even pattern
export const BAYER = Array.from({ length: 64 }, (_, index) => {
  const x = index & 7;
  const y = index >> 3;
  let value = 0;
  for (let bit = 0; bit < 3; bit++) {
    const a = (x >> bit) & 1;
    const b = (y >> bit) & 1;
    value |= (((a ^ b) << 1) | b) << (2 * (2 - bit));
  }
  return (value + 0.5) / 64;
});

/** The palette stretched to TONES shades, starting at the page color. */
export function buildTones(palette: string[]) {
  const stops = [PAGE, ...palette].map((hex) =>
    [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)),
  );
  return Uint32Array.from({ length: TONES }, (_, tone) => {
    const at = (tone / (TONES - 1)) * (stops.length - 1);
    const from = Math.min(stops.length - 2, Math.floor(at));
    const [r, g, b] = stops[from].map((value, channel) =>
      Math.round(value + (stops[from + 1][channel] - value) * (at - from)),
    );
    // Canvas pixels are stored as ABGR
    return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
  });
}

// Precomputed so a frame costs table lookups instead of Math.sin calls.
const LATTICE = Float32Array.from({ length: 256 * 256 }, (_, index) => {
  const s = Math.sin((index & 255) * 127.1 + (index >> 8) * 311.7 + 9) * 43758.5453;
  return s - Math.floor(s);
});

function random(x: number, y: number) {
  return LATTICE[((y & 255) << 8) + (x & 255)];
}

function noise(x: number, y: number) {
  const i = Math.floor(x);
  const j = Math.floor(y);
  const u = (x - i) * (x - i) * (3 - 2 * (x - i));
  const v = (y - j) * (y - j) * (3 - 2 * (y - j));
  const a = random(i, j) * (1 - u) + random(i + 1, j) * u;
  const b = random(i, j + 1) * (1 - u) + random(i + 1, j + 1) * u;
  return a * (1 - v) + b * v;
}

function clouds(x: number, y: number, octaves = 4) {
  let sum = 0;
  let scale = 1;
  for (let octave = 0; octave < octaves; octave++) {
    sum += (noise(x * scale, y * scale) * 0.5) / scale;
    scale *= 2;
  }
  return sum;
}

function smooth(value: number, from: number, to: number) {
  const t = Math.min(1, Math.max(0, (value - from) / (to - from)));
  return t * t * (3 - 2 * t);
}

/** Clouds lit from the upper right, so they have a bright rim and a shaded belly. */
function litClouds(x: number, y: number, seconds: number, cover: number) {
  const drift = seconds * 0.02;
  const warp = clouds(x / 420 + 3, y / 170 + seconds * 0.008, 2);
  const at = (px: number, py: number) => clouds(px / 230 + warp * 1.5 + drift, py / 85 + warp);
  const density = at(x, y);
  const body = smooth(density, cover, cover + 0.22);
  if (body === 0) return 0;
  const rim = density - at(x + 16, y - 12);
  return body * Math.min(1, Math.max(0.12, 0.42 + rim * 3.2));
}

function stars(x: number, y: number, seconds: number) {
  const column = Math.round(x / 4);
  const row = Math.round(y / 4);
  const chance = random(column * 7 + 13, row * 11 + column);
  if (chance < 0.988) return 0;
  return 0.45 + 0.4 * Math.sin(seconds * 1.5 + chance * 9000);
}

const ridges = new Map<number, Float32Array>();

/** Top edge of a mountain range at x. Ranges stand still, so each one (its seed) is worked out once. */
function ridge(x: number, width: number, seed: number, base: number, height: number) {
  let tops = ridges.get(seed);
  if (!tops) {
    tops = new Float32Array(2048).fill(NaN);
    ridges.set(seed, tops);
  }
  const column = (x >> 2) & 2047;
  if (Number.isNaN(tops[column])) {
    tops[column] = base - (clouds(x / width + seed, seed * 3.7, 5) - 0.3) * height;
  }
  return tops[column];
}

export type Scene = (x: number, y: number, width: number, seconds: number) => number;

const cloudBank: Scene = (x, y, _width, seconds) =>
  0.1 +
  litClouds(x, y, seconds, 0.36) * 0.95 +
  litClouds(x + 900, y * 1.6, seconds * 0.5, 0.5) * 0.2;

const moon: Scene = (x, y, width, seconds) => {
  const dx = x - width * 0.83;
  const dy = y - 92;
  const distance = Math.hypot(dx, dy);
  const halo = 0.55 * Math.exp(-Math.max(0, distance - 46) / 90);
  let light = 0.06 + halo + stars(x, y, seconds);
  if (distance < 46) {
    // A ball with seas and craters, shaded towards the lower left
    const seas = smooth(clouds(dx / 26 + 5, dy / 26 + 9, 4), 0.42, 0.6);
    const shade = 1 - smooth((dy - dx) / 46, 0.1, 1.5) * 0.75;
    light = (1 - seas * 0.38) * shade;
  }
  const veil = smooth(clouds(x / 300 + seconds * 0.025, y / 42 + 4), 0.46, 0.62);
  return light * (1 - veil * 0.75) + veil * (0.12 + halo * 0.75);
};

const mountains: Scene = (x, y, width, seconds) => {
  const sun = Math.hypot(x - width * 0.78, y - 62);
  let light = 0.14 + 0.5 * Math.exp(-sun / 170) + litClouds(x, y * 1.3, seconds, 0.5) * 0.3;
  if (sun < 34) light = 1;
  // Far ranges are pale with haze, near ones dark
  for (let layer = 0; layer < 4; layer++) {
    const width_ = 300 - layer * 35;
    const top = ridge(x, width_, layer * 7.3 + 2, 112 + layer * 30, 170 - layer * 16);
    if (y < top) continue;
    const slope = ridge(x + 8, width_, layer * 7.3 + 2, 112 + layer * 30, 170 - layer * 16) - top;
    const depth = y - top;
    const rock = clouds(x / 34 + layer * 9, (y - top * 0.6) / 22, 3) - 0.44;
    light =
      0.42 - layer * 0.09 + smooth(slope, -1, 7) * 0.36 + rock * 0.55 + 0.16 * Math.exp(-depth / 7);
  }
  return light;
};

/** Waves that get longer towards the viewer, with a path of light under the sun. */
function water(x: number, y: number, horizon: number, lightX: number, seconds: number) {
  const near = (y - horizon) / 130;
  const size = 6 + near * 60;
  const swell = noise(x / size + seconds * 0.35, 40 / (near + 0.09) + seconds * 0.5);
  const chop = noise(x / (size * 0.4) - seconds * 0.5, 90 / (near + 0.09) + seconds * 0.8);
  const waves = swell * 0.65 + chop * 0.35;
  const path = Math.exp(-(((x - lightX) / (34 + near * 150)) ** 2));
  return 0.1 + smooth(waves, 0.45, 0.85) * 0.34 + path * smooth(waves, 0.36, 0.62) * 0.75;
}

const sea: Scene = (x, y, width, seconds) => {
  const horizon = 118;
  const sunX = width * 0.77;
  if (y < horizon) {
    const distance = Math.hypot(x - sunX, y - horizon + 8);
    if (distance < 44) {
      // Thin bars of haze across the setting sun
      const bar = y > horizon - 26 && Math.floor(y / 4) % 3 === 0;
      return bar ? 0.45 : 1;
    }
    const streaks = smooth(clouds(x / 340 + seconds * 0.012, y / 20 + 2), 0.44, 0.66);
    const glow = 0.62 * Math.exp(-distance / 190);
    return 0.12 + glow + streaks * (0.12 + glow * 0.5);
  }
  return water(x, y, horizon, sunX, seconds);
};

const rain: Scene = (x, y, _width, seconds) => {
  const storm = 0.06 + litClouds(x, y * 0.9, seconds * 1.6, 0.3) * 0.72 * (1 - smooth(y, 90, 190));
  // Two sheets of slanted drops, the near one longer and faster
  let drops = 0;
  for (let sheet = 0; sheet < 2; sheet++) {
    const column = Math.floor((x + y * 0.3) / 4) + sheet * 91;
    const speed = 150 + sheet * 130 + random(column, 5) * 60;
    const fall = (y - seconds * speed + random(column, 9) * 900) / (90 + sheet * 50);
    const along = fall - Math.floor(fall);
    if (random(column, Math.floor(fall)) > 0.72 && along < 0.16 + sheet * 0.1) {
      drops = 0.3 + sheet * 0.28;
    }
  }
  return storm + drops * smooth(y, 40, 120);
};

const aurora: Scene = (x, y, _width, seconds) => {
  let light = 0.07 + stars(x, y, seconds);
  for (let curtain = 0; curtain < 3; curtain++) {
    const fold = clouds(x / (260 + curtain * 90) + curtain * 5 + seconds * 0.03, seconds * 0.02, 3);
    const hem = 40 + curtain * 34 + fold * 130;
    const rays = 0.45 + 0.55 * noise(x / 11 + fold * 26 + seconds * 0.25, curtain * 8);
    const above = hem - y;
    if (above < 0) light += rays * 0.55 * Math.exp(above / 9);
    else light += rays * (0.75 - curtain * 0.12) * Math.exp(-above / (42 + fold * 60));
  }
  const top = ridge(x, 260, 4, 218, 130);
  return y > top ? 0.04 + 0.1 * Math.exp((top - y) / 5) : light;
};

const pyramids: Scene = (x, y, width, seconds) => {
  const ground = 186;
  const sunX = width * 0.6;
  const sun = Math.hypot(x - sunX, y - 104);
  let light = 0.1 + 0.55 * Math.exp(-sun / 160) + stars(x, y, seconds) * smooth(sun, 160, 320);
  light += litClouds(x, y * 1.8, seconds, 0.52) * 0.25;
  if (sun < 30) light = 1;
  // Center, height and half-width in px, back to front
  for (const [at, tall, half] of [
    [0.95, 66, 78],
    [0.86, 112, 134],
    [0.72, 90, 106],
  ]) {
    const dx = x - width * at;
    const rise = tall * (1 - Math.abs(dx) / half);
    if (rise <= 0 || y < ground - rise) continue;
    // The edge between the faces leans, so each one is a solid and not a triangle
    const lit = dx < (y - ground + tall) * 0.22;
    const course = Math.floor(y / 4) % 2 === 0 ? 0.05 : 0;
    const worn = (clouds(x / 16, y / 7, 3) - 0.44) * 0.3;
    light = (lit ? 0.74 : 0.36) + course + worn;
  }
  for (let layer = 0; layer < 3; layer++) {
    const top = ridge(x, 420 - layer * 70, layer * 4.1 + 1, 192 + layer * 26, 60);
    if (y < top) continue;
    const ripples = noise(x / 46 + layer * 3, (y - top) / 5) * 0.16;
    light = 0.36 - layer * 0.09 + ripples + 0.24 * Math.exp((top - y) / 8);
  }
  return light;
};

const city: Scene = (x, y, width, seconds) => {
  const moonGap = Math.hypot(x - width * 0.9, y - 52);
  let light = 0.08 + stars(x, y, seconds) + 0.5 * smooth(y, 30, 170);
  light += 0.25 * Math.exp(-moonGap / 60);
  if (moonGap < 20) light = Math.hypot(x - width * 0.9 + 9, y - 47) < 17 ? 0.2 : 0.95;
  for (let layer = 0; layer < 3; layer++) {
    const block = 44 + layer * 16;
    const id = Math.floor(x / block) + layer * 57;
    const inside = x - Math.floor(x / block) * block;
    // Taller towards the right, away from the page title
    const tall = (40 + random(id, 3) * 110) * (0.45 + (x / width) * 0.75) - layer * 20;
    const top = 200 - tall;
    const mast = random(id, 8) > 0.6 && Math.abs(inside - block / 2) < 3 && y > top - 24;
    if (mast && y < top) light = y < top - 18 && Math.floor(seconds + id) % 2 ? 1 : 0.3;
    if (y < top || inside > block - 5) continue;
    const column = Math.floor(x / 4);
    const row = Math.floor(y / 4);
    const wall = 0.2 - layer * 0.08;
    const lit =
      column % 2 === 0 &&
      row % 3 !== 0 &&
      y > top + 6 &&
      random(
        column + layer * 31,
        Math.floor(row / 3) * 7 + Math.floor(seconds / 9 + column * 0.37),
      ) > 0.66;
    light = lit ? 0.8 + layer * 0.1 : wall;
  }
  return light;
};

const planet: Scene = (x, y, width, seconds) => {
  const dx = x - width * 0.82;
  const dy = y - 90;
  // Tilted so the rings run from the lower left to the upper right
  const along = dx * 0.93 - dy * 0.36;
  const across = dx * 0.36 + dy * 0.93;
  const distance = Math.hypot(dx, dy);
  const ring = Math.hypot(along, across / 0.21);
  const dust = smooth(clouds(x / 260 + seconds * 0.01, y / 120 + 3), 0.42, 0.7);
  let light = 0.06 + dust * 0.26 + stars(x, y, seconds) + stars(x + 531, y + 77, seconds * 0.6);
  if (distance < 50) {
    const bands = noise(across / 6 + noise(along / 30 + seconds * 0.08, across / 9), 4);
    const day = 1 - smooth((along * 0.7 + across * 0.7) / 50, -0.35, 0.85) * 0.85;
    light = (0.55 + bands * 0.45) * day;
    // The rings' shadow on the ball
    if (across > -12 && across < -3) light *= 0.5;
  }
  if (ring > 68 && ring < 116 && (distance >= 50 || across > 0)) {
    const groove = noise(ring / 4, 7);
    if (ring < 92 || ring > 97) light = 0.35 + groove * 0.55;
  }
  return light;
};

const pines: Scene = (x, y, width, seconds) => {
  const moonGap = Math.hypot(x - width * 0.8, y - 60);
  let light = 0.12 + stars(x, y, seconds) + 0.5 * Math.exp(-Math.max(0, moonGap - 26) / 70);
  if (moonGap < 26) light = 0.95 - smooth(clouds(x / 14, y / 14, 3), 0.45, 0.6) * 0.25;
  for (let layer = 0; layer < 4; layer++) {
    const spacing = 26 + layer * 15;
    const ground = 150 + layer * 32 + clouds(x / 200 + layer * 7, 2, 2) * 26;
    const haze = 0.5 - layer * 0.13;
    if (y > ground) light = haze;
    for (let next = -1; next <= 1; next++) {
      const id = Math.floor(x / spacing) + next;
      const center = (id + 0.3 + random(id, layer * 13) * 0.4) * spacing;
      const height = (34 + layer * 17) * (0.7 + random(id, layer + 40) * 0.8);
      const down = y - (ground + 8 - height);
      if (down < 0) continue;
      // Branches come in tiers that widen, then pull back in
      const tier = 9 + layer * 3;
      const half = down * 0.24 + ((down % tier) / tier) * (3 + layer * 1.6);
      const gap = x - center;
      if (Math.abs(gap) > half) continue;
      const snow = down % tier < 4 && gap > -half * 0.3 ? 0.24 : 0;
      light = haze - 0.1 + snow + (gap > 0 ? 0.05 : 0);
    }
    // Mist lies between the rows
    light += smooth(clouds(x / 180 + layer * 5 + seconds * 0.02, y / 30), 0.45, 0.7) * 0.14;
  }
  const flake = random(
    Math.floor((x + Math.sin(seconds + y / 40) * 6) / 4) + 300,
    Math.floor((y - seconds * 22) / 4),
  );
  return flake > 0.992 ? 0.9 : light;
};

const nile: Scene = (x, y, width, seconds) => {
  const shore = 142;
  const sunX = width * 0.88;
  const sun = Math.hypot(x - sunX, y - shore + 34);
  let light = 0.12 + 0.6 * Math.exp(-sun / 170);
  if (y < shore) light += litClouds(x, y * 1.7, seconds, 0.5) * 0.3;
  if (sun < 26) light = 1;
  const bank = shore - 6 - (shore - ridge(x, 120, 4, shore - 6, 48)) * smooth(x / width, 0.1, 0.5);
  if (y > bank) light = 0.26 + noise(x / 12, y / 5) * 0.12;
  // Date palms along the far bank
  const id = Math.floor(x / 58);
  if (random(id, 21) > 0.35) {
    const height = 22 + random(id, 22) * 26;
    const top = bank - height + 12;
    const dx = x - (id + 0.5) * 58 - (y - bank) * 0.08;
    const droop = y - top - (dx * dx) / 26;
    if (Math.abs(dx) < 2 && y > top && y < bank + 4) light = 0.1;
    if (Math.abs(dx) < 15 && droop > -5 && droop < 2 + Math.abs(dx) * 0.2) light = 0.08;
  }
  if (y > shore) light = water(x, y, shore, sunX, seconds);
  // Feluccas: a leaning triangular sail over a low hull
  for (const [at, size, line, speed] of [
    [0.62, 0.62, 156, 3],
    [0.76, 1, 178, 5],
  ]) {
    const travel = width * 0.5;
    const shift = (width * at - width * 0.48 + seconds * speed) % travel;
    const dx = (x - width * 0.48 - shift) / size;
    const up = (line - y) / size;
    if (up > 6 && up < 92) {
      const rise = (up - 6) / 86;
      const left = -26 + rise * 48;
      const right = 32 - rise * 10;
      if (dx > left && dx < right) {
        light =
          0.92 - smooth((dx - left) / (right - left), 0.2, 1) * 0.4 + noise(dx / 5, up / 20) * 0.08;
      }
    }
    if (up > -3 && up <= 6 && Math.abs(dx) < 34 + up * 1.4) light = up > 3 ? 0.5 : 0.08;
    if (up < -3 && up > -40 && Math.abs(dx + noise(seconds * 2, y / 4) * 8) < 24 + up * 0.5) {
      light = Math.max(light, 0.3 + noise(x / 9 + seconds, y / 3) * 0.35);
    }
  }
  return light;
};

const volcano: Scene = (x, y, width, seconds) => {
  const center = width * 0.8;
  const top = 78;
  const dx = x - center;
  const crater = Math.hypot(dx, (y - top) * 1.2);
  let light = 0.08 + stars(x, y, seconds) + 0.6 * Math.exp(-crater / 60);
  // Smoke leans left as it rises and catches the glow from below
  const climb = top - y;
  const plume = dx + climb * 1.1;
  const puffs = clouds(plume / 46 + 9, y / 34 + seconds * 0.35);
  const smoke = smooth(puffs - Math.abs(plume) / (90 + climb * 2.4), 0.12, 0.34);
  if (climb > -6) light += smoke * (0.2 + 0.6 * Math.exp(-climb / 34));
  const spark = random(Math.floor(x / 4) + 77, Math.floor(y / 4 + seconds * 9));
  if (climb > 0 && climb < 74 && Math.abs(dx) < 10 + climb * 0.7 && spark > 0.965) light = 1;

  const far = ridge(x, 260, 5, 196, 90);
  if (y > far) light = 0.2 + 0.14 * Math.exp((far - y) / 8);
  const slope = 20 + (y - top) * 1.25 + (clouds(x / 30, y / 26, 3) - 0.45) * 26;
  if (y > top && Math.abs(dx) < slope) {
    const rock = clouds(dx / 20 + 3, y / 14, 4) - 0.45;
    light = (dx < 0 ? 0.52 : 0.32) + rock * 0.7 + 0.35 * Math.exp((top - y) / 12);
    for (const [bend, reach] of [
      [-0.55, 110],
      [0.1, 150],
      [0.62, 80],
    ]) {
      const middle = (y - top) * bend + (noise(y / 17, bend * 9 + 4) - 0.5) * 22;
      const gap = Math.abs(dx - middle);
      const cooling = 1 - (y - top) / reach;
      if (cooling <= 0) continue;
      const flow = 0.75 + noise(bend * 5, y / 9 - seconds * 1.6) * 0.4;
      if (gap < 4 + cooling * 3) light = Math.max(light, flow * (0.55 + cooling * 0.45));
      else light += 0.25 * cooling * Math.exp(-gap / 12);
    }
  }
  return light;
};

const lighthouse: Scene = (x, y, width, seconds) => {
  const tower = width * 0.82;
  const lampY = 62;
  const horizon = 168;
  const dx = x - tower;
  let light =
    y > horizon
      ? water(x, y, horizon, tower - 60, seconds) * 0.6
      : 0.07 + stars(x, y, seconds) + litClouds(x, y * 1.2, seconds, 0.5) * 0.22;
  // The lamp turns, so its beam swings from one side to the other
  const swing = Math.cos(seconds * 0.55 + 2.6);
  if (dx * swing > 0) {
    const reach = Math.abs(dx);
    const spread = 5 + reach * 0.13;
    light +=
      Math.abs(swing) ** 1.5 *
      0.8 *
      Math.exp(-(((y - lampY) / spread) ** 2)) *
      Math.exp(-reach / 520);
  }
  light += 0.7 * Math.exp(-Math.hypot(dx, y - lampY) / 13);
  const cliff = 146 + (clouds(x / 34, 3, 4) - 0.45) * 26 + smooth(-dx, 40, 120) * 90;
  if (y > cliff && dx > -130) {
    light = 0.16 + (clouds(x / 14, y / 18, 3) - 0.4) * 0.5 + 0.3 * Math.exp((cliff - y) / 5);
  }
  const half = 9 + (y - lampY) * 0.075;
  if (y > lampY + 8 && y < cliff + 4 && Math.abs(dx) < half) {
    const stripe = Math.floor((y - lampY) / 16) % 2 === 0;
    light = (stripe ? 0.8 : 0.34) * (dx < 0 ? 1 : 0.6);
  }
  if (Math.abs(y - lampY - 6) < 3 && Math.abs(dx) < 14) light = 0.5;
  if (Math.abs(y - lampY) < 7 && Math.abs(dx) < 7) light = 1;
  if (y < lampY - 6 && y > lampY - 18 && Math.abs(dx) < y - lampY + 19) light = 0.4;
  return light;
};

/** The first banner of every visit: plain grey clouds, drawn as spaced dots. */
export const greyClouds: Scene = (x, y, _width, seconds) => {
  const warp = clouds(x / 420 + 3 + seconds * 0.012, y / 150 + seconds * 0.02, 5);
  const density = clouds(x / 300 + warp * 1.8 + seconds * 0.04, y / 95 + warp, 5);
  return Math.max(0, (density - 0.36) * 4.2);
};

/** Every scene with the colors that suit it, dark to bright. */
export const SCENES: { scene: Scene; birds?: boolean; palettes: string[][] }[] = [
  {
    scene: cloudBank,
    birds: true,
    palettes: [
      ["#272727", "#3d3d3d", "#626262", "#8f8f8f"],
      ["#20272f", "#2e3d4c", "#47637c", "#7397b3"],
      ["#2b2229", "#4a3441", "#7d5061", "#bd7f83"],
    ],
  },
  {
    scene: moon,
    palettes: [
      ["#242424", "#3a3a3a", "#6a6a6a", "#c4c4c4"],
      ["#1f2433", "#303a58", "#566790", "#b9c6e2"],
    ],
  },
  {
    scene: mountains,
    birds: true,
    palettes: [
      ["#262626", "#3c3c3c", "#606060", "#a8a8a8"],
      ["#2c211f", "#533328", "#935238", "#e09a5a"],
      ["#1f2a2b", "#2c4748", "#4a7672", "#9cc4ae"],
    ],
  },
  {
    scene: sea,
    birds: true,
    palettes: [
      ["#252525", "#3b3b3b", "#666666", "#bdbdbd"],
      ["#2b2027", "#5a2f3d", "#a54d4b", "#f0a261"],
      ["#1d2831", "#27475a", "#3d7c93", "#a0d5d6"],
    ],
  },
  {
    scene: rain,
    palettes: [
      ["#252525", "#393939", "#5a5a5a", "#8c8c8c"],
      ["#1f2730", "#2d3e50", "#486581", "#7f9fba"],
    ],
  },
  {
    scene: aurora,
    palettes: [
      ["#1c2925", "#22493d", "#2f8265", "#83d6a4"],
      ["#231f30", "#3f3263", "#7050a6", "#bf93e0"],
    ],
  },
  {
    scene: pyramids,
    palettes: [
      ["#262626", "#3e3e3e", "#686868", "#b4b4b4"],
      ["#2a241c", "#4d3d27", "#8a6a38", "#dcb161"],
      ["#291f2b", "#4c3149", "#8e4f61", "#e8976d"],
    ],
  },
  {
    scene: city,
    palettes: [
      ["#23262f", "#363c50", "#5d6078", "#f3cf87"],
      ["#271f33", "#432f58", "#7a4a7e", "#f3a6b4"],
    ],
  },
  {
    scene: planet,
    palettes: [
      ["#241f2e", "#443352", "#8a5a78", "#f0b48c"],
      ["#1f2530", "#30435e", "#5a7fa4", "#cfe3ee"],
    ],
  },
  {
    scene: pines,
    palettes: [
      ["#1f2829", "#2f4544", "#577d76", "#d5e8da"],
      ["#20252f", "#333f55", "#61779a", "#dbe6f3"],
    ],
  },
  {
    scene: nile,
    palettes: [
      ["#2b221e", "#573a2c", "#a9653c", "#f6bd6c"],
      ["#291f2a", "#543349", "#a55468", "#f5ab83"],
    ],
  },
  {
    scene: volcano,
    palettes: [
      ["#272121", "#4b2c28", "#a8402a", "#ffa84a"],
      ["#26202a", "#472b45", "#a03a5e", "#ff9a76"],
    ],
  },
  {
    scene: lighthouse,
    palettes: [
      ["#1f2630", "#2f4258", "#5b7a92", "#f4e3ae"],
      ["#252525", "#3a3a3a", "#686868", "#d8d8d8"],
    ],
  },
];
