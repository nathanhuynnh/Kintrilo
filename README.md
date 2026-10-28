# Kintrilo

An early, local-first mobile prototype for building gym consistency. Built with React Native, Expo, TypeScript, and SQLite. No paid services or API keys are required for this milestone.

## Start here

Open this folder in VS Code. Install Node.js 22 LTS (22.13 or newer) from https://nodejs.org if `node --version` does not work. Then run:

```sh
npm install
npx expo install --fix
npm run typecheck
npm test
npm run doctor
npm start
```

Dependency ranges are based on Expo SDK 56 documentation. Installation and compatibility checks have **not** been run in the authoring environment: Node.js is absent and shell network requests cannot resolve external hosts. `expo install --fix` aligns installed package versions with the selected SDK. Commit the resulting package-lock.json after the first successful install.

For iOS Simulator, install and open Xcode, install an iOS simulator runtime, then press `i` in the Expo terminal. For a physical iPhone, use a matching Expo Go version for supported prototype modules, or create an Expo development build. If the installed Expo Go targets a different SDK, use a development build or upgrade the project deliberately; do not install arbitrary mismatched native packages.

```sh
npm run ios
```

An optional browser preview is available with `npm run web`. Browser storage uses localStorage; iOS/Android use SQLite. Their data is separate.

## Implemented in source

- Home with real local totals, XP, weekly consistency, and earned capsules.
- Three starting routines, editable set weights/reps, extra sets, completion validation, and session discard confirmation.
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

Install dependencies, run the automated checks, and exercise the checklist in `docs/verification.md` on a simulator and physical device. Then add routine editing, weight units, and a rest timer before connecting Supabase authentication, schema migrations, access policies, and a queued synchronization layer. See `docs/roadmap.md`.

Technology references: [Expo SDK](https://docs.expo.dev/versions/v56.0.0/), [SQLite](https://docs.expo.dev/versions/v56.0.0/sdk/sqlite/), [Expo Router](https://docs.expo.dev/versions/v56.0.0/sdk/router/).
