import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import type { Project } from "./types";

/** Project card: a still image that plays the showcase video while hovered. */
export function ProjectTile({
  project,
  blurb = project.description,
  note,
}: {
  project: Project;
  blurb?: string;
  note?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: project.slug ?? "" }}
      className="group block"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") void videoRef.current?.play().catch(() => undefined);
      }}
      onPointerLeave={() => videoRef.current?.pause()}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-zinc-900 ring-1 ring-white/10 transition-shadow duration-300 group-hover:ring-white/30">
        <img
          src={project.poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        {project.video && (
          <video
            ref={videoRef}
            src={project.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />
        )}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{project.title}</h3>
      <p className="mt-1 text-[15px] leading-snug text-zinc-400">{blurb}</p>
      {note && <p className="mt-2 text-sm text-blue-300">{note}</p>}
    </Link>
  );
}
