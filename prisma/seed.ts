import "dotenv/config";
import { hash } from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SEASON = 2026;

async function main() {
  await prisma.matchup.deleteMany();
  await prisma.fantasyStat.deleteMany();
  await prisma.player.deleteMany();
  await prisma.defenseProfile.deleteMany();
  await prisma.team.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.create({
    data: {
      email: "demo@gridironiq.app",
      name: "Demo Fan",
      passwordHash: await hash("demo123456", 12),
    },
  });

  const teams = await prisma.team.createManyAndReturn({
    data: [
      { city: "Buffalo", name: "Bills", abbr: "BUF", conference: "AFC", division: "East" },
      { city: "Kansas City", name: "Chiefs", abbr: "KC", conference: "AFC", division: "West" },
      { city: "Baltimore", name: "Ravens", abbr: "BAL", conference: "AFC", division: "North" },
      { city: "San Francisco", name: "49ers", abbr: "SF", conference: "NFC", division: "West" },
      { city: "Dallas", name: "Cowboys", abbr: "DAL", conference: "NFC", division: "East" },
      { city: "Philadelphia", name: "Eagles", abbr: "PHI", conference: "NFC", division: "East" },
      { city: "Detroit", name: "Lions", abbr: "DET", conference: "NFC", division: "North" },
      { city: "Green Bay", name: "Packers", abbr: "GB", conference: "NFC", division: "North" },
    ],
  });

  const byAbbr = Object.fromEntries(teams.map((t) => [t.abbr, t]));

  const defenseData: Record<
    string,
    {
      zoneRate: number;
      manRate: number;
      blitzRate: number;
      cover2Pct: number;
      cover3Pct: number;
      summary: string;
      vsPassRank: number;
      vsRushRank: number;
    }
  > = {
    BUF: {
      zoneRate: 0.58,
      manRate: 0.22,
      blitzRate: 0.35,
      cover2Pct: 0.28,
      cover3Pct: 0.34,
      summary:
        "Buffalo mixes zone with one of the league’s higher blitz rates. Quarterbacks see condensed pockets; outside receivers often see soft spots against Cover 2 shells.",
      vsPassRank: 4,
      vsRushRank: 12,
    },
    KC: {
      zoneRate: 0.62,
      manRate: 0.18,
      blitzRate: 0.28,
      cover2Pct: 0.3,
      cover3Pct: 0.38,
      summary:
        "Kansas City leans zone-heavy with simulated pressure. Running backs and tight ends can find space underneath when linebackers widen in Cover 3.",
      vsPassRank: 8,
      vsRushRank: 18,
    },
    BAL: {
      zoneRate: 0.52,
      manRate: 0.3,
      blitzRate: 0.42,
      cover2Pct: 0.22,
      cover3Pct: 0.3,
      summary:
        "Baltimore brings extra rushers often and plays more man behind it. Deep shots can be risky; quick game and RB screens tend to earn steady yards.",
      vsPassRank: 3,
      vsRushRank: 9,
    },
    SF: {
      zoneRate: 0.55,
      manRate: 0.28,
      blitzRate: 0.26,
      cover2Pct: 0.26,
      cover3Pct: 0.36,
      summary:
        "San Francisco’s shell keeps everything in front. Slot receivers and move tight ends get volume in the intermediate middle against zone droppers.",
      vsPassRank: 2,
      vsRushRank: 5,
    },
    DAL: {
      zoneRate: 0.48,
      manRate: 0.35,
      blitzRate: 0.32,
      cover2Pct: 0.24,
      cover3Pct: 0.28,
      summary:
        "Dallas toggles man on key downs with a solid four-man rush. Isolation routes outside can win; quarterbacks need to diagnose the blitz early.",
      vsPassRank: 11,
      vsRushRank: 14,
    },
    PHI: {
      zoneRate: 0.5,
      manRate: 0.32,
      blitzRate: 0.38,
      cover2Pct: 0.25,
      cover3Pct: 0.32,
      summary:
        "Philadelphia pressures with athletic fronts. Tight ends and backs in protection often chip before releasing into the flat against zone.",
      vsPassRank: 6,
      vsRushRank: 7,
    },
    DET: {
      zoneRate: 0.54,
      manRate: 0.26,
      blitzRate: 0.3,
      cover2Pct: 0.27,
      cover3Pct: 0.35,
      summary:
        "Detroit plays balanced coverage with aggressive red-zone blitzes. Vertical receivers see fewer clean shots; efficiency comes from play-action and crossers.",
      vsPassRank: 9,
      vsRushRank: 3,
    },
    GB: {
      zoneRate: 0.57,
      manRate: 0.24,
      blitzRate: 0.29,
      cover2Pct: 0.29,
      cover3Pct: 0.37,
      summary:
        "Green Bay keeps safeties deep and forces offenses to march. Running backs with receiving chops see steady check-down volume in softer zones.",
      vsPassRank: 15,
      vsRushRank: 20,
    },
  };

  for (const abbr of Object.keys(defenseData)) {
    const t = byAbbr[abbr];
    const d = defenseData[abbr];
    await prisma.defenseProfile.create({
      data: {
        teamId: t.id,
        zoneRate: d.zoneRate,
        manRate: d.manRate,
        blitzRate: d.blitzRate,
        cover2Pct: d.cover2Pct,
        cover3Pct: d.cover3Pct,
        summary: d.summary,
        vsPassRank: d.vsPassRank,
        vsRushRank: d.vsRushRank,
      },
    });
  }

  const players: Array<{
    abbr: string;
    name: string;
    position: string;
    number: number;
    fantasyPPG: number;
    seasonPoints: number;
    gamesPlayed: number;
    notes: string;
  }> = [
    {
      abbr: "BUF",
      name: "Josh Allen",
      position: "QB",
      number: 17,
      fantasyPPG: 24.2,
      seasonPoints: 387,
      gamesPlayed: 16,
      notes: "Elite rushing floor; big-play variance vs heavy blitz.",
    },
    {
      abbr: "KC",
      name: "Patrick Mahomes",
      position: "QB",
      number: 15,
      fantasyPPG: 21.8,
      seasonPoints: 349,
      gamesPlayed: 16,
      notes: "Efficient passer; benefits when defenses play zone two-high.",
    },
    {
      abbr: "BAL",
      name: "Lamar Jackson",
      position: "QB",
      number: 8,
      fantasyPPG: 22.5,
      seasonPoints: 360,
      gamesPlayed: 16,
      notes: "Designed runs spike vs man coverage and light boxes.",
    },
    {
      abbr: "SF",
      name: "Christian McCaffrey",
      position: "RB",
      number: 23,
      fantasyPPG: 22.1,
      seasonPoints: 354,
      gamesPlayed: 16,
      notes: "Pass-game usage spikes vs zone-heavy defenses.",
    },
    {
      abbr: "DET",
      name: "Jahmyr Gibbs",
      position: "RB",
      number: 0,
      fantasyPPG: 18.4,
      seasonPoints: 294,
      gamesPlayed: 16,
      notes: "Breakaway speed; screen game opens vs aggressive fronts.",
    },
    {
      abbr: "DAL",
      name: "CeeDee Lamb",
      position: "WR",
      number: 88,
      fantasyPPG: 19.6,
      seasonPoints: 314,
      gamesPlayed: 16,
      notes: "Target hog; wins in man and on intermediate crossers.",
    },
    {
      abbr: "PHI",
      name: "Jalen Hurts",
      position: "QB",
      number: 1,
      fantasyPPG: 20.6,
      seasonPoints: 330,
      gamesPlayed: 16,
      notes: "Rushing equity in the red zone; RPO and QB run answers vs aggressive fronts.",
    },
    {
      abbr: "PHI",
      name: "A.J. Brown",
      position: "WR",
      number: 11,
      fantasyPPG: 17.9,
      seasonPoints: 286,
      gamesPlayed: 16,
      notes: "Physical X receiver; contested catches vs single-high.",
    },
    {
      abbr: "GB",
      name: "Jayden Reed",
      position: "WR",
      number: 11,
      fantasyPPG: 12.3,
      seasonPoints: 197,
      gamesPlayed: 16,
      notes: "Slot volume; easy alignment vs zone teams.",
    },
    {
      abbr: "KC",
      name: "Travis Kelce",
      position: "TE",
      number: 87,
      fantasyPPG: 14.1,
      seasonPoints: 226,
      gamesPlayed: 16,
      notes: "Middle-of-field dominator vs Cover 2 hole zones.",
    },
  ];

  for (const p of players) {
    const team = byAbbr[p.abbr];
    const player = await prisma.player.create({
      data: {
        teamId: team.id,
        name: p.name,
        position: p.position,
        number: p.number,
      },
    });
    await prisma.fantasyStat.create({
      data: {
        playerId: player.id,
        season: SEASON,
        gamesPlayed: p.gamesPlayed,
        fantasyPPG: p.fantasyPPG,
        seasonPoints: p.seasonPoints,
        notes: p.notes,
      },
    });
  }

  await prisma.matchup.createMany({
    data: [
      { week: 1, season: SEASON, homeTeamId: byAbbr["KC"].id, awayTeamId: byAbbr["BUF"].id },
      { week: 1, season: SEASON, homeTeamId: byAbbr["BAL"].id, awayTeamId: byAbbr["SF"].id },
      { week: 1, season: SEASON, homeTeamId: byAbbr["PHI"].id, awayTeamId: byAbbr["DAL"].id },
      { week: 1, season: SEASON, homeTeamId: byAbbr["DET"].id, awayTeamId: byAbbr["GB"].id },
    ],
  });

  console.log("Seed complete: demo user demo@gridironiq.app / demo123456");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
