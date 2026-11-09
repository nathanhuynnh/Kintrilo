# Kintrilo build plan from the workout-app reference

This plan uses the user-supplied *Building an iOS Fitness App: Research and implementation foundation* (November 9, 2026). That document summarizes a timestamped tutorial transcript; it does not contain the tutorial's complete source code. The tutorial demonstrates an onboarding-to-workout flow and reports bugs in exercise loading, media, plan generation, timer restoration, and workout termination. The implementation choices below are Kintrilo decisions, not claims about how the tutorial was built.

## Product direction

The first usable release should let someone choose training preferences, receive a valid editable plan, complete a guided workout, and see that workout in history after closing and reopening the app. Manual logging and offline use must work without an account or optional permissions. Rewards, real community features, and cloud sync can follow a trustworthy personal workout loop.

Keep the current Expo/React Native/TypeScript app and its SQLite adapter. The tutorial's SwiftUI/SwiftData choice does not require a rewrite to deliver the same user flow. A native iOS rewrite would be a separate product decision with a migration cost. HealthKit, if added later, needs a development build and native capability work; Expo Go is sufficient only for features supported by its bundled modules.

## Where Kintrilo stands

| Reference experience | Kintrilo today | Next action |
| --- | --- | --- |
| Personal onboarding | No onboarding | Add only fields that affect plan creation |
| Generated, editable plan | Three fixed starter routines; focus and demo copies can be saved | Build transparent template selection, then routine editing |
| Exercise library with demonstrations | Eight exercise records and selectable body map; no instructions or media | Add reviewed details and a licensed starter media set with text fallback |
| Guided workout with pause, timer, end | Set logging, finish/discard, history, and basic resume card | Add explicit session states, active exercise, rest timer, and restoration |
| Durable plans and history | One versioned JSON snapshot in mobile SQLite or browser localStorage | Preserve existing data through a versioned migration; later normalize tables |
| Apple Health and notifications | Not present | Add only after the manual loop passes device tests |
| Theme and accessibility | Dark theme and some labels | Check small screens, large text, VoiceOver, and all action states |
| Social and rewards | Fictional community screen and local cosmetic rewards | Keep as prototype features until accounts and trusted server rules exist |

## Stage 0 — finish the running baseline

**Already verified in this cloud checkout:** a clean `npm ci`, TypeScript check, six domain tests, and iOS/web JavaScript exports after upgrading to Expo SDK 57. Expo Doctor's duplicate native module finding was fixed. Its remaining online checks were blocked by this cloud environment's access to `exp.host` and React Native Directory. A simulator or physical-device run is still required.

On a development machine, use Node 22 as pinned by `.nvmrc`. In the VS Code terminal run `npm ci`, `npm run typecheck`, `npm test`, `npm run doctor`, and `npm start`. Use an iPhone Simulator on macOS with Xcode, or a compatible physical device. Exercise the [device checklist](verification.md), especially starting a set, force quitting, reopening offline, finishing, and confirming history. Record platform, OS, date, and reproduction steps for failures.

**Exit condition:** the same workout survives relaunch, finishes once, and appears in history; dependency and bundle checks pass on the chosen local toolchain. Do not interpret a bundle export as a device pass.

## Stage 1 — make a workout session trustworthy

Do this before expanding onboarding or adding more screens.

1. Introduce a session model with `running`, `paused`, `completed`, and `abandoned` states, a stable active exercise-instance ID, and start/end timestamps. Snapshot exercise names, order, and targets when a session starts, so later plan edits do not rewrite history.
2. Add a dedicated workout route and have the Home resume card navigate to the persisted active exercise. If that exercise no longer exists, open the workout overview. Repeated taps must reuse the same session.
3. Add a rest timer represented by a persisted deadline while running and remaining duration while paused. The screen refreshes from those values; ticks never define elapsed time. On relaunch, restore state without calling the start action again.
4. Define end behavior: finish only when valid work is logged; abandon with confirmation; cancel the timer; clear the active pointer; persist the terminal record; navigate away. Repeated end actions must be harmless.
5. Migrate the existing version-1 snapshot to a versioned format without losing saved workouts. Keep save failures visible and retryable; do not display a durable success before saving succeeds.

**Tests:** start → log → pause → relaunch → resume → finish; kill while paused; return after timer deadline; end twice; edit a routine after a session and confirm history remains unchanged; simulate a failed save. Run the main path on a device, not only in domain tests.

**Exit condition:** one seeded exercise can complete the full offline loop with correct history and no accidental timer restart or duplicate session.

## Stage 2 — onboarding and an editable plan

1. Add a short, resumable flow: goal, experience, available equipment, weekly frequency, session length, and review. Add optional movement exclusions. Ask for age, body measurements, or gender only when a defined feature uses them; explain optional permissions when the user reaches that feature.
2. Define a small reviewed set of workout templates. Write a deterministic selector that filters unavailable equipment and excluded movements, respects weekly frequency and time budget, and returns an explanation or a clear no-match state. No remote AI service is needed for the first release.
3. Show the proposed plan before acceptance. Let the user rename sessions, swap/reorder exercises, adjust sets and reps, and save an edited version. Regeneration must say what happens to edits.
4. Preserve onboarding answers when moving backward or reopening the app. Profile changes must not erase historical sessions or silently replace an active workout.

**Tests:** several synthetic preference profiles, no compatible equipment, a short time budget, plan edits followed by regeneration, backward navigation, and interrupted onboarding.

**Exit condition:** each required answer affects a documented plan rule; every generated plan is feasible and editable; an invalid preference combination produces a useful explanation.

## Stage 3 — exercise content and guidance

Expand the eight-item catalog only after selecting a source with verified rights. Record each source's owner, version, data and media licenses, attribution, and permission to redistribute. Normalize imported IDs, muscle tags, equipment, instructions, and media references; reject malformed or duplicate records with an import report.

Bundle a small reviewed starter library for offline use. Add exercise detail screens with written instructions first, then properly sized images or animations with a static fallback. Loading, failure, and retry states must leave the workout controls usable. Test long names, small phones, large text, slow media, and reduced motion.

**Exit condition:** the library and workout loop remain usable offline or when media fails; every distributed asset has documented rights.

## Stage 4 — optional iOS integrations and polish

Add local rest alerts only after the timestamp timer is reliable. Give each alert a session/phase identifier and cancel or replace it on pause, skip, or end. Add HealthKit only for named read/write data types with a visible user benefit, separate authorization and query error handling, and manual logging fallback. An empty Health query must not be labeled a denied permission.

Use semantic colors for light and dark appearances, then test the workout, settings, overlays, destructive actions, and disabled controls in both. Check Dynamic Type, VoiceOver labels, contrast, touch targets, and reduced motion. Treat a system widget or Live Activity as separate optional work; the current in-app resume card covers the immediate need.

**Exit condition:** denying notifications or Health access leaves the manual workout loop intact, and the principal screens pass device accessibility review.

## Stage 5 — connected and social features

After the personal loop passes a small beta, add accounts, ownership rules, migrations, offline sync with stable IDs and idempotent writes, data export, and deletion. Then build opt-in sharing, independent routine copying, blocking, reporting, and moderation. Move challenge scoring and reward grants to trusted server transactions before they affect other users or prizes.

**Exit condition:** private data is denied to other accounts, interrupted sync does not duplicate records, and duplicate completion events cannot grant rewards twice.

## Decisions to settle before their stage

- **Now:** primary audience and first supported device; what counts as a completed workout; whether a paused session can be abandoned automatically.
- **Before Stage 2:** reviewed training templates, allowed equipment categories, and how plan regeneration handles edits.
- **Before Stage 3:** exact catalog and media source with redistribution rights.
- **Before Stage 4:** HealthKit data types, alert behavior, minimum supported iOS version, and whether Apple Watch is in scope.
- **Before Stage 5:** account provider, private/public field rules, sync conflicts, challenge scoring, and moderation capacity.

The immediate coding task after the device baseline is **Stage 1's session model and restoration**. It directly addresses the most consequential failures described in the supplied tutorial while building on Kintrilo's existing workout logger.
