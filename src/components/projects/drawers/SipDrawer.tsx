function SipDrawer() {
  return (
    <>
      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-2">
          Sip – Pay for AI per Token
        </h4>
        <p className="text-[12px] sm:text-sm text-gray-400">Stellar Hacks: Full Orbit</p>
        <p className="text-[12px] sm:text-sm text-gray-400 mt-1">
          Submitted, waiting for results. It runs on testnet, so all money in it is test money.
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          The Idea
        </h4>
        <p className="text-[13px] sm:text-sm text-gray-300 leading-relaxed font-medium">
          A $20 monthly plan is too much for someone who asks an AI a few questions a week, and an
          agent that runs alone needs a number it cannot go past. With Sip you pay for each answer,
          and your wallet can take back what you did not use.
        </p>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Key Features
        </h4>
        <ul className="space-y-4 text-[13px] sm:text-sm text-gray-300">
          <li>
            <strong className="text-white">A limit that holds:</strong> The limit lives in the smart
            contract, not in a setting. A key that reaches it stops working.
          </li>
          <li>
            <strong className="text-white">Your money stays yours:</strong> Only your wallet can
            withdraw. Turn your keys off, wait about 7 minutes, and take the rest back.
          </li>
          <li>
            <strong className="text-white">Agents can buy things:</strong> Sip pays APIs that charge
            through x402, and the desktop app asks you first.
          </li>
          <li>
            <strong className="text-white">Works where you code:</strong> Use it in Claude Code,
            OpenCode, the desktop app or the terminal.
          </li>
        </ul>
      </div>

      <div className="bg-ink border border-white/10 rounded-2xl p-6">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold tracking-tight text-white mb-4">
          Technologies Used
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Stellar", "Soroban", "x402", "Node.js", "MCP"].map((tech) => (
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
          href="https://sipx.pages.dev"
          className="flex-1 bg-white text-black hover:bg-gray-200 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Visit site
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://youtu.be/uh4jXErSjfg"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          Watch demo
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://github.com/YUST777/sip"
          className="flex-1 bg-zinc-900 border border-white/15 text-white hover:bg-zinc-800 font-bold py-4 px-6 rounded-xl transition-colors text-center"
        >
          GitHub
        </a>
      </div>
    </>
  );
}

export default SipDrawer;
