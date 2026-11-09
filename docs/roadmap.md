# Implementation milestones

For the detailed sequence based on the supplied workout-app reference, see [the video-informed build plan](video-informed-plan.md).

## 1. Local training prototype — bundled and domain-tested

Five tabs, workout logging, persistence adapters, session history, weekly progress, earned colors, demo routine copying, and selectable body regions. Dependency installation, type checking, six domain tests, and iOS/web JavaScript exports passed in the cloud environment. Device verification remains pending.

## 2. Reliable personal tracker

- Validate dependency compatibility and run on real iPhone hardware.
- Add routine creation/editing, exercise swapping, and set removal.
- Add a rest timer that derives remaining time from timestamps across backgrounding.
- Support kg/lb display conversion with a canonical stored unit.
- Add workout history editing and explicitly defined progress recalculation.
- Introduce normalized SQLite tables, migrations, export, and recovery tooling.
- Add accessible icons, larger text checks, reduced motion, and screen-reader testing.

Acceptance: an offline workout survives app termination, can be edited, and produces the correct session totals.

## 3. Connected accounts and privacy

- Create isolated Supabase development and production projects.
- Add Sign in with Apple and email login; store tokens in secure device storage.
- Use SQL migrations for profiles, sessions, exercises, sets, routines, and visibility policies.
- Test row-level policies as different users, including blocked and anonymous callers.
- Add a local outbox, stable record IDs, idempotent writes, deletion tombstones, conflict rules, and visible sync status.
- Keep local guest data separate from account data; explicitly migrate it after sign-in.
- Add account deletion, data export, retention rules, and private media access.

Acceptance: private data cannot be fetched by another user; retries and interrupted sync never duplicate sets.

## 4. Trusted motivation and social

- Move XP, eligibility, challenge scores, and reward grants to server-side transactions.
- Define timezone/travel policy, goal changes, rest weeks, and historical corrections.
- Build opt-in discovery, follow requests, public workouts, independent routine copies, and friend challenges.
- Add reporting, blocking, content filtering, a moderator dashboard, and support processes before opening public posting.
- Add notification preferences and delivery.

Acceptance: duplicate requests cannot grant extra rewards; private/block changes revoke relevant access.

## 5. Reviewed content and release

- License illustrations and demonstration videos; maintain source/review metadata.
- Have fitness instruction and health-adjacent content professionally reviewed.
- Add body-region zoom and richer muscle detail after usability testing.
- Integrate HealthKit through explicitly scoped permissions and a development build.
- Add subscriptions only after identifying a useful paid feature set.
- Conduct TestFlight beta, device/accessibility checks, and App Store preparation.

## Infrastructure

Introduce Terraform when provisioning supported shared cloud resources and separate environments. Keep database schema in SQL migrations, mobile config in Expo, and secrets out of source and Terraform configuration. Choose providers after confirming resource coverage. No infrastructure is provisioned by this prototype.
