import type { ReactNode } from "react";

export const PHOTO = "w-full rounded-2xl border border-white/10 object-cover";

export function Page({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[1000px] animate-in px-4 pt-16 pb-16 duration-300 fade-in sm:px-6 sm:pt-38">
      {children}
    </div>
  );
}

export function PageTitle({ title, lead }: { title: string; lead: string }) {
  return (
    <header>
      <h1 className="text-4xl font-semibold tracking-tight text-white">{title}</h1>
      <p className="mt-2 text-[16px] leading-relaxed text-zinc-400">{lead}</p>
    </header>
  );
}

export function Pills({
  items,
  active,
  onSelect,
}: {
  items: string[];
  active: string;
  onSelect: (item: string) => void;
}) {
  return (
    <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
      {items.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={active === item}
          onClick={() => onSelect(item)}
          className={`h-9 shrink-0 cursor-pointer rounded-full border px-4 text-[14px] whitespace-nowrap transition-colors ${
            active === item
              ? "border-white bg-white font-medium text-black shadow-[0_0_20px_rgba(255,255,255,0.2)]"
              : "border-white/15 text-zinc-400 hover:border-white/30 hover:text-white"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
