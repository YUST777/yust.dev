import React from "react";

function BataaDrawer() {
  return (
    <>
      <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-display font-bold text-white mb-2">
          Bataa – Gamified Mobile Coding App &amp; AI Tutor
        </h4>
        <p className="text-[12px] sm:text-sm text-gray-400">
          <i className="fas fa-mobile-alt mr-2"></i>Lead Mobile Developer · Brand Identity · Web
          Platform
        </p>
        <p className="text-[12px] sm:text-sm text-gray-400 mt-1">
          Award:{" "}
          <span className="text-amber-400 font-bold">
            1st Place — GENOVATE 2026 Hackathon (EdTech Track)
          </span>
        </p>
      </div>

      {/* The Concept */}
      <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-display font-bold text-white mb-4">
          <i className="fas fa-lightbulb mr-2"></i>The Idea
        </h4>
        <p className="text-[13px] sm:text-sm text-gray-300 leading-relaxed font-medium">
          Most beginners quit learning to code because tutorials feel passive and long. Bataa turns
          learning into five-minute hands-on sessions on your phone: build real HTML and CSS with a
          live preview, ask the in-app AI duck tutor whenever you get stuck, and grow your Duck Pond
          as your streak climbs.
        </p>
      </div>

      {/* Capabilities */}
      <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-display font-bold text-white mb-4">
          <i className="fas fa-layer-group mr-2"></i>Key Features
        </h4>
        <ul className="space-y-4 text-[13px] sm:text-sm text-gray-300">
          <li>
            <strong className="text-white font-display">Five-Minute Hands-On Lessons:</strong> Short
            Web Development lessons with live rendered previews, custom code keys, and instant quiz
            feedback.
          </li>
          <li>
            <strong className="text-white font-display">Bataa AI Tutor:</strong> Streaming
            context-aware duck tutor (Vercel AI SDK &amp; Supabase Edge Functions) that knows your
            current lesson step and explains mistakes on the spot.
          </li>
          <li>
            <strong className="text-white font-display">Duck Pond &amp; 12 3D Badges:</strong>{" "}
            Hatch, feed, and merge evolving ducks powered by Rive, plus 12 collectible spin-able 3D
            medals built with Three.js.
          </li>
          <li>
            <strong className="text-white font-display">Bilingual &amp; Cross-Platform:</strong>{" "}
            Full English and Arabic (RTL) support, offline-first progress with Supabase cloud sync,
            shipped as an Android APK and live web app at bataa.app/play.
          </li>
        </ul>
      </div>

      {/* Technologies */}
      <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-display font-bold text-white mb-4">
          <i className="fas fa-microchip mr-2"></i>Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Capacitor",
            "Supabase",
            "Three.js",
            "Rive",
            "Tailwind CSS",
            "Cloudflare Pages",
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono bg-zinc-900 border border-white/5 text-zinc-300 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-3">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://bataa.app"
          className="flex-1 bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          <span>Visit bataa.app</span>
          <i className="fas fa-external-link-alt group-hover:translate-x-1 transition-transform"></i>
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://bataa.app/play/"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group"
        >
          <span>Try Web App</span>
          <i className="fas fa-play text-xs group-hover:translate-x-0.5 transition-transform"></i>
        </a>
      </div>
    </>
  );
}

export default BataaDrawer;
