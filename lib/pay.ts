/**
 * The core of SuweldoPulse's calcPay, reduced to what the home page demo needs.
 * Philippine rules: 10% night differential from 10 PM to 6 AM, overtime after 8 hours at 1.25x
 * (1.30x on holidays), and a holiday multiplier that changes at midnight.
 */
const DAY = 1440;
const NIGHT_RATE = 0.1;
const OVERTIME_AFTER = 8 * 60;

export type PayInput = {
  /** Minutes after midnight, 0 to 1439. */
  start: number;
  /** Minutes worked, up to 1440. */
  length: number;
  rate: number;
  multiplier: number;
  nextDayMultiplier: number;
};

export type PayResult = { base: number; night: number; overtime: number; total: number; nightMinutes: number; overtimeMinutes: number };

function overlap(a: number, b: number, from: number, to: number): number {
  return Math.max(0, Math.min(b, to) - Math.max(a, from));
}

/** Night minutes inside [a, b), measured from midnight of the first day. */
export function nightMinutes(a: number, b: number): number {
  return overlap(a, b, 0, 360) + overlap(a, b, 1320, DAY + 360) + overlap(a, b, DAY + 1320, 2 * DAY + 360);
}

const cents = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

export function calculatePay({ start, length, rate, multiplier, nextDayMultiplier }: PayInput): PayResult {
  const end = start + length;
  const segments: [number, number, number][] =
    end > DAY
      ? [
          [start, DAY, multiplier],
          [DAY, end, nextDayMultiplier],
        ]
      : [[start, end, multiplier]];

  let worked = 0;
  let base = 0;
  let overtime = 0;
  let night = 0;
  let nightTotal = 0;
  let overtimeMinutes = 0;

  for (const [from, to, dayMultiplier] of segments) {
    const perMinute = (rate * dayMultiplier) / 60;
    const overtimeRate = perMinute * (dayMultiplier > 1 ? 1.3 : 1.25);
    const regular = Math.min(to - from, Math.max(0, OVERTIME_AFTER - worked));
    const extra = to - from - regular;
    const split = from + regular;
    const nightRegular = nightMinutes(from, split);
    const nightExtra = nightMinutes(split, to);

    base += regular * perMinute;
    overtime += extra * overtimeRate;
    night += (nightRegular * perMinute + nightExtra * overtimeRate) * NIGHT_RATE;
    nightTotal += nightRegular + nightExtra;
    overtimeMinutes += extra;
    worked += to - from;
  }

  return {
    base: cents(base),
    night: cents(night),
    overtime: cents(overtime),
    total: cents(base + overtime + night),
    nightMinutes: nightTotal,
    overtimeMinutes,
  };
}

export function formatClock(minutes: number): string {
  const inDay = ((minutes % DAY) + DAY) % DAY;
  const hour = Math.floor(inDay / 60);
  const minute = String(inDay % 60).padStart(2, "0");
  return `${hour % 12 || 12}:${minute} ${hour < 12 ? "AM" : "PM"}`;
}
