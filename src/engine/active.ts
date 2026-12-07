import type { Course, UiStrings } from "../types.ts";

let current: Course | null = null;

/** Makes a course the one the engine works with (UI words, accent keys, voices). */
export function setActiveCourse(course: Course): void {
  current = course;
}

export function activeCourse(): Course {
  if (!current) throw new Error("No active course");
  return current;
}

export const ui = (): UiStrings => activeCourse().ui;

/** Link inside the active course: courseHref() is its home, courseHref("l/3") lesson 3. */
export const courseHref = (sub = ""): string => `#/${activeCourse().id}${sub ? `/${sub}` : ""}`;
