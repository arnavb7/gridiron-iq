import Link from "next/link";
import { SundayDemoChecklist } from "@/components/sunday-demo-checklist";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative overflow-hidden border-b border-zinc-200/80 bg-gradient-to-b from-[#0c3b2e] to-[#0a3026] px-4 py-20 text-[#f4e8c8] dark:border-zinc-800">
        <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(90deg,transparent_49%,#f4e8c8_50%,transparent_51%),linear-gradient(0deg,transparent_49%,#f4e8c8_50%,transparent_51%)] [background-size:48px_48px]" />
        <div className="relative mx-auto max-w-5xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c9a227]">
            Fantasy · Strategy · Learning
          </p>
          <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Watch smarter. Set better lineups. Finally understand what you&apos;re seeing.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#e8dcc4]/95">
            Gridiron IQ brings player matchups, defensive coverage tendencies, and plain-English football
            concepts together — so everyday fans and fantasy players aren&apos;t guessing on vibes alone.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/players"
              className="inline-flex items-center justify-center rounded-full bg-[#f4e8c8] px-6 py-3 text-sm font-semibold text-[#0c3b2e] shadow-sm transition hover:bg-white"
            >
              Browse players
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center justify-center rounded-full border border-[#f4e8c8]/40 px-6 py-3 text-sm font-semibold text-[#f4e8c8] transition hover:bg-white/10"
            >
              Create an account
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
        <SundayDemoChecklist />
      </section>

      <section className="mx-auto grid max-w-5xl flex-1 gap-10 px-4 pb-16 sm:grid-cols-3 sm:px-6">
        <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Fantasy context</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Player pages show recent fantasy output and a quick read on the upcoming opponent — not just raw
            numbers, but how defenses tend to play.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Coverage IQ</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            See zone vs man mix, blitz tendency, and Cover 2 / Cover 3 snapshots for opponent defenses — with
            short explanations you can use on Sunday.
          </p>
        </div>
        <div className="rounded-2xl border border-zinc-200/80 bg-white/80 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Learn the game</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            Interactive diagrams and blocking summaries are on the roadmap — start with coverages and build
            from there.
          </p>
        </div>
      </section>

      <footer className="border-t border-zinc-200/80 py-8 text-center text-xs text-zinc-500 dark:border-zinc-800">
        Gridiron IQ — demo data for MVP. Not affiliated with the NFL or its teams.
      </footer>
    </div>
  );
}
