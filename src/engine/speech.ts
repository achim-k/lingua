import type { DialogueLine } from "../types.ts";
import { type Gender, speakerGenders } from "./gender.ts";
import { store } from "./storage.ts";
import { $$, esc } from "./util.ts";

const synth: SpeechSynthesis | null = "speechSynthesis" in window ? window.speechSynthesis : null;
let lang = "pt-BR";
let voices: SpeechSynthesisVoice[] = [];

export function setSpeechLang(tag: string): void {
  lang = tag;
  loadVoices();
}

export function loadVoices(): SpeechSynthesisVoice[] {
  if (!synth) return [];
  const base = lang.split("-")[0] ?? lang;
  const all = synth.getVoices().filter((v) => v.lang.toLowerCase().startsWith(base.toLowerCase()));
  const exact = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase();
  voices = [...all.filter(exact), ...all.filter((v) => !exact(v))];
  return voices;
}
if (synth) {
  loadVoices();
  synth.addEventListener("voiceschanged", () => loadVoices());
}

export const speechSupported = (): boolean => synth !== null;
export const availableVoices = (): readonly SpeechSynthesisVoice[] => voices;
export const mainVoice = (): SpeechSynthesisVoice | null =>
  voices.find((v) => v.voiceURI === store.settings.voices[lang]) ?? voices[0] ?? null;

/** Remembers the chosen voice for the current language. */
export function chooseVoice(uri: string): void {
  store.settings.voices[lang] = uri;
  store.saveSettings();
}

const FEMALE_VOICE =
  /\b(female|weiblich|feminina|francisca|thalita|brenda|elza|giovanna|leila|leticia|letícia|manuela|yara|luciana|joana|fernanda|vit[oó]ria|maria|camila|raquel|katja|amala|elke|gisela|klarissa|louisa|maja|tanja|seraphina|ingrid|anna|petra|helena|sandy|shelley|grandma|marlene|vicki|hedda|google)\b/i;
const MALE_VOICE =
  /\b(male|männlich|masculino|antonio|ant[oô]nio|donato|fabio|humberto|julio|nicolau|valerio|daniel|felipe|conrad|killian|bernd|christoph|kasper|klaus|ralf|florian|markus|yannick|martin|hans|stefan|eddy|grandpa|reed|rocko|ricardo|thiago)\b/i;

/**
 * Guesses a voice's gender from its name ("Microsoft Katja", "Luciana", "… Male"). Null when the
 * name gives no hint, as with most Android voices.
 */
export function voiceGender(v: SpeechSynthesisVoice): Gender | null {
  const name = v.name.replace(/[-_]/g, " ");
  if (FEMALE_VOICE.test(name)) return "f";
  if (MALE_VOICE.test(name)) return "m";
  return null;
}

const gKey = (g: Gender): string => `${lang}:${g}`;

/** The voice chosen in Settings for female or male speakers, if any. */
export const chosenVoice = (g: Gender): SpeechSynthesisVoice | null =>
  voices.find((v) => v.voiceURI === store.settings.voices[gKey(g)]) ?? null;

/** Remembers the voice for female or male dialogue speakers ("" = automatic). */
export function chooseGenderVoice(g: Gender, uri: string): void {
  if (uri) store.settings.voices[gKey(g)] = uri;
  else delete store.settings.voices[gKey(g)];
  store.saveSettings();
}

interface Cast {
  voice: SpeechSynthesisVoice | null;
  pitch: number;
}

/**
 * Picks a voice for each speaker that matches their gender: the voice set in Settings, else the
 * main voice if it fits, else any installed voice of that gender. With no such voice the main voice
 * is pitched up or down. Two speakers of the same gender get different voices where possible.
 */
function castVoices(genders: Map<string, Gender | null>): Map<string, Cast> {
  const main = mainVoice();
  // Most default voices (Google, Android) are female, so an unknown voice counts as female.
  const mainGender = (main && voiceGender(main)) ?? "f";
  const exact = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-").toLowerCase() === lang.toLowerCase();
  const pool = (g: Gender): SpeechSynthesisVoice[] => {
    const chosen = chosenVoice(g);
    if (chosen) return [chosen];
    const fitting = voices.filter((v) => voiceGender(v) === g);
    const ordered = [...fitting.filter(exact), ...fitting.filter((v) => !exact(v))];
    if (main && voiceGender(main) === g) return [main, ...ordered.filter((v) => v !== main)];
    return ordered;
  };
  // Unknown speakers alternate with the speaker before them, so a dialogue never sounds like a monologue.
  const resolved = new Map<string, Gender>();
  let prev: Gender | null = null;
  for (const [s, g] of genders) {
    const v: Gender = g ?? (prev === "f" ? "m" : "f");
    resolved.set(s, v);
    prev = v;
  }
  const used: Record<Gender, number> = { f: 0, m: 0 };
  const cast = new Map<string, Cast>();
  for (const [s, g] of resolved) {
    const n = used[g]++;
    const options = pool(g);
    const voice = options.length ? (options[n % options.length] ?? null) : main;
    // Reusing a voice for a second speaker of the same gender: shift the pitch a little.
    const repeat = options.length ? Math.floor(n / options.length) : n;
    let pitch = repeat % 2 ? (g === "m" ? 0.88 : 1.12) : 1;
    // No voice of this gender: pitch the main voice down for men (up for women if it is male).
    if (!options.length && g !== mainGender)
      pitch = g === "m" ? ([0.7, 0.85][n % 2] ?? 0.7) : ([1.3, 1.15][n % 2] ?? 1.3);
    cast.set(s, { voice, pitch });
  }
  return cast;
}

let token = 0;
export function stopSpeech(): void {
  token++;
  synth?.cancel();
}

function speakOne(
  text: string,
  opts: { rate: number; voice: SpeechSynthesisVoice | null; pitch?: number },
): Promise<void> {
  return new Promise((resolve) => {
    if (!synth) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = opts.voice?.lang ?? lang;
    if (opts.voice) u.voice = opts.voice;
    u.rate = opts.rate;
    u.pitch = opts.pitch ?? 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    synth.speak(u);
  });
}

export function speak(text: string, slow = false): Promise<void> {
  stopSpeech();
  const s = store.settings;
  return speakOne(text, { rate: slow ? s.slow : s.rate, voice: mainVoice() });
}

/** Characters per second at rate 1, for estimating how long speech takes. */
const CHARS_PER_SECOND = 14;
const PAUSE_MS = 250;

/** Rough length in seconds of speaking these texts one after another at a speech rate. */
export function estimateSeconds(texts: readonly string[], rate: number, pauseMs = PAUSE_MS): number {
  const chars = texts.reduce((n, t) => n + t.length, 0);
  return chars / (CHARS_PER_SECOND * rate) + (texts.length * pauseMs) / 1000;
}

export interface DialogueOptions {
  slow?: boolean;
  /** Multiplies the normal rate (ignored when slow). */
  speed?: number;
  intro?: string;
  genders?: Readonly<Record<string, Gender>>;
  /** Called after each line with the number of lines spoken so far. */
  onLine?: (done: number) => void;
}

/** Fastest rate we ask for; most voices get hard to follow (or stop speeding up) beyond this. */
const MAX_RATE = 3;

/** Steps of the player's speed button (normal speed). */
export const SPEEDS: readonly number[] = [0.75, 1, 1.25, 1.5, 2];

/** Effective speech rate for a listening task. */
export const dialogueRate = (slow = false, speed = 1): number =>
  slow ? store.settings.slow : Math.min(store.settings.rate * speed, MAX_RATE);

/** Moves the normal speed to the next step (wrapping around) and returns it. Shared with Settings. */
export function nextSpeed(): number {
  const r = store.settings.rate;
  const next = SPEEDS.find((x) => x > r + 0.01) ?? SPEEDS[0] ?? 1;
  store.settings.rate = next;
  store.saveSettings();
  return next;
}

/** Speaks a dialogue line by line, each speaker with a voice that fits their gender. */
export async function speakDialogue(lines: readonly DialogueLine[], opts: DialogueOptions = {}): Promise<void> {
  stopSpeech();
  const mine = token;
  const { slow = false, speed = 1 } = opts;
  const cast = castVoices(speakerGenders(lines, opts.intro, opts.genders));
  const pause = slow ? PAUSE_MS : PAUSE_MS / speed;
  for (const [i, line] of lines.entries()) {
    if (mine !== token) return;
    const c = cast.get(line.s);
    // Read per line, so changing the speed while it plays applies from the next line.
    const rate = dialogueRate(slow, speed);
    await speakOne(line.t, { rate, voice: c?.voice ?? mainVoice(), pitch: c?.pitch ?? 1 });
    if (mine !== token) return;
    await new Promise((r) => setTimeout(r, pause));
    opts.onLine?.(i + 1);
  }
}

export const sayIcon =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

/** Speaker with a cross: sound off. */
export const mutedIcon =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

export const sayButton = (text: string): string =>
  `<button type="button" class="say" data-text="${esc(text)}" aria-label="Listen">${sayIcon}</button>`;

/** Give every element marked data-say a play button. */
export function wireSay(root: ParentNode): void {
  for (const el of $$<HTMLElement>("[data-say]", root)) {
    if (el.nextElementSibling?.classList.contains("say")) continue;
    el.insertAdjacentHTML("afterend", sayButton(el.dataset.say || el.textContent || ""));
  }
}

document.addEventListener("click", (e) => {
  const b = (e.target as Element | null)?.closest<HTMLElement>(".say");
  if (b?.dataset.text) void speak(b.dataset.text);
});
