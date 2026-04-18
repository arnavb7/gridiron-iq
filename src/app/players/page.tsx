import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { PlayerSearch } from "./player-search";

type Props = { searchParams: Promise<{ q?: string }> };

function SearchFallback() {
  return <div className="h-14 animate-pulse rounded-xl bg-zinc-200/80 dark:bg-zinc-800" />;
}

export default async function PlayersPage(props: Props) {
  const { q } = await props.searchParams;
  const term = q?.trim() ?? "";

  const players = await prisma.player.findMany({
    where: term
      ? {
          OR: [
            { name: { contains: term } },
            { team: { name: { contains: term } } },
            { team: { abbr: { contains: term.toUpperCase() } } },
          ],
        }
      : undefined,
    include: {
      team: true,
      fantasyStats: { where: { season: 2026 }, take: 1 },
    },
    orderBy: [{ team: { abbr: "asc" } }, { name: "asc" }],
    take: 50,
  });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Players</h1>
        <p className="mt-2 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Search by player or team. Each profile shows fantasy context and how the upcoming opponent tends to
          defend.
        </p>
      </div>

      <Suspense fallback={<SearchFallback />}>
        <PlayerSearch initial={term} />
      </Suspense>

      <ul className="divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/80 bg-white/90 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
        {players.length === 0 ? (
          <li className="px-4 py-10 text-center text-sm text-zinc-500">No players match that search.</li>
        ) : (
          players.map((p) => {
            const stat = p.fantasyStats[0];
            return (
              <li key={p.id}>
                <Link
                  href={`/players/${p.id}`}
                  className="flex flex-col gap-1 px-4 py-4 transition hover:bg-zinc-50 dark:hover:bg-zinc-800/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <span className="font-semibold text-zinc-900 dark:text-zinc-50">{p.name}</span>
                    <span className="ml-2 text-sm text-zinc-500">
                      {p.position} · #{p.number ?? "—"} · {p.team.city} {p.team.name}
                    </span>
                  </div>
                  {stat ? (
                    <div className="text-sm text-zinc-600 dark:text-zinc-400">
                      {stat.fantasyPPG.toFixed(1)} PPG · {stat.seasonPoints.toFixed(0)} pts ({stat.gamesPlayed} g)
                    </div>
                  ) : (
                    <span className="text-sm text-zinc-400">No fantasy row yet</span>
                  )}
                </Link>
              </li>
            );
          })
        )}
      </ul>
    </div>
  );
}
