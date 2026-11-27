# Lattu flick and About/Skills pop: design

Small change on the `indian-pop` branch (`site/`). Approved approaches: flick for the lattu, "both, bang first" for the sections.

## Why

- About and Skills feel dead next to the moving sections around them. Priyanshu wants them to pop.
- He wants to spin the lattu himself, with the five cards orbiting at the same speed as the top.

## Goals

- You can grab the lattu stage, flick it, and the top and the cards spin as fast as the flick, then settle back to the idle spin.
- About and Skills make an entrance once, as you scroll to them. Phones get the entrance too.
- Small touches that stay: tags bounce when hovered, and the About starburst turns slowly.

## Non-goals

- No new cursor effects elsewhere, and no changes to the other sections.
- No keyboard way of spinning the lattu.

## Anti-goals

- A busy page. The entrance is the main act and plays only once; the touches that stay are small.
- Losing the card links. A press that barely moves must still open the section.
- Hiding content when JavaScript is off or slow. Hidden-before-entrance states apply only after JS has marked the section.
- Any of this under reduced motion.

## Approaches considered

**Lattu gesture**
- **Flick (picked).** Drag sideways and release. It's direct, works with mouse and touch, and you can keep pushing it.
- Pull the string. Most like a real lattu, but hard to discover and only one throw per pull.
- Click to spin. Simplest, but doesn't feel like your hand is doing it.

**Sections**
- Entrance only. Pops, but goes dead again afterwards.
- Cursor reactions only. Does nothing on phones and nothing until you hover.
- **Both, bang first (picked).** An entrance on scroll, plus the tag bounce and the slow starburst.

## Design

### Lattu flick (`components/LattuHub.tsx`, `globals.css`)

- **Desktop and tablet orbit:**
  - Pointer down on the stage grabs it. Use pointer capture and a `grab`/`grabbing` cursor.
  - While held, the spin angle follows the pointer: about 0.6° per px of sideways drag. Holding still keeps it stopped, like a hand on the top.
- **Release:**
  - Velocity is measured over the last ~80 ms and capped at about ±1440°/s.
  - The speed eases back to the idle 11.25°/s (one turn in 32 s) over about 1.5 s. A backwards flick slows down, then resumes forward.
- **The top follows the speed:**
  - The stripes on the body (`.lattu-spin`) are driven from the spin angle instead of the CSS animation, so they race when flicked.
  - The whoosh lines fade in with speed.
  - The figure leans up to about 6° at full speed.
- **Clicks:** if the pointer moved less than 6 px, the press is a normal click on the card under it. Otherwise the click that follows the release is cancelled.
- **Stage behaviour:**
  - Hover no longer pauses the spin. Keyboard focus inside the stage still pauses it, so keyboard users can reach the cards.
  - Only active while the cards are in orbit. Once scrolling has started turning them into the row, a press does nothing special.
  - `touch-action: pan-y` on the stage, so vertical scrolling still works on touch and sideways drags spin.
- **Phones (grid fallback):** flicking the small lattu spins just its stripes, with the same release and ease-back behaviour. The cards stay a grid.
- **Hint line:**
  - Desktop: "Grab the lattu and flick it, then pick where to go."
  - Phone: "Flick the lattu, then pick where to go."

### About entrance (`app/page.tsx`, new client component, `globals.css`)

- An IntersectionObserver fires once at about 30% visible and marks the section as in view.
- **Sequence:**
  1. The postage stamp slaps down. It starts large, tilted and transparent, lands with an overshoot, and gives a short shake.
  2. The fact rows slide in from the left one after another, starting as the stamp lands.
  3. The starburst bursts open, scaling up from nothing with a twist.
  4. The "19/19" count runs from 0/19 to 19/19 over about 0.9 s.
- **After the entrance:** only the starburst's spiky background keeps turning slowly, about one turn a minute. Its text stays still.

### Skills entrance (same component pattern)

- The four cards drop onto the wall in reading order, about 120 ms apart. Each starts above, tilted ±3° and slightly large, and lands with a small bounce.
- Each card's tags pop on like stickers after the card lands, about 35 ms apart.
- **After the entrance:** a tag bounces when hovered (mouse only), and can bounce again on every hover.

### Safety rails

- **Before JS:** the hidden starting states key off a class that JS adds, so the page reads normally before that.
- **Reduced motion:**
  - No entrance, no count (it shows 19/19 straight away), no starburst turn and no tag bounce.
  - The lattu keeps today's still grid fallback.

## Checking

Headless real Chrome through Scrapling, at 1440 px, at 390 px, and with reduced motion:

- A simulated flick raises the spin speed above idle and then decays back.
- A press without movement still navigates to the card's section.
- The About and Skills sections end in their landed state, and the count reads 19/19.
- No horizontal overflow on phones.
- `tsc` and lint pass.

## Left to the builder

- Exact easings, durations and overshoot amounts, within the figures above.
- Where the shared "pop once in view" logic lives.
