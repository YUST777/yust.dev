"use client";

import { MousePointerClick } from "lucide-react";
import BentoTilt from "./BentoTilt";
import { VideoPlayer } from "./VideoPlayer";
import { Project } from "./types";

interface ProjectCardProps {
  project: Project;
  index: number;
  isExpanded: boolean;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
  isArchiveItem?: boolean;
  overrideSpan?: string;
}

export default function ProjectCard({
  project,
  index,
  isExpanded,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
  isArchiveItem = false,
  overrideSpan,
}: ProjectCardProps) {
  const isArchiveTrigger = project.isArchive;
  const activeSpan = overrideSpan || project.span;

  return (
    <div
      key={project.id}
      className={`${activeSpan} ${
        isArchiveItem ? "animate-in fade-in zoom-in-95 slide-in-from-bottom-3 duration-300" : ""
      }`}
    >
      <BentoTilt
        className={`rounded-2xl overflow-hidden relative group cursor-pointer h-full ${
          project.isMinimal ? "bg-ink border border-white/10 hover:border-white/30" : ""
        }`}
      >
        <div
          className="w-full h-full relative"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
        >
          <button
            onClick={onClick}
            aria-label={`View ${project.title} project details`}
            className="absolute inset-0 z-50 w-full h-full bg-transparent cursor-pointer"
          />

          <div className="absolute top-4 right-4 z-40 px-3.5 py-2 scale-90 opacity-0 bg-white text-black rounded-full flex items-center gap-2 transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 font-mono text-[11px] font-bold uppercase tracking-wider">
            {project.isMinimal ? (
              <i className="fas fa-hand-pointer text-xs"></i>
            ) : (
              <MousePointerClick className="w-4 h-4 text-black" strokeWidth={2.5} />
            )}
            <span>{isArchiveTrigger && isExpanded ? "Collapse" : "Click for Info"}</span>
          </div>

          <div className="w-full h-full bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
            {project.video ? (
              <VideoPlayer
                video={project.video}
                poster={project.poster}
                title={project.title}
                isPriority={index === 0}
                isHovered={isHovered}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <i
                  className={`fas ${
                    isArchiveTrigger && isExpanded
                      ? "fa-minus-circle"
                      : project.icon || "fa-plus-circle"
                  } text-6xl text-white/40 mb-4 group-hover:text-white/60 transition-colors`}
                ></i>
                <h2 className="text-xl font-semibold tracking-tight text-white">
                  {isArchiveTrigger && isExpanded ? "Show Less" : project.title}
                </h2>
                <p className="text-white/60 mt-2 text-xs uppercase tracking-widest">
                  {isArchiveTrigger && isExpanded ? "Collapse Archive" : project.description}
                </p>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
            {project.video && (
              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,8,8,0.94)_0%,rgba(8,8,8,0.8)_20%,transparent_48%)] pointer-events-none"></div>
            )}
          </div>

          {!project.isMinimal && (
            <div className="absolute inset-0 bg-transparent p-6 md:p-8 flex flex-col justify-between pointer-events-none text-left">
              {project.tag && (
                <span className="bg-[#0c0c0c]/80 px-3 py-1 rounded-full text-xs font-medium border border-white/10 text-white w-fit">
                  {project.tag}
                </span>
              )}
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-1 text-white">
                  {project.title}
                </h2>
                <p className="text-zinc-300 text-sm">{project.description?.replace(/\.$/, "")}</p>
              </div>
            </div>
          )}
        </div>
      </BentoTilt>
    </div>
  );
}
