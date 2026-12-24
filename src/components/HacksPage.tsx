import { ChevronDown } from "lucide-react";
import { HackLinks, type Hack, type Win } from "@/components/HackParts";
import { PixelTrophy } from "@/components/PixelTrophy";
import { PerchedGoose } from "./PerchedGoose";
import { PHOTO, Page, PageTitle } from "./page-ui";

function Rank({ rank, large = false }: { rank: string; large?: boolean }) {
  return (
    <p
      className={`flex items-baseline gap-3 self-start font-semibold tracking-tight text-white ${
        large ? "text-[48px] leading-none" : "text-[30px] leading-none"
      }`}
    >
      <PixelTrophy rank={rank} className={large ? "size-[36px]" : "size-[24px]"} />
      {rank.split(" ")[0]}
      <span className="sr-only">place</span>
    </p>
  );
}

/** "Event · Host · Date" without the host */
function shortEvent(event: string) {
  const parts = event.split(" · ");
  return parts.length > 2 ? `${parts[0]} · ${parts.at(-1)}` : event;
}

function Details({ hack }: { hack: Hack }) {
  return (
    <>
      <p className="mt-1 text-[13px] leading-relaxed text-zinc-400">{shortEvent(hack.event)}</p>
      <p className="mt-2.5 text-[14px] leading-relaxed text-zinc-300">{hack.desc}</p>
      <HackLinks hack={hack} />
    </>
  );
}

export default function HacksPage({
  wins,
  pending,
  others,
}: {
  wins: Win[];
  pending: (Hack & { photo: string })[];
  others: (Hack & { status: string })[];
}) {
  const [top, ...rest] = wins;
  return (
    <Page>
      <PageTitle
        title="Hackathons"
        lead={`${wins.length} podiums since 2025. ${pending.length} entries waiting for results.`}
      />

      <article className="mt-18 lg:mt-8">
        <div className="relative">
          <PerchedGoose zone="inset-x-3 lg:left-[56%]" />
          <img
            src={top.photo}
            alt={top.alt}
            decoding="sync"
            className={`${PHOTO} aspect-[4/3] object-[50%_42%] sm:aspect-[950/400]`}
          />
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-[200px_1fr] sm:gap-8">
          <div>
            <Rank rank={top.rank} large />
            <p className="mt-3 text-[15px] text-zinc-400">{top.result}</p>
          </div>
          <div>
            <h2 className="text-[22px] leading-tight font-semibold tracking-tight text-white">
              {top.title}
            </h2>
            <Details hack={top} />
          </div>
        </div>
      </article>

      <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {rest.map((win) => (
          <article key={win.event} className="flex flex-col">
            <img
              src={win.photo}
              alt={win.alt}
              loading="lazy"
              className={`${PHOTO} aspect-[16/9] object-[50%_35%]`}
            />
            <div className="mt-5 grid grow content-start gap-4 lg:grid-cols-[92px_minmax(0,1fr)] lg:content-stretch">
              <Rank rank={win.rank} />
              <div className="flex flex-col">
                <h3 className="text-[18px] leading-snug font-semibold tracking-tight text-white">
                  {win.title}{" "}
                  <span className="text-[15px] font-normal tracking-normal text-zinc-400">
                    {win.result}
                  </span>
                </h3>
                <Details hack={win} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mt-20 sm:mt-24">
        <h2 className="mb-6 text-[22px] font-semibold tracking-tight text-white">
          Waiting for results
        </h2>
        <div
          className={`grid gap-x-8 gap-y-12 sm:grid-cols-2 ${pending.length > 2 ? "lg:grid-cols-3" : ""}`}
        >
          {pending.map((hack) => (
            <article key={hack.title} className="flex flex-col">
              <img
                src={hack.photo}
                alt={`${hack.title} preview`}
                loading="lazy"
                className={`${PHOTO} mb-4 aspect-video`}
              />
              <h3 className="text-[18px] font-semibold tracking-tight text-white">{hack.title}</h3>
              <Details hack={hack} />
            </article>
          ))}
        </div>
      </section>

      <details className="group mt-20">
        <summary className="flex w-fit cursor-pointer list-none items-center gap-2 text-[22px] font-semibold tracking-tight text-white [&::-webkit-details-marker]:hidden">
          Other attempts
          <ChevronDown className="size-5 text-zinc-400 transition-transform group-open:rotate-180" />
        </summary>
        <div className="mt-6">
          {others.map((hack) => (
            <article
              key={hack.title}
              className="grid gap-2 border-t border-white/10 py-8 sm:grid-cols-[230px_1fr] sm:gap-8"
            >
              <p className="text-[15px] text-zinc-400">{hack.status}</p>
              <div>
                <h3 className="text-[18px] font-semibold tracking-tight text-white">
                  {hack.title}
                </h3>
                <Details hack={hack} />
              </div>
            </article>
          ))}
        </div>
      </details>
    </Page>
  );
}
