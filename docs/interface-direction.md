# Interface direction from the reference screens

The supplied screenshots are a visual reference for Kintrilo. This document maps their layout and interactions to the app's actual features. It is a design direction, not a request to reuse the reference photography, icons, names, or exercise instructions.

## Visual system

- Light canvas with generous white space, large dark headings, rounded white or pale-lavender surfaces, and black primary actions.
- Compact tinted statistic cards for different types of data. Labels and icons remain readable without relying on color alone.
- A dark, high-contrast card for the day's workout and a smaller dark card for an active session.
- Quiet navigation with five clear destinations. The workout itself should have a focused screen with fewer competing controls.
- Consistent spacing, corner radius, typography, icon weight, and pressed/disabled states across screens. A real device check decides final sizes and safe-area spacing.

## Screen map and first implementation slice

| Reference | What Kintrilo can show now | What needs product/data work |
| --- | --- | --- |
| Home | Current routine, active workout, weekly goal, completed days, streak | Planned schedule, steps, calories |
| Plan | Saved routines and starter routines | Editable weekly plan, rest days, generation |
| Library | Existing eight exercises and muscle filters | Search, reviewed instructions, licensed images/video, difficulty |
| Progress | Completed sessions, training days, weekly consistency, volume per session | Bodyweight tracking, steps, calorie estimates, long-term charts |
| Profile | Local profile, privacy preference, rewards, data reset | Onboarding data, goal, experience, measurements |
| Workout | Sets, reps, load, pause/resume, rest timer, finish/discard | Focused exercise mode, per-exercise targets, guided timed movements |
| Completion | Name, duration, completed exercise and set counts, total volume | Workout rating, HealthKit export, measured calories |
| Exercise detail | Name, muscle, equipment | Curated instructions, approved media, default set targets |

The first visual pass now includes shared surfaces, Home, the five tab labels, Plan, Library, Progress, a focused workout route, and a completion summary. It uses local session data and no placeholder steps or calories. The next slices should refine these screens on a real phone, then add editable plans and reviewed exercise content.

## Interaction rules

- The active-session card opens the existing workout. It must not create a duplicate session.
- Completing a workout produces a result based on the saved session. Duration is derived from start and finish times; exercise and set counts come from completed logs.
- A rest countdown describes a rest interval. It does not mark a strength set complete.
- Exercise imagery and instructions need rights and content review. Until then, use text and simple original graphics rather than copying the reference photos.
- HealthKit, steps, and calories appear only when integrated and verified. The current browser prototype has no source for those numbers.
- Preserve the local workout history and privacy preference as the UI changes.

## Review checkpoints

1. Approve the light visual system and navigation labels.
2. Review Home on a small phone and in the browser, including an active workout.
3. Review the workout and completion screens with empty, partial, paused, and finished sessions.
4. Review Plan, Library, Progress, and Profile as their data models become real.

See [the build plan](video-informed-plan.md) for the order of underlying feature work.
