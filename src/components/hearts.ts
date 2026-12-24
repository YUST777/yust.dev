import { prefersReducedMotion } from "@/lib/reduced-motion";

const HEART =
  '<svg viewBox="0 0 9 8" width="100%" shape-rendering="crispEdges">' +
  '<path fill="#1a1a1a" d="M1 0h3v1h1V0h3v1h1v3H8v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4H0V1h1z"/>' +
  '<path fill="#ff5c7a" d="M2 1h1v1h3V1h1v1h1v2H7v1H6v1H5v1H4V6H3V5H2V4H1V2h1z"/>' +
  '<path fill="#ffc2cc" d="M2 2h1v1H2z"/></svg>';

/** Pixel hearts that float up from a point in the window. */
export function burstHearts(x: number, y: number, count: number) {
  const still = prefersReducedMotion();
  for (let index = 0; index < count; index++) {
    const heart = document.createElement("span");
    heart.innerHTML = HEART;
    heart.setAttribute("aria-hidden", "true");
    const size = [18, 27, 18, 36][Math.floor(Math.random() * 4)];
    const spread = still ? 0 : (Math.random() - 0.5) * (30 + count * 10);
    heart.style.cssText = `position:absolute;pointer-events:none;z-index:10001;width:${size}px;left:${x + window.scrollX - size / 2 + spread * 0.4}px;top:${y + window.scrollY - size}px`;
    document.body.append(heart);
    const rise = still ? 0 : 60 + Math.random() * 60;
    heart.animate(
      [
        { transform: "translate(0, 0) scale(0)", opacity: 1 },
        { transform: `translate(${spread * 0.4}px, ${-rise * 0.35}px) scale(1.15)`, offset: 0.2 },
        { transform: `translate(${spread}px, ${-rise * 0.8}px) scale(1)`, opacity: 1, offset: 0.7 },
        { transform: `translate(${spread}px, ${-rise}px) scale(1)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 500, delay: index * 60, easing: "ease-out", fill: "both" },
    ).onfinish = () => heart.remove();
  }
}
