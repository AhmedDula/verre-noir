import type { Scent, ScentFamily, ScentRoom, ScentWeight } from "./scents";

export interface ConsultAnswers {
  family: ScentFamily;
  weight: ScentWeight;
  room: ScentRoom;
}

const WEIGHT_ORDER: ScentWeight[] = ["light", "balanced", "deep"];

/**
 * Score one composition against the three consult answers.
 *
 * Family, weight and room each carry up to +2 (weight +1 when adjacent),
 * so no single answer decides alone: weight and room together can
 * and room (+2) together can outvote it: ask for leather that sits close
 * to skin in cold air and the answer is a light, cold composition, not
 * the leather. Every question changes some outcomes.
 */
export function scoreScent(scent: Scent, answers: ConsultAnswers): number {
  let total = 0;
  if (scent.family === answers.family) total += 2;

  const weightDistance = Math.abs(WEIGHT_ORDER.indexOf(scent.weight) - WEIGHT_ORDER.indexOf(answers.weight));
  if (weightDistance === 0) total += 2;
  else if (weightDistance === 1) total += 1;

  if (scent.room === answers.room) total += 2;
  return total;
}

/** Highest score wins; an exact family match breaks ties. */
export function pickScent(scents: Scent[], answers: ConsultAnswers): Scent {
  return [...scents].sort((a, b) => {
    const byScore = scoreScent(b, answers) - scoreScent(a, answers);
    if (byScore !== 0) return byScore;
    return Number(b.family === answers.family) - Number(a.family === answers.family);
  })[0];
}
