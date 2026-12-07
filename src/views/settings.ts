import { activeCourse } from "../engine/active.ts";
import { ask } from "../engine/dialog.ts";
import type { Gender } from "../engine/gender.ts";
import {
  availableVoices,
  chooseGenderVoice,
  chooseVoice,
  chosenVoice,
  loadVoices,
  mainVoice,
  sayIcon,
  speak,
  voiceGender,
} from "../engine/speech.ts";
import { applyTheme, emptyProgress, type Progress, store } from "../engine/storage.ts";
import { $, $maybe, dayKey, esc } from "../engine/util.ts";

interface ExportFile {
  app: "lingua";
  v: 1;
  course: string;
  progress: Progress;
}

const isExport = (d: unknown): d is ExportFile =>
  typeof d === "object" &&
  d !== null &&
  (d as ExportFile).app === "lingua" &&
  typeof (d as ExportFile).progress?.items === "object";

/** Voice picker for female or male dialogue speakers. "Automatic" picks by the voice's name. */
function genderSelect(g: Gender, voices: readonly SpeechSynthesisVoice[]): string {
  const chosen = chosenVoice(g);
  const label = g === "f" ? "Female speakers" : "Male speakers";
  const tag = (v: SpeechSynthesisVoice) => {
    const vg = voiceGender(v);
    return vg ? ` · ${vg === "f" ? "female" : "male"}` : "";
  };
  return `<div class="field"><label for="voice-${g}">${label}</label><select id="voice-${g}">
    <option value="">Automatic</option>${voices
      .map(
        (v) =>
          `<option value="${esc(v.voiceURI)}" ${v === chosen ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)}${tag(v)})</option>`,
      )
      .join("")}</select></div>`;
}

export function renderSettings(): void {
  const course = activeCourse();
  loadVoices();
  const voices = availableVoices();
  const current = mainVoice();
  const s = store.settings;
  $("#view").innerHTML = `<h1>Settings</h1>
    <p class="muted">${esc(course.title)}. Voice and progress are kept separately for each course.</p>
    <section class="card">
      <h2>Listening</h2>
      ${
        voices.length
          ? `<div class="field"><label for="voice">Voice</label><select id="voice">${voices
              .map(
                (v) =>
                  `<option value="${esc(v.voiceURI)}" ${v === current ? "selected" : ""}>${esc(v.name)} (${esc(v.lang)})</option>`,
              )
              .join("")}</select></div>${genderSelect("f", voices)}${genderSelect("m", voices)}
            <p class="muted small">Dialogues use the female and male voice for matching speakers. If your device has
              only one voice, male speakers get a lower pitch.</p>`
          : `<p class="notice">No ${esc(course.ui.voiceName)} voice is installed on this device. Add "${esc(
              course.ui.voiceName,
            )}" in your system text-to-speech settings, then reopen the app.</p>`
      }
      <div class="field"><label for="rate">Normal speed: <span id="rv">${s.rate}</span></label>
        <input type="range" id="rate" min="0.5" max="2" step="0.05" value="${s.rate}"></div>
      <div class="field"><label for="slow">Slow speed: <span id="sv">${s.slow}</span></label>
        <input type="range" id="slow" min="0.4" max="1" step="0.05" value="${s.slow}"></div>
      <button type="button" class="btn small" id="test">${sayIcon} Test voice</button>
    </section>
    <section class="card">
      <h2>Appearance</h2>
      <div class="field"><label for="theme">Theme</label><select id="theme">${(
        [
          ["auto", "Automatic (like your device)"],
          ["light", "Light"],
          ["dark", "Dark"],
        ] as const
      )
        .map(([v, label]) => `<option value="${v}" ${s.theme === v ? "selected" : ""}>${label}</option>`)
        .join("")}</select></div>
    </section>
    <section class="card">
      <h2>Course</h2>
      <label class="switch"><input type="checkbox" id="unlock" ${s.unlockAll ? "checked" : ""}> Unlock all lessons (skip the fixed order)</label>
      <label class="switch"><input type="checkbox" id="acc" ${s.accents ? "checked" : ""}> Show accent buttons when typing</label>
    </section>
    <section class="card">
      <h2>Your progress in ${esc(course.short)}</h2>
      <p class="muted small">Progress is stored on this device only. Export it to move it to another device or keep a backup.</p>
      <div class="row">
        <button type="button" class="btn small" id="export">Export progress</button>
        <label class="btn small ghost" for="import">Import progress</label>
        <input type="file" id="import" accept="application/json,.json" hidden>
        <button type="button" class="btn small ghost" id="reset">Reset all progress</button>
      </div>
      <p id="pmsg" class="small muted" aria-live="polite"></p>
    </section>`;

  const status = (text: string) => {
    $("#pmsg").textContent = text;
    document.dispatchEvent(new CustomEvent("progress-changed"));
  };
  const voice = $maybe<HTMLSelectElement>("#voice");
  if (voice) {
    voice.onchange = () => {
      chooseVoice(voice.value);
    };
  }
  for (const g of ["f", "m"] as const) {
    const sel = $maybe<HTMLSelectElement>(`#voice-${g}`);
    if (sel) sel.onchange = () => chooseGenderVoice(g, sel.value);
  }
  $<HTMLInputElement>("#rate").oninput = (e) => {
    s.rate = Number((e.target as HTMLInputElement).value);
    $("#rv").textContent = String(s.rate);
    store.saveSettings();
  };
  $<HTMLInputElement>("#slow").oninput = (e) => {
    s.slow = Number((e.target as HTMLInputElement).value);
    $("#sv").textContent = String(s.slow);
    store.saveSettings();
  };
  $("#test").onclick = () => void speak(course.ui.testPhrase);
  $<HTMLSelectElement>("#theme").onchange = (e) => {
    const v = (e.target as HTMLSelectElement).value;
    s.theme = v === "light" || v === "dark" ? v : "auto";
    store.saveSettings();
    applyTheme();
  };
  $<HTMLInputElement>("#unlock").onchange = (e) => {
    s.unlockAll = (e.target as HTMLInputElement).checked;
    store.saveSettings();
  };
  $<HTMLInputElement>("#acc").onchange = (e) => {
    s.accents = (e.target as HTMLInputElement).checked;
    store.saveSettings();
  };
  $("#export").onclick = () => {
    const data: ExportFile = { app: "lingua", v: 1, course: course.id, progress: store.progress };
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lingua-progress-${course.id}-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $<HTMLInputElement>("#import").onchange = async (e) => {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (!isExport(data)) throw new Error("not an export");
      if (data.course !== course.id) {
        status(`That file holds progress for another course (${data.course}). Switch to that course first.`);
        return;
      }
      if (!(await ask("Replace the progress on this device with the imported file?"))) return;
      store.replaceProgress(data.progress);
      status("Progress imported.");
    } catch {
      status("That file is not a progress export from this app.");
    }
  };
  $("#reset").onclick = async () => {
    if (!(await ask(`Delete all your scores, streak and review cards for ${course.short} on this device?`))) return;
    store.replaceProgress(emptyProgress());
    status("Progress reset.");
  };
}
