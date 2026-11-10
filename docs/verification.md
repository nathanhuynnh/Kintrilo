# Verification

## Current status

On November 9, 2026, `npm ci`, `npm run typecheck`, all six tests in `npm test`, and iOS and web JavaScript exports passed in the cloud environment on Node 24. The project pins Node 22 for local development. Expo Doctor's duplicate native module issue was resolved after aligning `expo-constants`; its remaining remote checks could not reach `exp.host` and React Native Directory from this environment. Rerun Expo Doctor locally. Simulator and physical device testing have not run.

## Automated checks after installation

```sh
npm run typecheck
npm test
npm run doctor
npx expo export --platform ios
npx expo export --platform web
```

Domain tests cover set validation, zero external load, completion idempotency, volume totals, daily credit deduplication, Monday/year boundaries, rest-friendly streaks, and duplicate reward opening.

## Device checklist

1. Launch fresh. Confirm all totals are zero, privacy is private, and demo posts are labeled.
2. Start a routine, enter weight/reps, check a completed set, and add a set.
3. Switch tabs and return. Confirm the unfinished workout remains.
4. Force-quit/reopen. Confirm sets are restored. Repeat without internet.
5. Attempt invalid/empty/negative values and fractional reps. Confirm they cannot be completed.
6. Finish without a completed set. Confirm the app explains the requirement.
7. Finish a valid session. Confirm it appears in history and increases progress.
8. Finish another session the same day. Confirm history increases but daily XP credit does not.
9. Start the same routine. Confirm previous values are displayed.
10. In Plan, copy a demo routine twice. Confirm there is only one saved copy.
11. In Library, open the body map. Tap body regions, rotate the illustration, use text selectors, and save a focus routine.
12. Toggle privacy and reopen. Confirm the preference persists and nothing is published.
13. Verify a five-day reward using a test fixture; repeated opening must not duplicate it. Equip it in Profile.
14. Open the reset confirmation, cancel it, then confirm it. Check all local data resets.
15. Check small iPhone layouts, keyboard overlap, large system text, VoiceOver, and Android/browser alternatives if used.
16. Simulate a persistence failure. Confirm a visible error and retry control; unreadable stored data must not be overwritten automatically.
17. Start a 90-second rest timer, leave and reopen the app, and confirm it shows elapsed time rather than restarting at 90 seconds.
18. Pause the workout during rest, reopen it, confirm the remaining time stays frozen, then resume and confirm it counts down from that value. Finish or discard the workout and confirm the timer disappears.
19. Review the five light-theme tabs on a narrow phone and the web. Confirm titles, buttons, and the bottom bar remain readable without clipping.
20. From Home or Plan, start a workout. Confirm the focused workout screen opens, the Home resume card returns to it, and finishing leads to a summary with real duration, exercise, set, and volume totals.
21. In Library, search by exercise, muscle, and equipment; verify empty results are explained. In Progress, confirm the completed workout and weekly day marker match history.
22. Set one exercise to 45 seconds of rest. Complete a valid set; confirm the countdown begins automatically and a ding plays at zero while the app is open. Reopen during rest and confirm the remaining time is correct. Start the same routine again and confirm the exercise still uses 45 seconds. Set rest to zero and confirm no countdown starts.
