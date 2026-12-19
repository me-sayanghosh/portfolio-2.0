import { MILESTONES } from './timeline';

export const RECAP_YEARS = [...new Set(MILESTONES.map((m) => m.year))].sort((a, b) => b - a);

export const milestonesFor = (year: number) => MILESTONES.filter((m) => m.year === year);
