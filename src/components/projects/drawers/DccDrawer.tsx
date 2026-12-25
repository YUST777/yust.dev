function DccDrawer() {
  return (
    <>
      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-2">
          DCC – Damietta Competitive Contest
        </h4>
        <p className="text-[12px] sm:text-sm text-gray-400">Damietta, Egypt</p>
        <p className="text-[12px] sm:text-sm text-gray-400 mt-1">
          100+ contestants in 36+ teams in 2026
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          The Idea
        </h4>
        <p className="text-[13px] sm:text-sm text-gray-300 leading-relaxed font-medium">
          DCC brings Damietta&apos;s university programmers into one room to solve problems as
          teams. The site had to feel like the event: loud, fast and fun, not another plain contest
          page.
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Key Features
        </h4>
        <ul className="space-y-4 text-[13px] sm:text-sm text-gray-300">
          <li>
            <strong className="text-white">Comic-book look:</strong> Halftone dots, speech bubbles
            and thick ink lines, drawn as one style across the whole site.
          </li>
          <li>
            <strong className="text-white">Champions podium:</strong> The top 5 teams, with
            galleries for the first solvers and every participating team.
          </li>
          <li>
            <strong className="text-white">153 memories:</strong> A photo gallery you can swipe on a
            phone or move through with the keyboard.
          </li>
          <li>
            <strong className="text-white">Certificates and emails:</strong> A Python generator
            makes each certificate, and a script checks and sends the emails.
          </li>
        </ul>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {["React 19", "TanStack Router", "Vite", "Motion", "Python", "Supabase"].map((tech) => (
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
          href="https://dcchub.xyz"
          className="flex-1 bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Visit site
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/YUST777/dcc"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          GitHub
        </a>
      </div>
    </>
  );
}

export default DccDrawer;
