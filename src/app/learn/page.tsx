import Link from "next/link";

export const metadata = {
  title: "Learn — Gridiron IQ",
};

export default function LearnPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Learn the game</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Short, demo-friendly explanations you can narrate on video — expand this area with interactive diagrams
          next.
        </p>
      </div>

      <section className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Why one play works (and another doesn’t)</h2>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">Coverage</strong> dictates where help lives — two-high
            shells invite different throws than single-high man.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">Pressure</strong> shrinks the QB&apos;s clock — hot
            routes and RB protection become the story.
          </li>
          <li>
            <strong className="text-zinc-900 dark:text-zinc-100">Blocking</strong> schemes aim to out-leverage the
            defensive front — zone runs vs light boxes, etc.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Try this on the demo</h2>
        <ol className="mt-4 list-inside list-decimal space-y-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <li>
            Open{" "}
            <Link href="/players" className="font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]">
              Players
            </Link>{" "}
            and click <strong>Josh Allen</strong> or <strong>Patrick Mahomes</strong>.
          </li>
          <li>Read the opponent blurb and the zone / man / blitz bars — that&apos;s the defensive “personality.”</li>
          <li>
            Cross-reference{" "}
            <Link href="/coverage" className="font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]">
              Coverages
            </Link>{" "}
            so the vocabulary matches what you&apos;re showing on screen.
          </li>
        </ol>
      </section>
    </div>
  );
}
