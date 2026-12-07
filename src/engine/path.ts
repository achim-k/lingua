import type { Course, Unit } from "../types.ts";
import { courseHref } from "./active.ts";
import { type Progress, store } from "./storage.ts";

/** One stop on the fixed course path. */
export type Stop =
  | { key: string; type: "lesson"; id: number; unit: Unit }
  | { key: string; type: "checkpoint"; id: number; unit: Unit }
  | { key: "final"; type: "final" };

/** Lessons of each unit, then the unit's checkpoint, then the final test. */
export function coursePath(course: Course): Stop[] {
  const stops: Stop[] = [];
  for (const unit of course.units) {
    for (const id of unit.lessons) stops.push({ key: `l${id}`, type: "lesson", id, unit });
    stops.push({ key: `c${unit.id}`, type: "checkpoint", id: unit.id, unit });
  }
  if (course.final !== false) stops.push({ key: "final", type: "final" });
  return stops;
}

export const passMark = (course: Course, stop: Stop): number =>
  stop.type === "lesson" ? course.lessonPass : course.testPass;

export function isPassed(course: Course, stop: Stop, progress: Progress = store.progress): boolean {
  const r = progress.items[stop.key];
  return !!r && r.best >= passMark(course, stop);
}

export function isUnlocked(course: Course, path: readonly Stop[], index: number): boolean {
  if (store.settings.unlockAll || index === 0) return true;
  const prev = path[index - 1];
  return prev ? isPassed(course, prev) : true;
}

export const stopHref = (stop: Stop): string =>
  courseHref(stop.type === "lesson" ? `l/${stop.id}` : stop.type === "checkpoint" ? `c/${stop.id}` : "final");
