# Lattu Flick and Section Pop Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** You can flick the lattu and the cards orbit at the same speed. About and Skills make a one-time entrance and keep two small touches afterwards.

**Architecture:**
- The lattu's existing rAF loop in `LattuHub.tsx` gains a velocity model and pointer handling.
- The entrances are pure CSS keyframes. They are keyed off a `data-pop` state that a small client wrapper (`PopIn`) flips when its section scrolls into view.
- A `CountUp` client component animates 0/19 to 19/19.

**Tech Stack:** Next.js 15 App Router (static export), React 19, Tailwind v4, plain CSS in `app/globals.css`. There is no unit-test runner in this project. Tests are a Playwright script driven through Scrapling's `StealthyFetcher` with real Chrome, against the dev server on :3000.

**Spec:** `docs/superpowers/specs/2026-11-27-lattu-flick-and-section-pop-design.md`

## Global Constraints

- **Desktop flick:** active only under `(min-width: 768px) and (prefers-reduced-motion: no-preference)`, and only while the cards are in orbit (scroll progress `p < 0.01`).
- **Flick numbers:**
  - Drag maps 0.6° per px.
  - Release velocity is measured over the last 80 ms and capped at ±1440°/s.
  - It eases back to the idle 11.25°/s, settling in about 1.5 s.
  - A press that moves under 6 px is a click.
  - The figure leans at most 6°.
- **Hint copy:** "Grab the lattu and flick it, then pick where to go." on desktop. "Flick the lattu, then pick where to go." on phones.
- **Entrance numbers:**
  - Each entrance fires once, at about 30% visible.
  - Skill cards are 120 ms apart and tilt ±3°. Tags are 35 ms apart.
  - The count runs about 0.9 s.
  - The starburst turns once a minute.
- **Reduced motion:** no entrance, no count (it shows 19/19), no starburst turn, no tag bounce, and the lattu keeps its still grid.
- **No JS:** content is fully visible. Hidden starting states exist only under `[data-pop="ready"]`, which JS sets.

## Review Focus

- **Pressing a card without moving** must open that section. Pointer capture would retarget the click away from the link. Test: `click_card_navigates`.
- **Clicking a card leaves it focused.** Focus-pause must ignore mouse focus, or the spin stays frozen after a flick that started on a card. Test: `spins_after_mouse_focus`.
- **Dragging a link** starts native HTML drag and cancels the pointer stream. Links must not be draggable. Test: `flick_raises_speed` starts its drag on a card.
- **Vertical scroll on touch over the stage** must still scroll the page. Covered by `touch-action: pan-y`, checked by reading the computed style in `phone_flick_css`.
- **Tag hover after the entrance** must not replay the pop-in. Tags drop their entrance animation once the section is `done`. Test: `tag_hover_no_replay`.

---

### Task 1: Lattu flick

**Files:**
- Modify: `site/components/LattuHub.tsx` (effect, hint copy, anchors)
- Modify: `site/app/globals.css` (lattu hub block)
- Test: scratchpad `motion/check4.py` (lattu part)

**Interfaces:**
- Produces: `data-speed` on `.lattu-stage` (the current deg/s, rounded). The check script reads it.

- [ ] **Step 1: Write the check.** In `check4.py`, at 1440x900, scroll to the lattu section's `offsetTop`, wait 600 ms.
  - `flick_raises_speed`: mouse down on the front card's centre, move +260 px in 8 steps over ~60 ms, release. Within 100 ms `abs(stage.dataset.speed) > 200`. After 2500 ms, `abs(speed - 11) < 3`.
  - `hold_stops`: press, move 40 px, hold still for 300 ms. `speed == 0`. Then release.
  - `click_card_navigates`: a click on a card (no move) changes `location.hash` to that card's href.
  - `spins_after_mouse_focus`: after the click, scroll back and wait 1 s. `speed > 5`.
- [ ] **Step 2: Run it.** `python check4.py <dir>`. Expected FAIL: `data-speed` is missing.
- [ ] **Step 3: Implement the flick in the `LattuHub` effect.**
  - **State:** `spin`, `vel` (deg/s, starts at `IDLE = 11.25`), `grab` (null or `{x0, spin0, moved, samples}`).
  - **Each frame:**
    - If not grabbed and not focus-held, `vel += (IDLE - vel) * (1 - exp(-dt/500))` and `spin += vel*dt/1000`.
    - When focus-held, `vel = 0`.
    - When the cards are not in orbit (`p >= 0.01`), freeze `spin`.
  - **Pointer down** on the stage (orbit only, primary button): record the start. Listen on `window` for move and up.
  - **Moving 6 px or more:** mark the press as dragged and call `setPointerCapture`. Then `spin = spin0 - dx*0.6`; dragging right turns the front card right.
  - **Samples:** push `{t, spin}` and keep the last 80 ms.
  - **On release:**
    - If dragged, `vel = clamp((spin_last - spin_first)/dt, ±1440)`, or 0 with fewer than two samples.
    - Swallow the next `click` with a capture-phase listener that calls `preventDefault`.
  - **While grabbed and still,** `vel` is 0.
  - **Stripes** (`.lattu-spin`): `stripe += dt/1000 * 48 * clamp(vel/IDLE, -6, 6)`, then set `translateX(${-(stripe % 24)}px)`.
  - **Whoosh** (`.lattu-whoosh`): `opacity = 0.35 + 0.65*clamp((|vel|-IDLE)/400, 0, 1)`.
  - **Figure:** `style.rotate = clamp(vel/1440*6, ±6) + "deg"`. Use the individual `rotate` property so it composes with the CSS wobble.
  - **`data-speed`:** write `Math.round(vel)` onto the stage.
  - **Focus hold:** `focusin` holds only if `target.matches(":focus-visible")`. Delete the `pointerenter`/`pointerleave` hold.
  - **Anchors:** add `draggable={false}`.
  - **Hint copy:** two spans, `hidden md:inline` and `md:hidden`, with the copy from Global Constraints.
- [ ] **Step 4: Phones.** Under `(max-width: 767px) and (prefers-reduced-motion: no-preference)`:
  - Pointer handlers go on `.lattu-figure` with the same grab, release and decay model, except `IDLE = 0` and no orbit.
  - Run rAF only while `|vel| > 0.5` or a grab is active, driving the stripes, whoosh and lean.
- [ ] **Step 5: CSS.**
  - `.lattu-stage.is-js` and the phone figure get `touch-action: pan-y; user-select: none; cursor: grab`. Use `:active` → `grabbing` for desktop.
  - `.lattu-stage.is-js .lattu-spin { animation: none }`.
  - The hover-pause rule becomes `.lattu-stage:not(.is-js):hover …`.
- [ ] **Step 6: Phone check.** `phone_flick_css`: at 390x844, `getComputedStyle(figure).touchAction == "pan-y"`. A drag on the figure makes the stripes' `transform` differ from what it was before the drag.
- [ ] **Step 7: Run the check.** `python check4.py <dir>`, and `npx tsc --noEmit && npm run lint`. Expected: all lattu checks true and no errors.
- [ ] **Step 8: Commit.** "Lattu: flick it to spin, cards orbit at the same speed".

### Task 2: About and Skills entrances

**Files:**
- Create: `site/components/motion/PopIn.tsx`
- Create: `site/components/motion/CountUp.tsx`
- Modify: `site/components/motifs.tsx` (Starburst: optional `turn` prop)
- Modify: `site/app/page.tsx` (About and Skills sections)
- Modify: `site/app/globals.css` (motion block and reduced-motion block)
- Test: `check4.py` (sections part)

**Interfaces:**
- `PopIn({ className?: string; children: ReactNode }) => <div data-pop?>`
  - Under the no-preference media query, it sets `data-pop="ready"` on mount.
  - An IntersectionObserver at threshold 0.3 sets `"in"` once, then `"done"` after 2400 ms.
  - Under reduced motion it sets nothing.
- `CountUp({ to: number; of: number })` renders an sr-only `"{to}/{of}"` and an aria-hidden animated number.
  - It starts its own IntersectionObserver (0.3) and counts 0 → `to` over 900 ms with ease-out.
  - Before JS runs, and under reduced motion, it shows `to`.
- `Starburst` gets `turn?: boolean`. When true, the two clip-path layers are wrapped in `<div className="burst-turn absolute inset-0">`.
- **CSS classes and the variables they read:**
  - `.pop-stamp`
  - `.pop-row` (`--i`)
  - `.pop-burst`
  - `.pop-card` (`--i`)
  - `.pop-tag` (`--c` = card index, `--i` = tag index)

- [ ] **Step 1: Write the checks.** In `check4.py`, at 1440x900:
  - `about_lands`: scroll to `#about`, wait 2800 ms. The section's `data-pop == "done"`, the count text reads `19/19`, and `.pop-stamp` has computed `transform == "none"`.
  - `skills_lands`: same for `#skills`, and all `.pop-tag` have `opacity == "1"`.
  - `tag_hover_no_replay`: hover a tag for 600 ms, then move away for 200 ms. Its opacity stays `"1"` throughout (sample at 50 ms).
  - `reduced`: under reduced motion there is no `[data-pop]` and the count reads `19/19` immediately.
  - `phone`: at 390 px, the sections reach `done` and there is no horizontal overflow.
- [ ] **Step 2: Run it.** Expected FAIL: there is no `[data-pop]`.
- [ ] **Step 3: Implement `PopIn`, `CountUp` and `Starburst turn`.**
- [ ] **Step 4: Wire up `page.tsx`.**
  - Wrap the About grid and the Skills inner container in `PopIn`.
  - Add `pop-stamp` to the stamp, and `pop-row` with `--i` to each fact row.
  - Add `pop-burst` and `turn` to the Starburst, and swap "19/19" for `<CountUp to={19} of={19} />`.
  - Add `pop-card` with `--i` to the skill cards, and `pop-tag` with `--c`/`--i` to the tags.
- [ ] **Step 5: CSS, inside `@media (prefers-reduced-motion: no-preference)`.**
  - **Hidden starting states** under `[data-pop="ready"]`: opacity 0 for each `.pop-*`.
  - **Animations** under `[data-pop="in"]`:
    - `slap` (0.7 s): from `translateY(-20px) scale(1.35) rotate(-8deg)` at opacity 0, overshoot to `scale(.97) rotate(1deg)`, then a ±4px x-shake, ending at none.
    - `.pop-row`: slide from `-24px` at delay `.45s + i*90ms`.
    - `.pop-burst`: from `scale(0) rotate(-120deg)` at delay .5 s.
    - `.pop-card` drop: from `translateY(-48px) rotate(var(--tilt)) scale(1.06)`, with `--tilt` of -3deg on odd cards and 3deg on even, at delay `i*120ms`.
    - `.pop-tag`: scale 0 → 1.15 → 1 at delay `c*120ms + 450ms + i*35ms`.
  - **Fill mode:** all `both`.
  - **`[data-pop="done"] .pop-*`:** `animation: none`.
  - **`@media (hover: hover)`:** `[data-pop="done"] .pop-tag:hover { animation: tag-bounce .45s }`, a -4px lift with a small rotate.
  - **`.burst-turn`:** `animation: turn 60s linear infinite`.
- [ ] **Step 6: Run the checks, `tsc` and lint.** Expected: all true, no errors.
- [ ] **Step 7: Commit.** "About and Skills: entrance on scroll, count-up, turning starburst, tag bounce".
