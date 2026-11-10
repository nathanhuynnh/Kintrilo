# Kintrilo

An early, local-first mobile prototype for building gym consistency. Built with React Native, Expo, TypeScript, and SQLite. No paid services or API keys are required for this milestone.

## Start here

Open this folder in VS Code. Use Node.js 22 LTS (22.13 or newer, as pinned in `.nvmrc`). Then run:

```sh
npm ci
npm run typecheck
npm test
npm run doctor
npm start
```

Dependencies are aligned with Expo SDK 57. `npm ci`, type checking, the six domain tests, and iOS/web JavaScript exports passed in the cloud environment with Node 24. The repository pins Node 22 for local development; device testing remains. Expo Doctor's online checks could not reach `exp.host` and React Native Directory from that environment, so rerun `npm run doctor` from a normal network connection.

For iOS Simulator, install and open Xcode, install an iOS simulator runtime, then press `i` in the Expo terminal. For a physical iPhone, use a matching Expo Go version for supported prototype modules, or create an Expo development build. If the installed Expo Go targets a different SDK, use a development build or upgrade the project deliberately; do not install arbitrary mismatched native packages.

```sh
npm run ios
```

An optional browser preview is available with `npm run web`. Browser storage uses localStorage; iOS/Android use SQLite. Their data is separate.

## Implemented in source

- Light interface with Home, Plan, Library, Progress, and Profile tabs, plus focused workout and completion screens. Progress uses logged workouts and sets rather than placeholder health metrics.
- Home with real local workout totals, weekly consistency, and earned capsules.
- Three starting routines, editable set weights/reps, extra sets, completion validation, and session discard confirmation.
- Pause/resume for an active workout and automatic rest after each completed set. Rest defaults to 90 seconds, can be adjusted per exercise in 15-second steps (including off), and restores from saved time after reopening. A short ding plays when rest ends while the app is open.
- Previous-session values and completed workout history.
- Immediate local writes on edits, restoration on startup, and visible persistence failures.
- One progress credit per local calendar day, three training days per Monday-based week, rest-friendly weekly streaks.
- A deterministic digital reward collection every five credited days, with duplicate-claim prevention and equippable profile colors.
- Tappable front/back SVG body illustration and equivalent muscle selection buttons.
- Saving a muscle-focused routine or copying a fictional community routine into Train.
- A local public/private preference, private initially. No information is published.
- Explicit confirmation before clearing local data.

Weights are in kilograms in this milestone. Zero is accepted for unloaded/bodyweight tracking; enter external load rather than body weight. A completed set is enough to save a session and earn prototype daily credit. These are prototype rules, not verified attendance.

## Not connected yet

No authentication, cloud synchronization, public profiles, live feed, friend discovery, challenges, messaging, purchases, notifications, HealthKit, or production analytics. The body map is a selectable illustration, not a zooming 3D model. Exercise technique media and professional content review remain to be added. No injury diagnosis or rehabilitation advice is generated.

Rewards and XP are calculated locally for demonstration. Before connected competition or prizes, move trusted eligibility and grants to the server. Changing device time can affect local credit. Streaks use each session's completion-day/week snapshot, with the current device calendar used to evaluate the current week; robust travel/timezone policies remain future work.

Local data is stored as one versioned JSON snapshot in SQLite's key-value store. This keeps the first milestone small; normalized tables and migration support should precede larger histories and cloud sync. Local storage is not application-level encrypted. Do not add sensitive health notes or credentials to this store.

## Project structure

```text
app/                    Expo Router layouts and five tab screens
src/components/         Shared UI and the SVG body illustration
src/data/               Starter routines, exercises, and explicit demo posts
src/domain/             Workout, progress, and reward rules
src/state/              App state and persistence error handling
src/storage/            SQLite adapter and browser alternative
tests/                  Domain rule tests
docs/                   Implementation roadmap and manual checks
```

## Next milestone

Exercise the checklist in `docs/verification.md` on a simulator and physical device. Then build the durable workout loop, onboarding, editable plans, and exercise library described in [the video-informed build plan](docs/video-informed-plan.md). The broader milestones are in `docs/roadmap.md`.

Technology references: [Expo SDK](https://docs.expo.dev/versions/v57.0.0/), [SQLite](https://docs.expo.dev/versions/v57.0.0/sdk/sqlite/), [Expo Router](https://docs.expo.dev/versions/v57.0.0/sdk/router/).
