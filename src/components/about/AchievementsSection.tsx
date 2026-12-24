export default function AchievementsSection() {
  return (
    <section>
      <h2 className="mb-6 border-b border-white/10 pb-4 font-semibold tracking-tight text-[clamp(19px,5.5vw,24px)] text-white sm:mb-8 sm:text-3xl">
        What I’ve built
      </h2>
      <div className="space-y-6">
        <div>
          <p className="text-[14px] leading-relaxed text-zinc-400 md:text-[15px] lg:text-[16px]">
            <strong className="mb-1 block text-[16px] font-semibold text-white md:text-[17px] lg:text-[18px]">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://verdict.run"
                className="text-white underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
              >
                Verdict.run
              </a>{" "}
              — 120k+ impressions
            </strong>
            Solve Codeforces problems with the editor, whiteboard and judge in one tab. One early{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/posts/yousefmsm1_icpc-softwareengineering-problemsolving-activity-7418662435072622594-OycK"
              className="text-white underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
            >
              LinkedIn post
            </a>{" "}
            about it passed 120k impressions.
          </p>
        </div>

        <div>
          <p className="text-[14px] leading-relaxed text-zinc-400 md:text-[15px] lg:text-[16px]">
            <strong className="mb-1 block text-[16px] font-semibold text-white md:text-[17px] lg:text-[18px]">
              Telegram bots — 2,000+ daily users
            </strong>
            @giftscharts tracks live gift prices, and @collectablekit helps collectors manage what
            they own.
          </p>
        </div>

        <div>
          <p className="text-[14px] leading-relaxed text-zinc-400 md:text-[15px] lg:text-[16px]">
            <strong className="mb-1 block text-[16px] font-semibold text-white md:text-[17px] lg:text-[18px]">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.facebook.com/icpchue"
                className="underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
              >
                ICPC HUE
              </a>{" "}
              — 750+ problems
            </strong>
            I founded my university’s competitive programming community and built{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://icpchue.com"
              className="text-white underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
            >
              icpchue.com
            </a>
            , where anyone can train for free. It helped <span className="text-white">8 teams</span>{" "}
            prepare for the ECPC.
          </p>
        </div>

        <div>
          <p className="text-[14px] leading-relaxed text-zinc-400 md:text-[15px] lg:text-[16px]">
            <strong className="mb-1 block text-[16px] font-semibold text-white md:text-[17px] lg:text-[18px]">
              Hackathons — 5 podium finishes
            </strong>
            <span className="text-white">115k+ EGP</span> in prizes: 1st at GENOVATE 2026 with{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://bataa.app"
              className="text-white underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
            >
              bataa.app
            </a>
            , 2nd at GDG Delta and 3rd at LuxSAI with{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://sast.tech"
              className="text-white underline decoration-zinc-600 underline-offset-4 hover:text-zinc-300 transition-colors"
            >
              sast.tech
            </a>
            , 3rd in Tanta with Zero Threat, and 3rd at Green Loop with ReSpark.
          </p>
        </div>
      </div>
    </section>
  );
}
