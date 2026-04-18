"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "gridiron-iq-pinned-players";

function readPinned(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

export function StarPlayerButton({ playerId, playerName }: { playerId: string; playerName: string }) {
  const [pinned, setPinned] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPinned(readPinned().includes(playerId));
  }, [playerId]);

  const toggle = useCallback(() => {
    const next = readPinned();
    const isOn = next.includes(playerId);
    const updated = isOn ? next.filter((id) => id !== playerId) : [...next, playerId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    setPinned(!isOn);
  }, [playerId]);

  if (!mounted) {
    return (
      <button
        type="button"
        className="rounded-full border border-zinc-300 px-4 py-2 text-sm text-transparent dark:border-zinc-700"
        aria-hidden
      >
        Pin
      </button>
    );
  }

  return (
    <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:justify-end">
      <button
        type="button"
        onClick={toggle}
        className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
          pinned
            ? "border-[#c9a227] bg-[#c9a227]/15 text-[#0c3b2e] dark:text-[#f4e8c8]"
            : "border-zinc-300 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-200 dark:hover:bg-zinc-800"
        }`}
        aria-pressed={pinned}
        aria-label={pinned ? `Unpin ${playerName}` : `Pin ${playerName} for Sunday`}
      >
        <span aria-hidden>{pinned ? "★" : "☆"}</span>
        {pinned ? "Pinned for Sunday (demo)" : "Pin for Sunday (demo)"}
      </button>
      {pinned ? (
        <span className="text-center text-xs text-zinc-500 sm:text-right">
          Saved in this browser only — opens the door for real accounts later.
        </span>
      ) : null}
    </div>
  );
}
