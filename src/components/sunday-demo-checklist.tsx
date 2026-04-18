"use client";

import { useEffect, useState } from "react";

const KEY = "gridiron-iq-sunday-checklist";

type Item = { id: string; label: string };

const ITEMS: Item[] = [
  { id: "matchup", label: "Skim opponent zone / man / blitz on the player page" },
  { id: "coverages", label: "Open Coverages and say one sentence out loud" },
  { id: "pin", label: "Pin a player and pretend it is your watch list" },
];

export function SundayDemoChecklist() {
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setDone(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      /* ignore */
    }
  }, []);

  function toggle(id: string) {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  }

  return (
    <div className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">60-second demo script (optional)</h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Check these off while you record — state persists in your browser for retakes.
      </p>
      <ul className="mt-4 space-y-3">
        {ITEMS.map((item) => (
          <li key={item.id}>
            <label className="flex cursor-pointer items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={!!done[item.id]}
                onChange={() => toggle(item.id)}
                className="mt-1 h-4 w-4 rounded border-zinc-400 accent-[#0c3b2e] dark:accent-[#c9a227]"
              />
              <span className={done[item.id] ? "line-through opacity-70" : ""}>{item.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
