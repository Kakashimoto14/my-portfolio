/** A small timetable solver for the home page demo. ClassSync itself uses OR-Tools CP-SAT. */
export type ClassItem = { id: string; name: string; section: string; teacher: string };
export type Placement = { room: number; slot: number };
export type Timetable = Record<string, Placement>;

export const ROOMS = ["Lab 1", "Lab 2", "Room 204"] as const;
export const SLOTS = ["8:00", "9:30", "11:00", "1:00", "2:30"] as const;

export const classes: ClassItem[] = [
  { id: "db", name: "Databases", section: "3A", teacher: "Cruz" },
  { id: "hci", name: "HCI", section: "3A", teacher: "Reyes" },
  { id: "net", name: "Networks", section: "3A", teacher: "Santos" },
  { id: "web", name: "Web dev", section: "3B", teacher: "Cruz" },
  { id: "sec", name: "Security", section: "3B", teacher: "Santos" },
  { id: "app", name: "App dev", section: "3B", teacher: "Lim" },
  { id: "alg", name: "Algorithms", section: "2A", teacher: "Reyes" },
  { id: "oop", name: "OOP", section: "2A", teacher: "Lim" },
  { id: "sys", name: "Systems", section: "2A", teacher: "Cruz" },
  { id: "sta", name: "Statistics", section: "2B", teacher: "Santos" },
];

export function clash(a: ClassItem, pa: Placement, b: ClassItem, pb: Placement): boolean {
  return pa.slot === pb.slot && (pa.room === pb.room || a.section === b.section || a.teacher === b.teacher);
}

export function clashingIds(timetable: Timetable): Set<string> {
  const ids = new Set<string>();
  classes.forEach((a, i) => {
    for (const b of classes.slice(i + 1)) {
      const pa = timetable[a.id];
      const pb = timetable[b.id];
      if (pa && pb && clash(a, pa, b, pb)) ids.add(a.id).add(b.id);
    }
  });
  return ids;
}

function shuffled<T>(items: T[], random: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

const cells: Placement[] = ROOMS.flatMap((_, room) => SLOTS.map((__, slot) => ({ room, slot })));

/** Every class in its own cell, with no regard for sections or teachers. */
export function scramble(random: () => number = Math.random): Timetable {
  const order = shuffled(cells, random);
  return Object.fromEntries(classes.map((item, index) => [item.id, order[index] as Placement]));
}

/** Backtracking search. Returns the timetable and how many placements it tried. */
export function solve(random: () => number = Math.random): { timetable: Timetable; tried: number } | null {
  const timetable: Timetable = {};
  let tried = 0;

  function place(index: number): boolean {
    const item = classes[index];
    if (!item) return true;
    for (const cell of shuffled(cells, random)) {
      tried++;
      const fits = classes.slice(0, index).every((other) => {
        const at = timetable[other.id];
        return !at || !clash(item, cell, other, at);
      });
      if (!fits) continue;
      timetable[item.id] = cell;
      if (place(index + 1)) return true;
      delete timetable[item.id];
    }
    return false;
  }

  return place(0) ? { timetable, tried } : null;
}
