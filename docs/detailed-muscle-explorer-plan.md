# Detailed muscle explorer plan

## First implementation status

An upper-arm prototype now includes front/back/deep schematic views, biceps and triceps subdivisions, brachialis, target pages, exercise details, and adding exercises to saved routines. Arms on the body explorer opens the new atlas. Head pages explicitly label whole-muscle exercise matches; no reviewed head-specific emphasis tags are available yet. Anatomy relationships and exercise IDs have automated checks. Type checking, 13 tests, and web/iOS exports pass. Original artwork remains schematic and unreviewed; licensed/professionally reviewed illustration, physical-device verification, zoom/pan, and whole-body expansion remain pending.

## Goal and current baseline

Build an illustrated, interactive anatomy atlas inspired by the supplied front/back references. Selecting a muscle or anatomical subdivision opens a page of relevant exercises and curated routines, with actions to add exercises to a plan and use the existing workout logger.

The current implementation contains a schematic SVG, six broad muscle groups, eight exercises, and a group-level results page. Its geometry and single `muscle` field cannot support the requested detail. This plan specifies the replacement; it does not implement it.

## 1. Define the anatomy inventory

Create stable identifiers and a coverage manifest for regions, individual muscles, and valid anatomical subdivisions. Distinguish a muscle head from a muscle, a functional group, and a commonly used training-region name. Left/right shapes map to the same training target unless laterality matters for an exercise.

Initial inventory includes:

- Chest: pectoralis major and its clavicular/sternocostal regions; pectoralis minor in a deeper layer.
- Shoulders: anterior, middle, and posterior deltoid regions; rotator cuff muscles in suitable detail views.
- Upper arms: biceps brachii long/short heads; brachialis; triceps long/lateral/medial heads.
- Forearms: brachioradialis plus individually identified flexors, extensors, pronators, and supinators where useful anatomical detail is available.
- Back: latissimus dorsi, trapezius regions, rhomboids, teres major, and the erector spinae group and its constituent muscles in detail views.
- Trunk: rectus abdominis, external/internal obliques, transversus abdominis, and serratus anterior.
- Hips: gluteus maximus/medius/minimus, tensor fasciae latae, hip flexors, and adductors.
- Thighs: each quadriceps muscle; biceps femoris including its heads, semitendinosus, semimembranosus, and sartorius.
- Lower legs: gastrocnemius heads, soleus, tibialis anterior/posterior, and fibularis muscles.

The manifest records name, parent, aliases, side, depth, available views, illustration status, and exercise-content status. Full skeletal-muscle coverage is an expansion beyond this fitness-focused inventory, including neck, hand, foot, and deeper layers. Every entry must be accounted for; “complete anatomy” is not a launch claim until the agreed manifest passes review. Bones, tendons, and fascia from the reference remain contextual structures rather than selectable muscle targets.

## 2. Produce the anatomical artwork

Use layered SVG artwork with smooth contours, restrained shading, muscle-fiber detail, neutral tendons, and consistent front/back proportions. Source a suitable licensed atlas or commission original vector artwork with redistribution rights. Record source, license, attribution, and reviewer alongside the assets. Reference screenshots provide visual direction, not permission to redistribute their artwork.

Each selectable muscle receives a stable path ID. A separate hit layer can enlarge tiny targets without changing the visible illustration. Deep muscles and partially hidden heads need zoomed or cutaway views rather than invented surface boundaries. Review the actual SVG in the app at phone size before expanding the full asset set. Generated images may inform visual exploration but cannot establish anatomical correctness or supply reliable segmentation by themselves.

## 3. Build navigation and interaction

- Desktop/tablet: front/back views together when space permits; hover highlights one target and shows its name. Click opens its page.
- Phone: a large front/back view with a view switch; pinch zoom/pan and tap selection. Crowded regions open a zoomed view or a labeled target chooser.
- Selection of an individual head in a detail view opens that head's page directly. Selection of a whole muscle opens its page with available subdivisions.
- Keyboard focus offers the same label/highlight and Enter/Space selection. Search and a hierarchical list provide an equivalent path for screen readers and users who prefer text.
- Keep the chosen side, view, zoom, and scroll location when returning from results. Hover styling must not move or resize neighboring targets.

## 4. Model exercise targeting accurately

Keep existing exercise IDs and broad-group fields compatible while adding anatomy IDs. Replace single-group matching with many-to-many relationships: primary target, secondary contribution, and supported regional/head emphasis.

An exercise-target relationship stores the target ID, role, optional emphasis explanation, supporting source, review status, and relevant variant or technique constraints. Equipment, difficulty, movement pattern, instructions, and media metadata belong to the exercise/variant record. Anatomical membership alone must never generate a head-specific recommendation.

Use “trains” and “may emphasize” accurately. Long/short-head selection does not imply exclusive isolation. Some targets have limited evidence for differential emphasis or no useful standalone exercise. Show a clear content state and separately labeled broader-muscle exercises rather than fabricating exact matches. Acute activation findings alone do not establish selective long-term growth.

Expand the exercise catalog with reviewed records before enabling each targeted result page. Content completeness is a launch gate alongside artwork completeness.

## 5. Design the muscle and exercise pages

Muscle page: breadcrumb, anatomical name and familiar alias, highlighted close-up, short function description, whole-muscle/head selector, and equipment/difficulty filters. Separate supported emphasis matches from exercises that train the broader muscle. Explain the classification in plain language.

Exercise cards open detail pages containing instructions, equipment, primary/secondary targets, applicable emphasis notes, and licensed media with an offline text fallback. Users can add an exercise to a routine or assemble a focused workout. Curated routines are presented separately from individual exercises; listing all matching exercises must not automatically become a recommended workout.

Reuse existing active-session protection, set logging, automatic rest settings, and history. Starting a new workout while one is active offers a clear route back to the existing session. A content/catalog update must not rename historical exercises or change saved workout targets silently.

## 6. Implement in reviewable milestones

1. **Anatomy specification and visual sample:** coverage manifest, candidate artwork/license, and one polished arm detail including biceps and triceps subdivisions. Review anatomy and legibility at phone size.
2. **Working arm flow:** hover/tap a target, navigate to results, inspect an exercise, add it to a routine, and log a set. Include reviewed targeting content and a no-specific-match example. Preserve existing routines and history.
3. **Whole-body atlas:** extend approved geometry and interaction to all agreed surface groups; add zoomed/deep views and searchable aliases. Audit every manifest entry.
4. **Content expansion:** fill reviewed exercise relationships and curated routines, add filters and technique media, and verify no unsupported head-specific claims appear.
5. **Device polish:** test gestures, narrow screens, large text, keyboard/screen-reader access, offline assets, and routing/restoration on iPhone and web.

## Technical changes

- `src/data/anatomy.ts`: stable anatomy inventory, aliases, hierarchy, view/depth metadata.
- `assets/anatomy/`: reviewed vector artwork and licensing metadata.
- `src/components/BodyMap.tsx`: rendering and interaction over atlas data; separate visual paths from target metadata.
- `src/data/catalog.ts` and `src/domain/types.ts`: richer exercise variants and targeting relations; additive compatibility for current data.
- `app/(tabs)/explore.tsx`: explorer, view controls, search, and zoom navigation.
- `app/muscle/[muscle].tsx`: evolve to stable target IDs, head selection, filters, and evidence-aware matches; retain legacy group routes.
- New exercise detail route and routine-selection flow: add selected exercises while preserving stable IDs and active sessions.

Continue using Expo, React Native, TypeScript, and SVG in VS Code. A curated offline atlas needs no backend or paid AI API. Main external dependencies are appropriate artwork rights and anatomy/exercise-content review. Physical-device checks remain necessary even when browser builds pass.

## Acceptance criteria

- Every selectable shape resolves to a valid, anatomically appropriate target; each manifest entry is mapped or explicitly marked as pending.
- Front/back, left/right, zoomed, and deeper views resolve consistently; hidden structures are not falsely depicted as fully superficial.
- Hover, pointer click, touch, keyboard, and the text selector reach the same target page with no browser responder warnings.
- Filters and result labels reflect reviewed relationships; selecting a head never promotes all parent-muscle exercises into exact matches.
- Missing content, invalid URLs, and unavailable media have usable states.
- Existing saved routines, session history, rest settings, and active-session restoration survive the change.
- Test one complete path from anatomy selection through routine creation and a completed workout on web and a physical iPhone.

## Immediate next implementation

Build the anatomy specification and a polished, reviewable arm illustration first. Then complete the biceps/triceps selection-to-workout flow. Use that result to validate visual quality, anatomical subdivisions, and targeting labels before producing the whole-body asset and catalog.
