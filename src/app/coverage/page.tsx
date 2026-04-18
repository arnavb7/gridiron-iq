import Link from "next/link";
import { CoverageExplorer } from "./coverage-explorer";

export const metadata = {
  title: "Coverages — Gridiron IQ",
};

export default function CoveragePage() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Coverage breakdowns</h1>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Tap a coverage to focus the panel — tie what you say here to opponent tendencies on any{" "}
          <Link href="/players" className="font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]">
            player page
          </Link>
          .
        </p>
      </div>

      <CoverageExplorer />

      <p className="text-center text-xs text-zinc-500">
        Demo content — interactive diagrams ship in a later milestone.
      </p>
    </div>
  );
}
