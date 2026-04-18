"use client";

import { useMemo, useState } from "react";

type Props = {
  playerName: string;
  position: string;
  blitzRate: number;
  zoneRate: number;
};

export function MatchupConfidence({ playerName, position, blitzRate, zoneRate }: Props) {
  const [confidence, setConfidence] = useState(65);

  const blurb = useMemo(() => {
    const blitzy = blitzRate >= 0.33;
    const zoneHeavy = zoneRate >= 0.55;
    if (confidence >= 80) {
      return blitzy
        ? `You are high on this spot: ${playerName} in a ${position} role should see enough chances to survive extra pressure in this demo profile.`
        : `You are high on this spot: ${playerName} fits how you expect this defense to play behind a zone-heavy shell.`;
    }
    if (confidence >= 45) {
      return `You are on the fence: ${playerName} could pay off, but script and red-zone usage might swing the week — use the bars above as a tie-breaker, not the whole story.`;
    }
    return `You are skeptical: if you start ${playerName}, it is a bet on talent or game script overcoming what the opponent tends to do in this demo snapshot.`;
  }, [blitzRate, confidence, playerName, position, zoneRate]);

  const blitzy = blitzRate >= 0.33;
  const zoneHeavy = zoneRate >= 0.55;

  return (
    <div className="rounded-2xl border border-dashed border-zinc-300/80 bg-zinc-50/80 p-5 dark:border-zinc-700 dark:bg-zinc-900/30">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">Lineup gut-check (interactive demo)</h3>
      <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
        Slide how confident you feel independent of the numbers — the copy reacts so you have something to narrate on video.
      </p>
      <label className="mt-4 flex flex-col gap-2">
        <span className="flex justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <span>Confidence in this start</span>
          <span className="tabular-nums text-zinc-900 dark:text-zinc-100">{confidence}%</span>
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={confidence}
          onChange={(e) => setConfidence(Number(e.target.value))}
          className="accent-[#0c3b2e] dark:accent-[#c9a227]"
        />
      </label>
      <p className="mt-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{blurb}</p>
      <p className="mt-2 text-xs text-zinc-500">
        Hint for your recording: this defense skews {zoneHeavy ? "zone-heavy" : "more mixed"} with a{" "}
        {blitzy ? "higher" : "moderate"} blitz tendency in the seeded data.
      </p>
    </div>
  );
}
