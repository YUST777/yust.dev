import { useEffect, useRef } from "react";
import { DISPLAY_SIZE, setPerch, useFlight } from "@/components/goose-flight";
import {
  ANIM,
  EXCLAMATION,
  SHEET_COLS,
  SHEET_ROWS,
  TUFT_FPS,
  tuftSheetUrl,
} from "@/components/tuft";
import { burstHearts } from "@/components/hearts";
import { prefersReducedMotion } from "@/lib/reduced-motion";

const WALK_SPEED = 48;
/** Its art runs at 12 a second; more updates than this only cost the page time. */
const UPDATE_MS = 1000 / 30;
const NOTICE_DISTANCE = 150;
/** One heart at a time: how far the cursor rubs the duck for it, and the pause before the next. */
const RUB_DISTANCE = 140;
const HEART_PAUSE_MS = 700;
/** Hearts in one visit that make it jump for joy. */
const JOY_HEARTS = 6;

const times = (count: number, frames: number[]) =>
  Array.from({ length: count }, () => frames).flat();
const SIT = [...ANIM.sitDown, ...times(4, ANIM.sit), ...ANIM.standUp];
const SLEEP = [
  ...ANIM.sitDown,
  ...ANIM.sit,
  ...ANIM.doze,
  ...times(5, ANIM.sleep),
  ...ANIM.wakeUp,
  ...ANIM.standUp,
];
const RESTS = [
  ANIM.idle,
  ANIM.look,
  ANIM.peck,
  [...ANIM.peck, ...ANIM.peck],
  ANIM.preen,
  ANIM.flap,
  ANIM.hop,
  ANIM.wag,
  SIT,
  SLEEP,
];

function showFrame(element: HTMLElement, frame: number) {
  const col = frame % SHEET_COLS;
  const row = Math.floor(frame / SHEET_COLS);
  element.style.backgroundPosition = `${-col * DISPLAY_SIZE}px ${-row * DISPLAY_SIZE}px`;
}

/**
 * The duck at home on the top edge of its (relative) parent. Clicking or rubbing
 * pets it; only the button in the menu lets it loose.
 * `zone` sets how far left and right it may walk, to keep it off nearby controls.
 */
export function PerchedGoose({ zone = "inset-x-3" }: { zone?: string }) {
  const away = useFlight() !== null;
  const gooseRef = useRef<HTMLButtonElement>(null);
  const birdRef = useRef<HTMLSpanElement>(null);
  const emoteRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    setPerch(gooseRef.current);
    for (const ref of [birdRef, emoteRef]) {
      ref.current!.style.backgroundImage = `url(${tuftSheetUrl()})`;
    }
    return () => setPerch(null);
  }, []);

  useEffect(() => {
    const goose = gooseRef.current;
    const bird = birdRef.current;
    const emote = emoteRef.current;
    if (away || !goose || !bird || !emote) return;

    showFrame(emote, EXCLAMATION);
    showFrame(bird, ANIM.idle[0]);
    let lastHeart = 0;
    const giveHeart = () => {
      if (performance.now() - lastHeart < HEART_PAUSE_MS) return false;
      lastHeart = performance.now();
      const rect = goose.getBoundingClientRect();
      burstHearts(rect.left + DISPLAY_SIZE / 2, rect.top + DISPLAY_SIZE * 0.35, 1);
      return true;
    };
    if (prefersReducedMotion()) {
      const onClick = () => void giveHeart();
      goose.addEventListener("click", onClick);
      return () => goose.removeEventListener("click", onClick);
    }

    let frames = ANIM.idle;
    let started = performance.now();
    let whenDone: (() => void) | null = null;
    let walkTo: number | null = null;
    let x = goose.offsetLeft;
    let facingRight = false;
    let noticed = false;
    let rubbed = 0;
    let hearts = 0;
    let rested = true;
    let last = performance.now();
    let frameId = 0;
    const cursor = { x: -9999, y: -9999 };

    const play = (next: number[], then: (() => void) | null = null) => {
      frames = next;
      whenDone = then;
      walkTo = null;
      started = performance.now();
    };

    /** Turn around through a look at the viewer instead of flipping in one frame. */
    const face = (right: boolean, then: () => void) => {
      if (right === facingRight) return then();
      play(ANIM.turn, () => {
        facingRight = right;
        then();
      });
    };

    const chooseNext = (maxX: number) => {
      rested = !rested;
      if (rested) {
        const rest = RESTS[Math.floor(Math.random() * RESTS.length)];
        // Asleep it faces left, so the Z above it is not mirrored
        if (rest === SLEEP) face(false, () => play(rest));
        else play(rest);
        return;
      }
      const to = Math.random() * maxX;
      if (Math.abs(to - x) < 40) return play(ANIM.idle);
      face(to > x, () => {
        play(ANIM.walk);
        walkTo = to;
      });
    };

    const pet = () => {
      if (giveHeart()) hearts++;
      if (hearts >= JOY_HEARTS) {
        hearts = 0;
        play([...ANIM.hop, ...ANIM.hop], () => play(ANIM.pet));
      } else if (frames !== ANIM.pet && !frames.includes(ANIM.hop[4])) {
        play(ANIM.pet);
      } else if (frames === ANIM.pet) {
        // Keep the eyes closed for as long as the petting goes on
        const cycle = (6 / TUFT_FPS) * 1000;
        const elapsed = performance.now() - started;
        if (elapsed > cycle) started = performance.now() - (elapsed % cycle);
      }
    };

    const tick = (now: number) => {
      frameId = requestAnimationFrame(tick);
      if (now - last < UPDATE_MS - 4) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const maxX = Math.max(0, goose.parentElement!.clientWidth - DISPLAY_SIZE);

      const rect = goose.getBoundingClientRect();
      const dx = cursor.x - (rect.left + DISPLAY_SIZE / 2);
      const dy = cursor.y - (rect.top + DISPLAY_SIZE / 2);
      const near = Math.hypot(dx, dy) < NOTICE_DISTANCE;
      if (!near) hearts = 0;
      if (near && !noticed && frames !== ANIM.pet) {
        const index = Math.floor(((now - started) / 1000) * TUFT_FPS);
        const seated = (frames === SIT || frames === SLEEP) && index >= ANIM.sitDown.length;
        const asleep = seated && frames === SLEEP && index > 40;
        play([...(asleep ? ANIM.wakeUp : []), ...(seated ? ANIM.standUp : []), ...ANIM.wave]);
      }
      noticed = near;

      if (walkTo !== null) {
        const distance = walkTo - x;
        const step = WALK_SPEED * dt;
        if (Math.abs(distance) <= step) play(ANIM.idle.slice(0, 12));
        else x += Math.sign(distance) * step;
      } else if (now - started >= (frames.length / TUFT_FPS) * 1000) {
        if (whenDone) whenDone();
        else if (!near) chooseNext(maxX);
        // Someone is here: stay put and look at them
        else if (Math.abs(dx) > 30) face(dx > 0, () => play(ANIM.idle));
        else play(ANIM.idle);
      }

      x = Math.min(x, maxX);
      goose.style.left = `${Math.round(x)}px`;
      bird.style.transform = facingRight ? "scaleX(-1)" : "";
      emote.style.opacity = near && frames !== ANIM.pet ? "1" : "0";
      const index = Math.max(0, Math.floor(((performance.now() - started) / 1000) * TUFT_FPS));
      showFrame(bird, frames[index % frames.length]);
    };

    const onClick = () => pet();
    const onRub = (event: PointerEvent) => {
      rubbed += Math.hypot(event.movementX, event.movementY);
      if (rubbed < RUB_DISTANCE) return;
      rubbed = 0;
      pet();
    };
    goose.addEventListener("click", onClick);
    goose.addEventListener("pointermove", onRub);
    const onPointerMove = (event: PointerEvent) => {
      cursor.x = event.clientX;
      cursor.y = event.clientY;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frameId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frameId);
      goose.removeEventListener("click", onClick);
      goose.removeEventListener("pointermove", onRub);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [away]);

  const sprite = {
    width: DISPLAY_SIZE,
    height: DISPLAY_SIZE,
    backgroundSize: `${DISPLAY_SIZE * SHEET_COLS}px ${DISPLAY_SIZE * SHEET_ROWS}px`,
    imageRendering: "pixelated",
  } as const;

  return (
    <div
      className={`pointer-events-none absolute z-20 select-none ${zone}`}
      style={{ top: -DISPLAY_SIZE * 0.96, height: DISPLAY_SIZE }}
    >
      <button
        ref={gooseRef}
        type="button"
        aria-label="Pet the duck"
        className={`pointer-events-auto absolute top-0 left-[70%] cursor-grab active:cursor-grabbing ${away ? "invisible" : ""}`}
      >
        <span ref={birdRef} className="block" style={sprite} />
        <span
          ref={emoteRef}
          className="pointer-events-none absolute left-0 opacity-0 transition-opacity"
          style={{ ...sprite, top: -DISPLAY_SIZE * 0.72 }}
        />
      </button>
    </div>
  );
}
