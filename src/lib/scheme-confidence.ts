/**
 * Heuristic confidence scores (0–100) for how favorable common defensive looks
 * tend to be for fantasy scoring by position. Tuned off-season PPG nudges the row
 * so elite profiles read hotter than replacement-level ones. Demo only — not a model.
 */

export const DEFENSIVE_SCHEMES = [
  { id: "cover2", label: "Cover 2 (two-high)" },
  { id: "cover3", label: "Cover 3 (three-deep)" },
  { id: "man", label: "Man coverage" },
  { id: "blitz", label: "Blitz-heavy" },
  { id: "zoneHeavy", label: "Zone-heavy (soft underneath)" },
] as const;

type SchemeId = (typeof DEFENSIVE_SCHEMES)[number]["id"];

type PosKey = "QB" | "RB" | "WR" | "TE";

/** Baseline fantasy PPG used to normalize a player’s season number within position. */
const POSITION_BASELINE_PPG: Record<PosKey, number> = {
  QB: 20.5,
  RB: 18.0,
  WR: 15.5,
  TE: 12.5,
};

/** Base confidence by position × scheme before PPG adjustment. */
const BASE: Record<PosKey, Record<SchemeId, number>> = {
  QB: {
    cover2: 71,
    cover3: 73,
    man: 64,
    blitz: 58,
    zoneHeavy: 74,
  },
  RB: {
    cover2: 77,
    cover3: 79,
    man: 69,
    blitz: 63,
    zoneHeavy: 81,
  },
  WR: {
    cover2: 74,
    cover3: 71,
    man: 78,
    blitz: 66,
    zoneHeavy: 73,
  },
  TE: {
    cover2: 73,
    cover3: 72,
    man: 71,
    blitz: 64,
    zoneHeavy: 76,
  },
};

function normalizePosition(position: string): PosKey {
  const p = position.trim().toUpperCase();
  if (p === "QB" || p === "RB" || p === "WR" || p === "TE") return p;
  return "WR";
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export type SchemeConfidenceRow = {
  id: SchemeId;
  label: string;
  score: number;
  band: "strong" | "neutral" | "thin";
};

function bandForScore(score: number): SchemeConfidenceRow["band"] {
  if (score >= 72) return "strong";
  if (score >= 58) return "neutral";
  return "thin";
}

/**
 * Returns one confidence score per defensive scheme for this offensive player.
 * When `fantasyPPG` is set, scores shift slightly with recent output vs position baseline.
 */
export function getOffensiveSchemeConfidenceScores(input: {
  position: string;
  fantasyPPG?: number | null;
}): SchemeConfidenceRow[] {
  const pos = normalizePosition(input.position);
  const baseline = POSITION_BASELINE_PPG[pos];
  const ppg = input.fantasyPPG;
  const delta =
    typeof ppg === "number" && Number.isFinite(ppg) ? clamp((ppg - baseline) * 1.15, -12, 12) : 0;

  return DEFENSIVE_SCHEMES.map(({ id, label }) => {
    const raw = BASE[pos][id] + delta;
    const score = Math.round(clamp(raw, 0, 100));
    return {
      id,
      label,
      score,
      band: bandForScore(score),
    };
  });
}
