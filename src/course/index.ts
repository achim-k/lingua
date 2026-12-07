import type { Course } from "../types.ts";
import { german } from "./de/index.ts";
import { portuguese } from "./pt/index.ts";

/** Every course pack the app offers, in switcher order. The first is the default. */
export const courses: readonly Course[] = [portuguese, german];
