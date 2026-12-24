import { CUP, METALS } from "./trophy";

function pathOf(marks: string) {
  return CUP.flatMap((line, y) =>
    line.split("").map((mark, x) => (marks.includes(mark) ? `M${x} ${y}h1v1h-1z` : "")),
  ).join("");
}

const METAL_MARKS = "HWMSD";
const LAYERS = METAL_MARKS.split("").map((mark) => [mark, pathOf(mark)] as const);
const METAL = pathOf(METAL_MARKS);
const SPARKLES = [
  [1, 0],
  [10, 3],
  [4, 6],
];

/** Hops now and then while light runs across the metal; see .trophy in globals.css. */
export function PixelTrophy({ rank, className = "h-6 w-6" }: { rank: string; className?: string }) {
  const metal = METALS[rank];
  const clip = `trophy-${rank[0]}`;
  return (
    <svg
      className={`trophy shrink-0 overflow-visible ${className}`}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Every trophy of a rank defines the same shape, so sharing the id is harmless */}
      <clipPath id={clip}>
        <path d={METAL} />
      </clipPath>
      <g className="trophy-cup">
        {LAYERS.map(([mark, d]) => (
          <path key={mark} d={d} fill={metal[mark]} />
        ))}
        <g clipPath={`url(#${clip})`}>
          <path
            className="trophy-shine"
            d={CUP.map((_, y) => `M${-y - 4} ${y}h3v1h-3z M${-y + 1} ${y}h1v1h-1z`).join("")}
            fill="#ffffff"
            fillOpacity={0.75}
          />
        </g>
      </g>
      {SPARKLES.map(([x, y], index) => (
        <path
          key={x}
          className="trophy-sparkle"
          style={{ animationDelay: `${index * 0.9}s` }}
          d={`M${x} ${y - 1}h1v3h-1z M${x - 1} ${y}h3v1h-3z`}
          fill="#ffffff"
        />
      ))}
    </svg>
  );
}
