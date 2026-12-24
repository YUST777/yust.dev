function RinseDrawer() {
  return (
    <>
      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-2">
          Rinse – Daily Pressure-Washing Game
        </h4>
        <p className="text-[12px] sm:text-sm text-gray-400">
          Reddit&apos;s Game of the Day Hackathon
        </p>
        <p className="text-[12px] sm:text-sm text-gray-400 mt-1">Submitted, waiting for results</p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          The Idea
        </h4>
        <p className="text-[13px] sm:text-sm text-gray-300 leading-relaxed font-medium">
          Pressure-washing videos are very satisfying to watch, so Rinse makes them a game the whole
          subreddit plays together. A new post appears every day at 00:00 UTC, and a shift takes 2
          to 4 minutes.
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Key Features
        </h4>
        <ul className="space-y-4 text-[13px] sm:text-sm text-gray-300">
          <li>
            <strong className="text-white">Same mess for everyone:</strong> Three daily jobs, ending
            with a car. Soap it, blast the dirt, rinse it, and your time goes on the leaderboard.
          </li>
          <li>
            <strong className="text-white">Town Square:</strong> One dirty 48×48 square shared by
            the subreddit for a week. Every cleaned tile reveals more of a hidden pixel art picture.
          </li>
          <li>
            <strong className="text-white">Time card:</strong> Your finished shift becomes a picture
            with your time, place and title that you can post as a comment.
          </li>
          <li>
            <strong className="text-white">Reasons to return:</strong> Streaks, washer upgrades and
            a small garden that grows from the seeds you earn.
          </li>
        </ul>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Three.js", "TypeScript", "Reddit Devvit", "Redis", "Vite"].map((tech) => (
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
          href="https://www.reddit.com/r/RinseGame/"
          className="flex-1 bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Play on Reddit
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://youtu.be/8sXuCa-5_dc"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Watch demo
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/YUST777/rinse-daily"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          GitHub
        </a>
      </div>
    </>
  );
}

export default RinseDrawer;
