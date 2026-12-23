"use client";

import { useState } from "react";
import { classes, clashingIds, ROOMS, scramble, SLOTS, solve, type Timetable } from "@/lib/solver";

/** A fixed starting mess, so the server and the browser draw the same thing. */
const initial: Timetable = {
  db: { room: 0, slot: 0 },
  hci: { room: 1, slot: 0 },
  net: { room: 2, slot: 1 },
  web: { room: 2, slot: 0 },
  sec: { room: 0, slot: 1 },
  app: { room: 1, slot: 3 },
  alg: { room: 0, slot: 3 },
  oop: { room: 2, slot: 3 },
  sys: { room: 1, slot: 4 },
  sta: { room: 1, slot: 1 },
};

export function SolverDemo() {
  const [timetable, setTimetable] = useState(initial);
  const [tried, setTried] = useState<number | null>(null);
  const clashes = clashingIds(timetable);

  return (
    <div className="demo">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h3 className="display text-3xl">can this timetable work?</h3>
        <p className="text-soft">The idea behind ClassSync</p>
      </div>
      <p className="text-soft mt-3 max-w-[56ch]">
        Two classes clash when they share a time and also a section or a teacher. Mix them up, then let the solver sort
        it out.
      </p>

      <div className="timetable" style={{ "--rooms": ROOMS.length, "--slots": SLOTS.length } as React.CSSProperties}>
        {ROOMS.map((room, index) => (
          <span key={room} className="timetable-room" style={{ gridColumn: index + 2 }}>
            {room}
          </span>
        ))}
        {SLOTS.map((slot, index) => (
          <span key={slot} className="timetable-slot" style={{ gridRow: index + 2 }}>
            {slot}
          </span>
        ))}
        <ul className="timetable-area">
          {classes.map((item) => {
            const place = timetable[item.id];
            if (!place) return null;
            const bad = clashes.has(item.id);
            return (
              <li
                key={item.id}
                className={`lesson ${bad ? "is-clash" : ""}`}
                style={{ "--col": place.room, "--row": place.slot } as React.CSSProperties}
              >
                <span className="lesson-inner">
                  <span className="font-semibold">{item.name}</span>
                  <span>
                    {item.section}, {item.teacher}
                    {bad && <span className="sr-only">, clash</span>}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
        <p role="status">
          {clashes.size > 0 ? (
            <span className="text-ember font-semibold">{clashes.size} classes clash</span>
          ) : (
            <span className="font-semibold">No clashes</span>
          )}
          {clashes.size === 0 && tried !== null && <span className="text-soft">, solved after {tried} tries</span>}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            className="button cursor-pointer"
            onClick={() => {
              setTimetable(scramble());
              setTried(null);
            }}
          >
            Mix it up
          </button>
          <button
            type="button"
            className="button button-solid cursor-pointer"
            onClick={() => {
              const result = solve();
              if (!result) return;
              setTimetable(result.timetable);
              setTried(result.tried);
            }}
          >
            Solve it
          </button>
        </div>
      </div>
    </div>
  );
}
