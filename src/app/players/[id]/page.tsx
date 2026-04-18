import Link from "next/link";
import { notFound } from "next/navigation";
import { MatchupConfidence } from "@/components/matchup-confidence";
import { StarPlayerButton } from "@/components/star-player-button";
import { prisma } from "@/lib/db";
import {
  CURRENT_SEASON,
  CURRENT_WEEK,
  fantasyTip,
  formatPct,
  opponentFromSchedule,
} from "@/lib/matchup";
import { getOffensiveSchemeConfidenceScores } from "@/lib/scheme-confidence";
import { SchemeConfidencePanel } from "@/components/scheme-confidence-panel";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata(props: Props) {
  const { id } = await props.params;
  const player = await prisma.player.findUnique({
    where: { id },
    select: { name: true, position: true },
  });
  return {
    title: player ? `${player.name} — Gridiron IQ` : "Player — Gridiron IQ",
  };
}

export default async function PlayerProfilePage(props: Props) {
  const { id } = await props.params;

  const player = await prisma.player.findUnique({
    where: { id },
    include: {
      team: true,
      fantasyStats: { where: { season: CURRENT_SEASON } },
    },
  });

  if (!player) notFound();

  const stat = player.fantasyStats[0];

  const matchups = await prisma.matchup.findMany({
    where: { season: CURRENT_SEASON, week: CURRENT_WEEK },
    include: { homeTeam: true, awayTeam: true },
  });

  const opponent = opponentFromSchedule(matchups, player.teamId);
  const defense = opponent
    ? await prisma.defenseProfile.findUnique({ where: { teamId: opponent.id } })
    : null;

  const tip = defense ? fantasyTip(player.position, defense) : null;

  const schemeRows = getOffensiveSchemeConfidenceScores({
    position: player.position,
    fantasyPPG: stat?.fantasyPPG ?? null,
  });

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-4 py-10 sm:px-6">
      <Link
        href="/players"
        className="text-sm font-medium text-[#0c3b2e] underline-offset-4 hover:underline dark:text-[#c9a227]"
      >
        ← All players
      </Link>

      <header className="border-b border-zinc-200/80 pb-8 dark:border-zinc-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0c3b2e] dark:text-[#c9a227]">
              {player.team.abbr} · {player.position}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">{player.name}</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              {player.team.city} {player.team.name}
              {player.number != null ? ` · #${player.number}` : null}
            </p>
          </div>
          <StarPlayerButton playerId={player.id} playerName={player.name} />
        </div>
      </header>

      <section className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">Fantasy snapshot ({CURRENT_SEASON})</h2>
        {stat ? (
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">PPG</dt>
              <dd className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {stat.fantasyPPG.toFixed(1)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Season pts</dt>
              <dd className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">
                {stat.seasonPoints.toFixed(0)}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-zinc-500">Games</dt>
              <dd className="text-2xl font-semibold tabular-nums text-zinc-900 dark:text-zinc-50">{stat.gamesPlayed}</dd>
            </div>
          </dl>
        ) : (
          <p className="mt-2 text-sm text-zinc-500">No fantasy row for this season in the demo database.</p>
        )}
        {stat?.notes ? (
          <p className="mt-4 rounded-xl bg-zinc-50 p-4 text-sm leading-relaxed text-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-300">
            {stat.notes}
          </p>
        ) : null}
      </section>

      <SchemeConfidencePanel playerName={player.name} rows={schemeRows} />

      <section className="rounded-2xl border border-zinc-200/80 bg-white/90 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
          Week {CURRENT_WEEK} matchup (demo schedule)
        </h2>
        {opponent && defense ? (
          <>
            <p className="mt-2 text-zinc-700 dark:text-zinc-300">
              Opponent:{" "}
              <span className="font-semibold text-zinc-900 dark:text-zinc-50">
                {opponent.city} {opponent.name}
              </span>
            </p>
            {tip ? (
              <p className="mt-4 rounded-xl border border-[#c9a227]/30 bg-[#c9a227]/5 p-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                <span className="font-semibold text-[#0c3b2e] dark:text-[#c9a227]">Fantasy angle: </span>
                {tip}
              </p>
            ) : null}
            <div className="mt-6 space-y-4">
              <BarRow label="Zone" value={defense.zoneRate} color="bg-sky-500/80" />
              <BarRow label="Man" value={defense.manRate} color="bg-amber-500/80" />
              <BarRow label="Blitz tendency" value={defense.blitzRate} color="bg-rose-500/80" />
            </div>
            {defense.cover2Pct != null && defense.cover3Pct != null ? (
              <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
                Shell mix (est.): Cover 2–style ~{formatPct(defense.cover2Pct)} · Cover 3–style ~
                {formatPct(defense.cover3Pct)}
              </p>
            ) : null}
            <p className="mt-4 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">{defense.summary}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-zinc-600 dark:text-zinc-400">
              {defense.vsPassRank != null ? (
                <span>
                  Pass D rank (demo): <strong className="text-zinc-900 dark:text-zinc-200">#{defense.vsPassRank}</strong>
                </span>
              ) : null}
              {defense.vsRushRank != null ? (
                <span>
                  Rush D rank (demo): <strong className="text-zinc-900 dark:text-zinc-200">#{defense.vsRushRank}</strong>
                </span>
              ) : null}
            </div>
            <div className="mt-8">
              <MatchupConfidence
                playerName={player.name}
                position={player.position}
                blitzRate={defense.blitzRate}
                zoneRate={defense.zoneRate}
              />
            </div>
          </>
        ) : (
          <p className="mt-2 text-sm text-zinc-500">
            No seeded game for this team in week {CURRENT_WEEK}. Add a matchup in the database to see opponent
            tendencies here.
          </p>
        )}
      </section>
    </div>
  );
}

function BarRow({ label, value, color }: { label: string; value: number; color: string }) {
  const pct = Math.min(100, Math.max(0, Math.round(value * 100)));
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs font-medium text-zinc-600 dark:text-zinc-400">
        <span>{label}</span>
        <span className="tabular-nums">{pct}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className={`h-full rounded-full transition-all ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
