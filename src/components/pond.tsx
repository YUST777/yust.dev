import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type PointerEvent } from "react";

/**
 * The pond: a pixel scene drawn on a tiny canvas and scaled up by CELL.
 * The sky follows the real time in Damietta, every duck is a project, and clicking the water feeds them.
 */
type Rgb = [number, number, number];
type Mood = "night" | "dawn" | "day" | "dusk";
type Duck = { x: number; y: number; dir: 1 | -1; hop: number; name: string; slug: string };

const CELL = 4;
const ROWS = 102;
const HORIZON = 62;
const WATERLINE = HORIZON + 6;
const BG: Rgb = [12, 12, 12];
const MOODS: Mood[] = ["dawn", "day", "dusk", "night"];

const PALETTE: Record<
  Mood,
  { sky: Rgb[]; water: Rgb; glint: Rgb; land: Rgb; orb: Rgb; orbAt: number }
> = {
  night: {
    sky: [BG, [15, 22, 40], [24, 40, 74]],
    water: [22, 38, 70],
    glint: [126, 160, 220],
    land: [9, 13, 22],
    orb: [226, 234, 250],
    orbAt: 0.78,
  },
  dawn: {
    sky: [
      [24, 34, 72],
      [104, 96, 150],
      [226, 168, 178],
    ],
    water: [84, 84, 138],
    glint: [250, 214, 214],
    land: [26, 28, 52],
    orb: [255, 232, 214],
    orbAt: 0.2,
  },
  day: {
    sky: [
      [24, 82, 168],
      [62, 132, 220],
      [168, 210, 250],
    ],
    water: [38, 102, 190],
    glint: [214, 236, 255],
    land: [18, 52, 70],
    orb: [255, 250, 224],
    orbAt: 0.72,
  },
  dusk: {
    sky: [
      [20, 22, 56],
      [88, 58, 122],
      [214, 122, 142],
    ],
    water: [62, 48, 104],
    glint: [246, 178, 186],
    land: [18, 16, 36],
    orb: [255, 206, 190],
    orbAt: 0.84,
  },
};

const LETTERS: Record<string, string[]> = {
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
};

// w white, s shade, k eye, o beak
const DUCK = [
  ".......www..",
  "......wwwkw.",
  "......wwwwoo",
  "......wwwoo.",
  "w.....www...",
  "wwwwwwwwww..",
  "wwwssswwwww.",
  ".wwwsssswww.",
  "..wwwwwwww..",
];
const DUCK_COLORS: Record<string, Rgb> = {
  w: [250, 250, 247],
  s: [206, 214, 226],
  k: [20, 20, 24],
  o: [245, 158, 66],
};
const DUCK_W = DUCK[0].length;
const DUCK_H = DUCK.length;

const PALM = [
  "..##.##..",
  ".#..#..#.",
  "#..###..#",
  "...#.#...",
  "....#....",
  "....#....",
  "....#....",
  "...#.....",
  "...#.....",
  "...#.....",
];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

function damiettaHour() {
  const [h, m] = new Date()
    .toLocaleTimeString("en-GB", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" })
    .split(":")
    .map(Number);
  return h + m / 60;
}

function moodAt(hour: number): Mood {
  if (hour >= 5 && hour < 7.5) return "dawn";
  if (hour >= 7.5 && hour < 16) return "day";
  if (hour >= 16 && hour < 18.5) return "dusk";
  return "night";
}

export function Pond({ projects }: { projects: { name: string; slug: string }[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ducksRef = useRef<Duck[]>([]);
  const breadRef = useRef<{ x: number; y: number; ttl: number }[]>([]);
  const [mood, setMood] = useState<Mood | null>(null);
  const [clock, setClock] = useState("");
  const [hover, setHover] = useState<{ x: number; y: number; name: string } | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setMood(moodAt(damiettaHour()));
    const tick = () =>
      setClock(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Africa/Cairo",
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    tick();
    const timer = setInterval(tick, 20_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context || !mood) return;

    const palette = PALETTE[mood];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let image: ImageData;
    let frame = 0;
    let raf = 0;
    let last = 0;
    let visible = true;

    const put = (x: number, y: number, c: Rgb) => {
      x = Math.round(x);
      y = Math.round(y);
      if (x < 0 || x >= width || y < 0 || y >= ROWS) return;
      const i = (y * width + x) * 4;
      image.data[i] = c[0];
      image.data[i + 1] = c[1];
      image.data[i + 2] = c[2];
      image.data[i + 3] = 255;
    };

    const resize = () => {
      const next = Math.ceil(canvas.clientWidth / CELL);
      if (!next || next === width) return;
      width = next;
      canvas.width = width;
      canvas.height = ROWS;
      image = context.createImageData(width, ROWS);
      const flock = projects.slice(0, width < 110 ? 4 : projects.length);
      if (ducksRef.current.length !== flock.length) {
        ducksRef.current = flock.map((project, i) => ({
          name: project.name,
          slug: project.slug,
          x: 3 + (i * (width - DUCK_W - 6)) / (flock.length - 1),
          y: WATERLINE + 5 + ((i * 7) % 17),
          dir: i % 2 ? -1 : 1,
          hop: 0,
        }));
      }
      draw();
    };

    const moveDucks = () => {
      const bread = breadRef.current;
      for (const duck of ducksRef.current) {
        if (duck.hop > 0) duck.hop--;
        const centre = duck.x + DUCK_W / 2;
        let target: (typeof bread)[number] | undefined;
        let best = 70;
        for (const crumb of bread) {
          const distance = Math.hypot(crumb.x - centre, crumb.y - duck.y - DUCK_H);
          if (distance < best) {
            best = distance;
            target = crumb;
          }
        }
        if (target) {
          const beak = duck.x + (duck.dir === 1 ? DUCK_W : 0);
          duck.dir = target.x > centre ? 1 : -1;
          duck.x += Math.sign(target.x - beak) * 0.8;
          duck.y += Math.sign(target.y - duck.y - DUCK_H + 2) * 0.4;
          if (Math.abs(target.x - beak) < 3 && Math.abs(target.y - duck.y - DUCK_H + 2) < 3) {
            bread.splice(bread.indexOf(target), 1);
            duck.hop = 6;
          }
        } else {
          duck.x += duck.dir * 0.14;
        }
        if (duck.x < 2) duck.dir = 1;
        if (duck.x > width - DUCK_W - 2) duck.dir = -1;
        duck.y = Math.min(Math.max(duck.y, WATERLINE + 1), ROWS - DUCK_H - 9);
      }
      for (const crumb of bread) crumb.ttl--;
      breadRef.current = bread.filter((crumb) => crumb.ttl > 0);
    };

    const draw = () => {
      const t = frame * 0.09;
      const orbX = Math.round(width * palette.orbAt);

      // sky
      for (let y = 0; y < HORIZON; y++) {
        for (let x = 0; x < width; x++) {
          const level = Math.min(
            9,
            Math.floor((y / HORIZON) * 9 + BAYER[(y % 4) * 4 + (x % 4)] / 16),
          );
          const p = (level / 9) * (palette.sky.length - 1);
          const i = Math.min(palette.sky.length - 2, Math.floor(p));
          put(x, y, mix(palette.sky[i], palette.sky[i + 1], p - i));
          if (mood === "night" && y < HORIZON - 12 && (x * 73 + y * 151 + x * y * 7) % 331 === 0) {
            put(x, y, (x + Math.floor(t * 2)) % 9 ? [150, 164, 196] : [240, 244, 255]);
          }
        }
      }

      // sun or moon
      for (let y = -6; y <= 6; y++)
        for (let x = -6; x <= 6; x++)
          if (x * x + y * y <= 38 && !(mood === "night" && (x + 3) ** 2 + (y + 2) ** 2 <= 26))
            put(orbX + x, 34 + y, palette.orb);

      // far bank with palms
      for (let x = 0; x < width; x++) {
        const rise = 1 + Math.round(Math.abs(Math.sin(x * 0.045) + Math.sin(x * 0.013 + 2)) * 1.4);
        for (let y = HORIZON - rise; y < HORIZON; y++) put(x, y, palette.land);
      }
      for (const at of [0.06, 0.11, 0.62, 0.93]) {
        const left = Math.round(width * at);
        PALM.forEach((row, y) =>
          [...row].forEach((pixel, x) => {
            if (pixel === "#") put(left + x, HORIZON - PALM.length - 1 + y, palette.land);
          }),
        );
      }

      // water, dithering down into the page background
      for (let y = HORIZON; y < ROWS; y++) {
        const depth = (y - HORIZON) / (ROWS - HORIZON);
        for (let x = 0; x < width; x++) {
          const bayer = BAYER[(y % 4) * 4 + (x % 4)] / 16;
          const wave = Math.sin(x * 0.11 + t + y * 0.9) * 0.05;
          const level = Math.min(6, Math.max(0, Math.floor((depth * 1.12 + wave) * 6 + bayer)));
          put(x, y, mix(palette.water, BG, level / 6));
          const ripple = Math.sin(x * 0.23 - t * 0.7 + y * 2.1) + Math.sin(x * 0.07 + t * 0.4 + y);
          const nearOrb = Math.abs(x - orbX) < 7 - depth * 3;
          if (ripple > (nearOrb ? 0.5 : 1.86) && depth < 0.72) put(x, y, palette.glint);
        }
      }

      // name standing in the water, with its reflection
      const scale = width < 110 ? 3 : 5;
      const word = [..."YUST"];
      const wordWidth = word.length * 5 * scale + (word.length - 1) * 2 * scale;
      const left = Math.round((width - wordWidth) / 2);
      const height = 7 * scale;
      word.forEach((letter, index) => {
        const originX = left + index * 7 * scale;
        for (let y = 0; y < height; y++) {
          for (let x = 0; x < 5 * scale; x++) {
            if (LETTERS[letter][Math.floor(y / scale)][Math.floor(x / scale)] !== "#") continue;
            put(originX + x, WATERLINE - height + y, [250, 250, 250]);
            const mirror = WATERLINE + (height - 1 - y) * 0.7;
            const sway = Math.round(Math.sin(mirror * 0.8 + t) * 1.4);
            const fade = (height - 1 - y) / height;
            if (BAYER[(Math.round(mirror) % 4) * 4 + (x % 4)] / 16 > fade + 0.25)
              put(originX + x + sway, mirror, mix(palette.water, [250, 250, 250], 0.55));
          }
        }
      });

      for (const crumb of breadRef.current) {
        put(crumb.x, crumb.y, [240, 214, 160]);
        put(crumb.x + 1, crumb.y, [222, 190, 132]);
        const ring = (70 - (crumb.ttl % 70)) / 12;
        if (ring < 4) {
          put(crumb.x - ring * 2, crumb.y, palette.glint);
          put(crumb.x + ring * 2, crumb.y, palette.glint);
        }
      }

      for (const duck of [...ducksRef.current].sort((a, b) => a.y - b.y)) {
        const bob = duck.hop > 3 ? -2 : Math.sin(t * 1.3 + duck.x) > 0.4 ? -1 : 0;
        DUCK.forEach((row, y) =>
          [...row].forEach((pixel, x) => {
            if (pixel === ".") return;
            put(
              duck.x + (duck.dir === 1 ? x : DUCK_W - 1 - x),
              duck.y + y + bob,
              DUCK_COLORS[pixel],
            );
          }),
        );
        for (let i = 0; i < 4; i++) {
          const wake = duck.dir === 1 ? duck.x - 2 - i * 2 : duck.x + DUCK_W + 1 + i * 2;
          if ((i + Math.floor(t * 2)) % 3) put(wake, duck.y + DUCK_H - 1, palette.glint);
        }
      }

      context.putImageData(image, 0, 0);
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // with reduced motion the pond only moves while there is bread to swim to
      if (!visible || now - last < 66 || (still && !breadRef.current.length)) return;
      last = now;
      frame++;
      moveDucks();
      draw();
    };

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    viewObserver.observe(canvas);
    resize();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      sizeObserver.disconnect();
      viewObserver.disconnect();
    };
  }, [mood, projects]);

  const locate = (event: PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / CELL;
    const y = (event.clientY - box.top) / CELL;
    const duck = ducksRef.current.find(
      (d) => x >= d.x - 2 && x <= d.x + DUCK_W + 2 && y >= d.y - 2 && y <= d.y + DUCK_H + 2,
    );
    return { x, y, duck };
  };

  return (
    <div className="relative w-full select-none">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="A pixel pond in Damietta with the name YUST standing in the water and ducks swimming around it"
        className="block w-full [image-rendering:pixelated]"
        style={{ height: ROWS * CELL, cursor: hover ? "pointer" : "default" }}
        onPointerMove={(event) => {
          const { duck } = locate(event);
          setHover(duck ? { x: duck.x * CELL, y: duck.y * CELL, name: duck.name } : null);
        }}
        onPointerLeave={() => setHover(null)}
        onClick={(event) => {
          const { x, y, duck } = locate(event as unknown as PointerEvent<HTMLCanvasElement>);
          if (duck) {
            void navigate({ to: "/projects/$projectId", params: { projectId: duck.slug } });
          } else if (y > HORIZON) {
            breadRef.current = [
              ...breadRef.current.slice(-11),
              { x: Math.round(x), y: Math.min(Math.round(y), ROWS - 12), ttl: 280 },
            ];
          }
        }}
      />
      {hover && (
        <span
          className="pointer-events-none absolute rounded-md bg-white px-2 py-0.5 text-xs font-medium text-black"
          style={{
            left: hover.x + (DUCK_W * CELL) / 2,
            top: hover.y - 10,
            transform: "translate(-50%, -100%)",
          }}
        >
          {hover.name}
        </span>
      )}
      <div className="page flex justify-between gap-6 text-[13px] text-zinc-400">
        <span>Each duck is a project. Click the water to feed them.</span>
        {clock && mood && (
          <button
            type="button"
            title="Change the time of day"
            onClick={() => setMood(MOODS[(MOODS.indexOf(mood) + 1) % MOODS.length])}
            className="shrink-0 self-start transition-colors hover:text-white"
          >
            {clock} in Damietta
          </button>
        )}
      </div>
    </div>
  );
}
