export function PixelTrophy({
  rank,
  className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0",
}: {
  rank: string;
  className?: string;
}) {
  const normalizedRank = rank.toUpperCase();
  const color = normalizedRank.includes("1ST")
    ? "#FFD700"
    : normalizedRank.includes("2ND")
      ? "#C0C0C0"
      : "#CD7F32";

  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      <path
        d="M1 0h5v1H1z M0 1h7v2H0z M1 3h5v1H1z M2 4h3v1H2z M3 5h1v1H3z M2 6h3v1H2z M1 7h5v1H1z"
        fill={color}
      />
    </svg>
  );
}

export function PixelClock({
  className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      {/* Red Hourglass Frame */}
      <path
        d="M0 0h7v1H0z M1 1h5v1H1z M2 2h3v1H2z M3 3h1v2H3z M2 5h3v1H2z M1 6h5v1H1z M0 7h7v1H0z"
        fill="#ef4444"
      />
      {/* Inner Chamber Cutout */}
      <path d="M2 1h3v1H2z M3 2h1v1H3z M3 5h1v1H3z M2 6h3v1H2z" fill="#111110" />
      {/* Falling Sand in Gold */}
      <path d="M3 3h1v3H3z M2 6h3v1H2z" fill="#fbbf24" />
    </svg>
  );
}

export function PixelDeny({
  className = "w-5 h-6 sm:w-6 sm:h-7 shrink-0",
}: {
  className?: string;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 7 8"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
    >
      {/* Pixel 'X' cross symbol matching PixelTrophy grid */}
      <path
        d="M0 0h2v2H0z M5 0h2v2H5z M1 1h2v2H1z M4 1h2v2H4z M2 2h3v4H2z M1 5h2v2H1z M4 5h2v2H4z M0 6h2v2H0z M5 6h2v2H5z"
        fill="#ef4444"
      />
    </svg>
  );
}
