# Lingua

Language courses as an installable, offline-capable web app (PWA), built on one shared lesson engine:

- **Português (Brasil)**, A2 to B1+: 30 lessons, pt-BR voice, lessons unlock at 60%.
- **Deutsch C1+**: 30 lessons in 6 units with a checkpoint each, taught in German, de-DE voice,
  lessons unlock at 70%. The final test follows Goethe C1 / TestDaF: reading, language in use,
  listening, writing and speaking, each part counting equally. Writing and speaking are self-marked
  against a model answer.

The engine handles slides with audio, vocabulary, exercises, unlocking, checkpoints and the final
test, streaks, and spaced-repetition review of vocabulary and mistakes. Switch courses at the top
of a course's home screen. Progress, streak and review are kept separately for each course.

**Routes** (hash-based, so any static server works without rewrite rules): `#/` is the landing page
with a card per course and its progress; `#/pt-BR` and `#/de-DE` are the course homes; inside a course
`#/<course>/l/<id>`, `/c/<unit>`, `/final`, `/review`, `/quiz` and `/settings`. Old links such as `#/l/3` are
redirected to the last-used course.

**Lessons** are saved as you go: leave and come back (even after closing the app) to carry on where
you were, with your answers; "start over" clears them. Lessons can be paged back and forth with the arrows next to the progress bar: back to any page,
forward up to the furthest page reached. Answered exercises keep their answer and feedback.

**Voices:** dialogue speakers get a voice that matches their gender (see `src/engine/gender.ts`: names,
role nouns like _Moderatorin_/_Locutor_, and clues in the intro such as _um repórter_ or _Frau Dr.
Lange_). Settings lets you pick a female and a male voice; with only one voice installed, the other
gender is pitched. Listening tasks of 15 s or more show an elapsed / estimated-total clock, and the player's speed
button cycles 0.75× – 2× (the same "normal speed" as in Settings, which goes from 0.5 to 2).

**Theme:** Settings › Appearance picks Automatic (follows the device), Light or Dark.

## Stack

- **TypeScript 7** (the native Go compiler) for type checking, strict mode
- **Vite 8** (Rolldown + Oxc, Rust) for the dev server and production build
- **Biome 2** (Rust) for linting and formatting
- Node's built-in test runner for unit tests, no framework
- No runtime dependencies

Requires Node 22.18 or newer (scripts run `.ts` files directly).

## Commands

```sh
npm install
npm run dev         # dev server at http://localhost:5173
npm run build       # type check + production build into dist/
npm run preview     # serve dist/ at http://localhost:4173 (service worker active)
npm run check       # typecheck + lint + unit tests + lesson validation
npm run lint        # Biome lint and format check
npm run fix         # apply Biome fixes and formatting
npm run validate    # check lesson content (answer indexes, blanks, listening tasks…)
```

## Deploying

Every push to `main` runs [.github/workflows/pages.yml](.github/workflows/pages.yml): `npm run check`,
`npm run build`, then publishes `dist/` to GitHub Pages (`https://<owner>.github.io/lingua/`). The
workflow can also be started by hand from the Actions tab. One-time setup: repo Settings → Pages →
Source: "GitHub Actions". For a custom domain, add it there and point a CNAME record at
`<owner>.github.io`.

All paths are relative (`base: "./"`, relative manifest `start_url`/`scope`, hash routes), so the
app works from the `/lingua/` subfolder and stays installable. Each build gets a new service-worker
cache name. The app checks for a new version when it opens or comes back to the front, and shows
"A new version is available · Reload" (an open lesson is saved first). The page itself is always
fetched fresh when online, so a deploy never leaves a phone with an old page whose files are gone.

Progress is stored per web address: moving the app to a new address starts everyone empty. Use
Export / Import in Settings to carry it over.

## Project layout

```
index.html                 app shell
public/                    manifest and icons (copied as-is)
src/main.ts                router and startup
src/types.ts               lesson, exercise and course types
src/engine/                course-independent engine
  active.ts                the active course (UI words, accent keys)
  srs.ts                   spaced repetition (Leitner boxes), pure functions
  exercises.ts             exercise renderers (mc, fill, conj, order, match, listen, dictation, read, write, speak)
  grading.ts               answer normalisation, accent-tolerant grading, dictation diff
  player.ts                lesson/test session flow and feedback bar
  runs.ts                  lessons, checkpoints, final test, spaced-repetition review
  path.ts                  fixed course order and unlocking
  storage.ts               per-course progress, streak, review cards, settings (localStorage)
  speech.ts                speech synthesis (voices, gender casting, dialogues, play buttons)
  gender.ts                works out each dialogue speaker's gender
  install.ts               install button and iOS hint
src/views/                 landing, course home, settings; games/ holds the word games
src/course/index.ts        list of course packs (switcher order)
src/course/pt/             the Portuguese course
  index.ts                 units, lesson list, pass marks (60% lessons, 70% tests)
  ui.ts                    words the engine shows for this course
  lessons/lNN.ts           one file per lesson, loaded lazily
src/course/de/             the German course (same layout)
  index.ts                 pass marks 70%; lessons appear as soon as their file exists
  checkpoints/cN.ts        hand-written items added to unit N's checkpoint
  final.ts                 hand-written exam parts of the final test (read, listen, write, speak)
scripts/                   content validation, unit tests, icon generator
  icon/make-icons.py       draws the app icons (SVG sources + PNGs in public/icons)
vite.config.ts             build config, generates sw.js
```

## Editing lessons

Each lesson is a typed object in `src/course/<pt|de>/lessons/lNN.ts`: `slides` (HTML; any element
with `data-say` gets a play button), `vocab` (`term`, `gloss`, optional `example` and `group`), and
`exercises`. Exercise types are defined in `src/types.ts`. A listening task can set `speed` (e.g.
1.2) to play faster than the learner's normal rate, and `genders` (e.g. `{ "Dr. Schuster": "m" }`) for
speakers whose gender the engine can't tell; the validator lists those. Run `npm run check` after editing; the
validator also enforces the German size rules (36+ words, 15+ exercises, a 280+ word listening text).

## Adding a course

Create `src/course/<code>/` with `index.ts` (a `Course`), `ui.ts` (its `UiStrings`) and
`lessons/`, set its `level` and `blurb` for the landing page, add it to `src/course/index.ts`, add its rules to `scripts/validate-content.ts`, and
add a `:root[data-course="…"]` colour block to `styles.css`.

## Progress

Progress is stored per device and per course in the browser (`localStorage`, key
`lingua-progress-<course>`). Settings has Export and Import for the active course.

**Games** (card on the course home, words from finished lessons plus the next one, best score
kept per game and course): _Article sprint_ shows a noun without its article; tap der/die/das (o/a)
before the time bar runs out, which gets shorter with every right answer; one mistake ends the run.
_60-second blitz_ shows a meaning and four words; right +2 s, wrong −5 s, and the decoys look more
like the right word the longer you last. Keys 1–4 answer on a keyboard.

**Practice** (one card on the course home): the review below when something is due, otherwise a
quiz. **Quiz:** up to 20 exercises from finished lessons, mistakes first, then random ones. Nothing is
recorded. **Review:** each finished lesson adds its words to the review deck (first review the next day), and
every wrong answer adds that exercise (due the same day). A right answer in review pushes the next
review out (1, 3, 7, 16, 35, 80, 150 days); a wrong one starts the card over.
