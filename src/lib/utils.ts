import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const TIME_UNITS: Array<[number, Intl.RelativeTimeFormatUnit | string]> = [
  [31536000, 'year'],
  [2592000, 'month'],
  [86400, 'day'],
  [3600, 'hour'],
  [60, 'minute'],
];

export function timeAgo(dateInput: string | Date | number): string {
  const date = dateInput instanceof Date ? dateInput : new Date(dateInput);
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

  if (Number.isNaN(seconds) || seconds < 30) {
    return 'just now';
  }

  for (const [unitSeconds, label] of TIME_UNITS) {
    const value = Math.floor(seconds / unitSeconds);
    if (value >= 1) {
      return `${value} ${value === 1 ? label : `${label}s`} ago`;
    }
  }

  return 'just now';
}
