import type { DefenseProfile, Matchup, Team } from "@prisma/client";

export const CURRENT_WEEK = 1;
export const CURRENT_SEASON = 2026;

export type MatchupWithTeams = Matchup & {
  homeTeam: Team;
  awayTeam: Team;
};

/** Opponent team in the seeded schedule for the given team, if any. */
export function opponentFromSchedule(
  matchups: MatchupWithTeams[],
  teamId: string,
): Team | null {
  for (const m of matchups) {
    if (m.homeTeamId === teamId) return m.awayTeam;
    if (m.awayTeamId === teamId) return m.homeTeam;
  }
  return null;
}

export function formatPct(n: number) {
  return `${Math.round(n * 100)}%`;
}

export function fantasyTip(position: string, profile: DefenseProfile): string {
  const blitz = profile.blitzRate >= 0.33;
  const zoneHeavy = profile.zoneRate >= profile.manRate + 0.1;

  if (position === "QB") {
    if (blitz)
      return "Heavy blitz tendency: expect condensed pockets — prioritize QBs who get the ball out fast or add value with legs.";
    if (zoneHeavy)
      return "Zone-heavy defense: intermediate throws and check-downs often stay efficient; deep shots can be spottier.";
    return "More man coverage: isolation routes and athletic WRs can win one-on-one; watch for pressure with fewer zone droppers.";
  }
  if (position === "RB") {
    if (zoneHeavy)
      return "Zone-heavy look: pass-catching backs and screen games often find space underneath linebackers.";
    return "This defense mixes man — RBs who win routes vs linebackers can see extra targets.";
  }
  if (position === "WR" || position === "TE") {
    if (zoneHeavy)
      return "Zone shells open voids in the middle — slot and move TEs often eat vs two-high looks.";
    return "Man-heavy weeks favor separators and contested-catch artists on the outside.";
  }
  return "Matchup context is baked into the defensive profile below — adjust expectations if game script shifts.";
}
