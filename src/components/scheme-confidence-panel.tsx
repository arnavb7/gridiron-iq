import type { SchemeConfidenceRow } from "@/lib/scheme-confidence";

const BAND_STYLES: Record<SchemeConfidenceRow["band"], string> = {
  strong: "bg-emerald-500/85",
  neutral: "bg-amber-500/80",
  thin: "bg-zinc-400/70 dark:bg-zinc-600/80",
};

export function SchemeConfidencePanel({
  playerName,
  rows,
}: {
  playerName: string;
  rows: SchemeConfidenceRow[];
}) {
  return (
    <section className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Scheme confidence (demo)</h2>
      <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        Estimated fantasy confidence for <span className="font-medium text-zinc-800 dark:text-zinc-200">{playerName}</span>{" "}
        against common defensive looks. Scores blend position archetype with this season&apos;s PPG vs a rough
        position baseline. They are illustrative, not predictions.
      </p>
      <ul className="mt-5 space-y-3">
        {rows.map((row) => (
          <li key={row.id}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <span>{row.label}</span>
              <span className="tabular-nums text-zinc-900 dark:text-zinc-100">{row.score}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full rounded-full transition-all ${BAND_STYLES[row.band]}`}
                style={{ width: `${row.score}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-zinc-500">
        Strong (72+), neutral (58–71), thin (under 58) — relative labels for the demo grid only.
      </p>
    </section>
  );
}
