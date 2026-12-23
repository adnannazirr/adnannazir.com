export type Task = { people: number; minutes: number; times: number; rate: number; share: number; build: number };
/** Holidays, leave and sick days taken out. */
export const WEEKS = 46;

export function price({ people, minutes, times, rate, share, build }: Task) {
  const hours = (people * minutes * times * WEEKS) / 60;
  const cost = hours * rate;
  const saved = (cost * share) / 100;
  return { hours, days: hours / 8, cost, saved, paybackWeeks: saved > 0 ? (build / saved) * WEEKS : Infinity, firstYear: saved - build };
}
