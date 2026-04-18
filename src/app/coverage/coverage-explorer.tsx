"use client";

import { useState } from "react";

const COVERAGES = [
  {
    name: "Cover 2",
    hook: "Two deep safeties, five underneath zones.",
    attack: "High–low the corner (e.g. corner + flat), flood one side, or attack the middle hook.",
    defense: "Keeps everything in front; vulnerable to seams and aggressive run fits if linebackers misread.",
  },
  {
    name: "Cover 3",
    hook: "One deep safety with three deep thirds.",
    attack: "Smash concepts, curl–flat, and play-action shots vs aggressive safeties jumping short routes.",
    defense: "Solid against vertical shots outside; stress points are flats and holes between curl and safety.",
  },
  {
    name: "Man coverage",
    hook: "Defenders trail receivers across the field.",
    attack: "Pick routes, rubs (within rules), and athletes winning 1-on-1 — plus QBs who extend plays.",
    defense: "Can bring extra rushers; vulnerable to mobile QBs and elite separators.",
  },
  {
    name: "Blitz packages",
    hook: "Extra rushers to disrupt timing — sometimes with man behind, sometimes zone.",
    attack: "Hot routes, quick game, screens, and max-protect shot plays when you know pressure is coming.",
    defense: "Forces fast decisions; risk is leaving grass if the blitz doesn’t get home.",
  },
] as const;

export function CoverageExplorer() {
  const [active, setActive] = useState(0);
  const c = COVERAGES[active];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Coverage types">
        {COVERAGES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              i === active
                ? "bg-[#0c3b2e] text-[#f4e8c8] dark:bg-[#c9a227] dark:text-[#0c0c0c]"
                : "border border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <article
        className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40"
        role="tabpanel"
      >
        <h2 className="text-xl font-semibold text-[#0c3b2e] dark:text-[#c9a227]">{c.name}</h2>
        <p className="mt-2 text-sm font-medium text-zinc-800 dark:text-zinc-200">{c.hook}</p>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          <p>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">Offense attacks: </span>
            {c.attack}
          </p>
          <p>
            <span className="font-semibold text-zinc-800 dark:text-zinc-200">Defense wants: </span>
            {c.defense}
          </p>
        </div>
      </article>
    </div>
  );
}
