import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/reduced-motion";
import { BAYER, SCENES, TONES, buildTones, greyClouds, type Scene } from "./sky-scenes";

const GREY_DOTS = ["#252525", "#323232", "#474747", "#646464"];
const PIXEL = 4;
const FRAME_MS = 1000 / 10;
const GOOSE_FRAMES = [
  ["1...1", ".1.1.", "..1.."],
  [".....", "11.11", "..1.."],
  ["..1..", ".1.1.", "1...1"],
  [".....", "11.11", "..1.."],
];
const FLOCK = [
  [0, 0],
  [1, -1],
  [1, 1],
  [2, -2],
  [2, 2],
];

type Look = "grey" | { scene: Scene; birds?: boolean; tones: Uint32Array };

const VISIT_KEY = "sky-visit";
const SCENES_PER_VISIT = 4;
let look: Look | undefined;
// Kept between pages, so the sky carries on instead of jumping back to its start
let seconds = 0;

/** A visit opens on the grey clouds, then each refresh moves on through a few random scenes. */
function getLook(): Look {
  if (look) return look;
  let visit = { step: 0, picks: [] as number[] };
  try {
    visit = JSON.parse(sessionStorage.getItem(VISIT_KEY) ?? "null") ?? visit;
  } catch {
    // Storage can be blocked; every load is a first one then
  }
  if (visit.picks.length !== SCENES_PER_VISIT) {
    const deck = SCENES.map((_, index) => ({ index, sort: Math.random() }));
    deck.sort((a, b) => a.sort - b.sort);
    visit = { step: 0, picks: deck.slice(0, SCENES_PER_VISIT).map(({ index }) => index) };
  }
  const step = visit.step % (SCENES_PER_VISIT + 1);
  try {
    sessionStorage.setItem(VISIT_KEY, JSON.stringify({ ...visit, step: step + 1 }));
  } catch {
    // Same as above
  }
  if (step === 0) {
    look = "grey";
    return look;
  }
  const { scene, birds, palettes } = SCENES[visit.picks[step - 1] % SCENES.length];
  look = { scene, birds, tones: buildTones(palettes[Math.floor(Math.random() * palettes.length)]) };
  return look;
}

function resizeTo(canvas: HTMLCanvasElement, width: number, height: number) {
  if (canvas.width === width && canvas.height === height) return;
  canvas.width = width;
  canvas.height = height;
}

/** `unit` is one flock pixel in canvas pixels. */
function drawFlock(
  ctx: CanvasRenderingContext2D,
  unit: number,
  scale: number,
  flockTop: number,
  seconds: number,
) {
  const flockWidth = 21 * unit;
  const lap = ctx.canvas.width + flockWidth;
  const start = ctx.canvas.width * 0.68 + flockWidth;
  const flown = (((start - (seconds * 22) / scale) % lap) + lap) % lap;
  const flockX = Math.round((flown - flockWidth) / unit) * unit;
  const flockY = Math.round(flockTop / scale);
  ctx.fillStyle = "#f5f5f5";
  FLOCK.forEach(([dx, dy], index) => {
    const goose = GOOSE_FRAMES[Math.floor(seconds * 5 + index * 0.8) % GOOSE_FRAMES.length];
    goose.forEach((line, y) =>
      line.split("").forEach((mark, x) => {
        if (mark !== "1") return;
        ctx.fillRect(flockX + (dx * 7 + x) * unit, flockY + (dy * 4 + y) * unit, unit, unit);
      }),
    );
  });
}

function drawGreyClouds(ctx: CanvasRenderingContext2D, seconds: number, isMobile: boolean) {
  const { clientWidth: width, clientHeight } = ctx.canvas;
  resizeTo(ctx.canvas, width, clientHeight);
  ctx.clearRect(0, 0, width, clientHeight);
  const height = clientHeight * 0.78;
  const cell = isMobile ? 5 : 6;
  for (let row = 0; row * cell < height; row++) {
    const y = row * cell;
    const fade = (1 - y / height) ** 0.8 * 3.4;
    for (let column = 0; column * cell < width; column++) {
      const x = column * cell;
      const light = greyClouds(x, y, width, seconds) * fade;
      const threshold = BAYER[((row & 3) << 3) + (column & 3)];
      const shade = Math.min(GREY_DOTS.length, Math.floor(light + threshold));
      if (shade === 0) continue;
      ctx.fillStyle = GREY_DOTS[shade - 1];
      ctx.fillRect(x, y, cell - 2, cell - 2);
    }
  }
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  { scene, tones }: Exclude<Look, "grey">,
  seconds: number,
  pixel: number,
) {
  const { clientWidth, clientHeight } = ctx.canvas;
  // One canvas pixel per art pixel; CSS scales it up with hard edges
  const columns = Math.ceil(clientWidth / pixel);
  const rows = Math.ceil(clientHeight / pixel);
  resizeTo(ctx.canvas, columns, rows);
  // Scenes are laid out in steps of 4. Phones see them smaller and higher up, off the text
  const lift = pixel < PIXEL ? 36 : 0;
  const image = ctx.createImageData(columns, rows);
  const pixels = new Uint32Array(image.data.buffer);
  for (let row = 0; row < rows; row++) {
    const down = row / rows;
    // Dimmer behind the page title, then gone before the content starts
    const fade = (1 - 0.45 * Math.min(1, down / 0.55)) * Math.min(1, (1 - down) / 0.4);
    for (let column = 0; column < columns; column++) {
      const light = scene(column * PIXEL, row * PIXEL + lift, columns * PIXEL, seconds);
      const threshold = BAYER[((row & 7) << 3) + (column & 7)];
      const tone = Math.floor(Math.min(1, light) * fade * (TONES - 1) + threshold);
      if (tone > 0) pixels[row * columns + column] = tones[Math.min(TONES - 1, tone)];
    }
  }
  ctx.putImageData(image, 0, 0);
}

function drawSky(canvas: HTMLCanvasElement, tall: boolean, geese: boolean, seconds: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !canvas.clientWidth || !canvas.clientHeight) return;
  const isMobile = canvas.clientWidth < 640;
  const current = getLook();
  const pixel = isMobile ? 3 : PIXEL;
  if (current === "grey") drawGreyClouds(ctx, seconds, isMobile);
  else drawScene(ctx, current, seconds, pixel);

  // Birds belong in a daytime sky, not among stars, rain or lava
  if (!geese || (current !== "grey" && !current.birds)) return;
  // Kept clear of the page title, which sits higher on the short banner
  const flockTop = tall ? (isMobile ? 80 : 130) : isMobile ? 34 : 100;
  if (current === "grey") drawFlock(ctx, isMobile ? 2 : 3, 1, flockTop, seconds);
  else drawFlock(ctx, 1, pixel, flockTop, seconds);
}

export default function SkyBanner({ tall, geese }: { tall: boolean; geese: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;
    let lastFrame = 0;
    let visible = true;

    const draw = () => drawSky(canvas, tall, geese, prefersReducedMotion() ? 0 : seconds);
    const tick = (now: number) => {
      request = requestAnimationFrame(tick);
      if (now - lastFrame < FRAME_MS) return;
      // Hold still while a social card is open: on slower machines drawing makes it stutter
      if (!document.querySelector(".social-preview-panel")) {
        seconds += Math.min(now - lastFrame, 2 * FRAME_MS) / 1000;
        draw();
      }
      lastFrame = now;
    };
    const update = () => {
      cancelAnimationFrame(request);
      if (visible && !prefersReducedMotion()) request = requestAnimationFrame(tick);
      else draw();
    };

    const resize = new ResizeObserver(draw);
    const scroll = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    scroll.observe(canvas);
    reducedMotion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(request);
      resize.disconnect();
      scroll.disconnect();
      reducedMotion.removeEventListener("change", update);
    };
  }, [tall, geese]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 -z-10 w-full [image-rendering:pixelated] ${
        tall ? "h-[260px] sm:h-[340px]" : "h-[230px] sm:h-[290px]"
      }`}
    />
  );
}
