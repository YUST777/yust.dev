import { ArrowUpRight, Globe, Play } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedinIn, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { SiDevpost } from "react-icons/si";

type HackLink = { label: string; url: string };

export type Hack = {
  title: string;
  event: string;
  desc: string;
  link?: HackLink;
  proofs: HackLink[];
};

export type Win = Hack & { rank: string; result: string; photo: string; alt: string };

const SITE_ICONS = [
  ["facebook.com/reel", Play],
  ["facebook.com", FaFacebookF],
  ["youtu.be", FaYoutube],
  ["github.com", FaGithub],
  ["devpost.com", SiDevpost],
  ["linkedin.com", FaLinkedinIn],
  ["https://x.com", FaXTwitter],
] as const;

function ProofLink({ label, url }: HackLink) {
  const Icon = SITE_ICONS.find(([site]) => url.includes(site))?.[1] ?? Globe;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group/proof relative grid size-9 place-items-center rounded-full text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus-visible:bg-white/10 focus-visible:text-white"
    >
      <Icon className="size-4" aria-hidden="true" />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1.5 -translate-x-1/2 rounded-md bg-white px-2 py-1 text-xs font-medium whitespace-nowrap text-black opacity-0 transition-opacity group-hover/proof:opacity-100 group-focus-visible/proof:opacity-100"
      >
        {label}
      </span>
    </a>
  );
}

export function HackLinks({ hack }: { hack: Hack }) {
  return (
    <div className="mt-auto flex items-center pt-5">
      {hack.link && (
        <a
          href={hack.link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${hack.link.label}: ${hack.title}`}
          className="mr-2 inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-white pr-3 pl-4 text-[13px] font-medium text-black transition-colors hover:bg-zinc-200"
        >
          {hack.link.label}
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
      {/* Without a button, pull the first icon to the text edge */}
      <div className={`flex ${hack.link ? "" : "-ml-2.5"}`}>
        {hack.proofs.map((proof) => (
          <ProofLink key={proof.url} {...proof} />
        ))}
      </div>
    </div>
  );
}
