export interface Day {
  date: string;
  count: number;
}

export function contributionStats(days: Day[]) {
  let run = 0;
  let longest = 0;
  let best: Day | null = null;
  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
    if (day.count > 0 && (!best || day.count > best.count)) best = day;
  }

  // An empty today does not end the current streak yet.
  const counted = days.at(-1)?.count === 0 ? days.slice(0, -1) : days;
  let current = 0;
  for (let i = counted.length - 1; i >= 0 && counted[i].count > 0; i--) current++;

  return { total: days.reduce((sum, d) => sum + d.count, 0), longest, current, best };
}
