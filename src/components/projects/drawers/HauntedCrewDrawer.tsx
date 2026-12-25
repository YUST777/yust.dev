function HauntedCrewDrawer() {
  return (
    <>
      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-2">
          Haunted Crew – AI Agents as Ghosts in Minecraft
        </h4>
        <p className="text-[12px] sm:text-sm text-gray-400">
          Kiroween Hackathon, Frankenstein track
        </p>
        <p className="text-[12px] sm:text-sm text-gray-400 mt-1">Submitted, waiting for results</p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          The Idea
        </h4>
        <p className="text-[13px] sm:text-sm text-gray-300 leading-relaxed font-medium">
          AI agents are hard to follow: you send a task, text runs through a terminal, and you hope
          it worked. Haunted Crew shows the work as a game instead. Every ghost is a real Kiro
          agent, and when one needs you, it floats over to you.
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Key Features
        </h4>
        <ul className="space-y-4 text-[13px] sm:text-sm text-gray-300">
          <li>
            <strong className="text-white">Talk to any ghost:</strong> Press K to open a
            Minecraft-style console. Chat with one ghost or the whole crew, and mention anyone with
            @.
          </li>
          <li>
            <strong className="text-white">A real team:</strong> A lead splits the job, teammates
            message each other, and they share a memory and a database.
          </li>
          <li>
            <strong className="text-white">You approve the code:</strong> Agents can work on their
            own git branch. You read the diff in game and decide what gets merged.
          </li>
          <li>
            <strong className="text-white">Live screens:</strong> Big screens in the office show the
            code as it is being written. Friends can join the server and watch.
          </li>
        </ul>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Java", "Fabric", "Node.js", "SQLite", "Kiro CLI"].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-mono bg-zinc-900 border border-white/5 text-zinc-300 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6 flex flex-col sm:flex-row gap-3">
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://haunted-crew.pages.dev"
          className="flex-1 bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Visit site
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://youtu.be/azKBCWLgLLo"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Watch demo
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/YUST777/haunted-crew"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          GitHub
        </a>
      </div>
    </>
  );
}

export default HauntedCrewDrawer;
