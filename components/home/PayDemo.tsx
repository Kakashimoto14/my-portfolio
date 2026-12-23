"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/motion/useMotion";
import { calculatePay, formatClock } from "@/lib/pay";

const SPAN = 36 * 60;
const percent = (minutes: number) => `${(minutes / SPAN) * 100}%`;
const peso = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });

/** Counts from the last value to the next one, so a change reads as a change. */
function useCounted(value: number): number {
  const motion = useMotion();
  const [shown, setShown] = useState(value);
  const shownRef = useRef(value);

  useEffect(() => {
    const from = shownRef.current;
    const began = performance.now();
    let frame = requestAnimationFrame(function step(time) {
      const progress = motion ? Math.min(1, Math.max(0, time - began) / 260) : 1;
      shownRef.current = from + (value - from) * (1 - (1 - progress) ** 3);
      setShown(shownRef.current);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [value, motion]);

  return shown;
}

export function PayDemo() {
  const [start, setStart] = useState(22 * 60);
  const [length, setLength] = useState(9 * 60);
  const [rate, setRate] = useState(100);
  const [holiday, setHoliday] = useState(true);

  const pay = calculatePay({ start, length, rate, multiplier: 1, nextDayMultiplier: holiday ? 2 : 1 });
  const total = useCounted(pay.total);
  const end = start + length;
  const regularEnd = Math.min(end, start + 480);

  return (
    <div className="demo">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h3 className="display text-3xl">what does this shift pay?</h3>
        <p className="text-soft">The rules inside SuweldoPulse</p>
      </div>

      <div className="shift" aria-hidden="true">
        <span className="shift-night" style={{ left: 0, width: percent(360) }} />
        <span className="shift-night" style={{ left: percent(1320), width: percent(480) }} />
        {holiday && <span className="shift-holiday" style={{ left: percent(1440), right: 0 }} />}
        <span className="shift-block" style={{ left: percent(start), width: percent(regularEnd - start) }} />
        {end > regularEnd && (
          <span className="shift-block is-overtime" style={{ left: percent(regularEnd), width: percent(end - regularEnd) }} />
        )}
        <span className="shift-midnight" style={{ left: percent(1440) }}>
          midnight
        </span>
      </div>
      <p className="mt-3">
        {formatClock(start)} to {formatClock(end)}
        {end > 1440 ? " the next day" : ""}
        <span className="text-soft">
          {pay.nightMinutes > 0 && `, ${pay.nightMinutes / 60} h at night`}
          {pay.overtimeMinutes > 0 && `, ${pay.overtimeMinutes / 60} h overtime`}
        </span>
      </p>

      <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        <label>
          <span className="mb-2 block font-medium">Start time</span>
          <input
            type="range"
            min={0}
            max={1410}
            step={30}
            value={start}
            aria-valuetext={formatClock(start)}
            onChange={(event) => setStart(Number(event.target.value))}
          />
        </label>
        <label>
          <span className="mb-2 block font-medium">Hours worked</span>
          <input
            type="range"
            min={240}
            max={720}
            step={30}
            value={length}
            aria-valuetext={`${length / 60} hours`}
            onChange={(event) => setLength(Number(event.target.value))}
          />
        </label>
        <label>
          <span className="mb-2 block font-medium">Hourly rate, ₱</span>
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={10000}
            value={rate || ""}
            className="field"
            onChange={(event) => setRate(Math.min(10000, Math.max(0, Number(event.target.value) || 0)))}
          />
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-3 self-end">
          <input type="checkbox" role="switch" className="switch" checked={holiday} onChange={(event) => setHoliday(event.target.checked)} />
          <span className="font-medium">Next day is a regular holiday</span>
        </label>
      </div>

      <dl className="demo-lines">
        <div>
          <dt>Hours, with holiday rate</dt>
          <dd>{peso.format(pay.base)}</dd>
        </div>
        <div>
          <dt>Overtime</dt>
          <dd>{peso.format(pay.overtime)}</dd>
        </div>
        <div>
          <dt>Night differential</dt>
          <dd>{peso.format(pay.night)}</dd>
        </div>
      </dl>
      <p className="mt-auto flex flex-wrap items-baseline justify-between gap-x-4 pt-5">
        <span className="font-medium">Gross pay</span>
        <output className="numeral lit text-6xl sm:text-7xl">{peso.format(total)}</output>
      </p>
    </div>
  );
}
