# Purrtal Box

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Implemented with Next.js App Router, TypeScript, CSS Modules, Motion (Framer Motion), and server-side Supabase integration. The website runs locally with a persistent, explicitly labeled preview when Supabase is unconfigured. Vercel is the deployment target; no live Supabase project or deployment has been configured in this session. See README.md for commands and setup.

## Users

One gift recipient playing with a physical puzzle box beside a laptop or desktop. The phone acts as an NFC remote that connects discoveries in the box to the larger screen.

## Product Purpose

An illustrated, interactive story accompanies a physical puzzle box and leads the recipient to a real four-digit Riftbound Vault containing gift cards. Success means completing the physical/digital journey reliably, with NFC discoveries visibly changing the desktop world within approximately 2–3 seconds without a refresh.

## Positioning

The box and website depend on each other: the story directs physical exploration, and NFC scans confirm discoveries and change the digital world. The personal letter beneath the false bottom provides the emotional ending.

## Operating Context

The desktop carries story scenes, portal selection, clues, progress, animations, and revealed digits. Phone tap pages only validate and register a scan and show a short confirmation directing attention back to the larger screen.

The website is a visual-novel-like experience: one scene at a time, with a fullscreen background, separate character sprites, and a dialogue box. The player clicks through story scenes. At designated NFC gates, progression pauses until the corresponding NFC event updates persisted game state; clicking cannot bypass the gate. A gate already satisfied by persisted state does not require another scan.

1. The desktop starts in a dormant world; ordinary story progression introduces Yuumi without an NFC scan. Before entering her portal, she gives the configurable opening digit (7), the first digit of the four-digit lock. Keep it accessible in collected digits after its reveal and on refresh. Yuumi stole the box, opened its Purrtals, and made a mess; she is the player's travelling companion, not its owner. Zilean is its true protector and overseer, but his identity and role remain hidden until the vault scan.
2. The main chapters follow a fixed order: Yuumi - The Wayward Path, then Morgana - The Veiled Path, then Lux - The Luminous Path. The introduction leads directly into Yuumi. Afterward, the hub shows all three destinations but keeps each later portal locked until the preceding one is restored. Each physical puzzle ends at its own NFC tag and reveals one vault digit.
3. Yuumi's portal opens with her discovering the library's disorder rather than repeating her introduction. She asks the player to tidy the upper layer's miniature books with covers (physically magnets) into their intended resting place. Player dialogue calls this cleaning the library. It hints that tidying uncovers a doorway, then describes the phone indirectly as a small glass window that wakes at a touch and asks the player to hold its back near the uncovered spot. Yuumi's waiting message preserves that clue without naming phones or NFC tags. The NFC scan restores her portal and reveals her digit. Morgana leads behind the double wall to a viewing hole. Lux reuses that viewing hole with the box closed and light through an existing half-moon-shaped opening in the opposite side. A 5 cm-wide white paper strip across the normal visible floor will carry runes and symbols, including a moon at the Lux NFC location. The player moves the light to match its shape to that moon, then reopens the box and scans there. This replaces the proposed top hole; no new lid hole is required. Light shape, alignment, and visibility still need a physical test.
4. Completing all three main portals reveals the full four-digit vault code. The confirmed code order is Opening, Yuumi, Morgana, Lux. Keep the chapter digit order configurable independently of completion order; the opening digit stays first.
5. The player physically opens the vault and finds the gift cards and Zilean card/NFC. Only scanning that tag reveals the secret fourth portal: Zilean - The Last Purrtal. His dialogue reveals that he protects and oversees the box Yuumi stole. No Zilean portrait, named destination, or fourth-portal placeholder appears beforehand.
6. Zilean gives no digit, but he does ask one final physical observation question: how many Yuumis are in the box. The expected count is server-configurable and currently defaults to the tentative value 34. A correct answer is persisted before a single subtle clue: "There is still a side of this story you haven't seen." Do not repeat directions toward the underside, hole, gate, or tool. The remaining dialogue is a quiet farewell leading to the real personal letter. Do not announce that an envelope has been found; the website cannot detect the physical discovery. After every dialogue beat is finished, the completed view displays only the supplied `yuumi-end-card` artwork, with Yuumi alone reading the card beside the envelope. It has no dialogue, controls, overlays, or other characters.

Physical locations are binding: Yuumi belongs to the upper/visible layer; Morgana is behind the flipping/double right wall; Lux is on the normal visible floor. The false bottom is exclusively the personal epilogue reached through Zilean's final dialogue, never an additional puzzle or part of Lux's puzzle. The Zilean card/NFC is inside the vault, not on the lid.

## Capabilities and Constraints

- One active game is sufficient for the MVP; no player accounts or login.
- Supabase stores durable progress. Desktop polling runs every 2 seconds, with an immediate fetch when the tab becomes visible.
- Newly observed progress transitions animate once. Each valid main NFC scan triggers a distinct full-screen restoration ceremony: playful star trails for Yuumi, a violet shadow break for Morgana, and a prismatic light bloom for Lux. Refresh restores progress without replaying historical completion animations.
- Completed main portals stay marked. Revisiting one keeps its portal crossing, then skips the completed chapter dialogue: Yuumi briefly notes that the player has already been there and shows the saved digit. New chapters unlock only in the sequence Yuumi, Morgana, Lux. Both portal entry and server-side NFC writes enforce this order.
- Exactly three main chapters provide one digit each, in addition to the opening digit given in the introduction. The secret fourth portal unlocks only after all three are complete and the vault's Zilean NFC is scanned. Zilean never supplies a digit.
- Zilean's final count question is a required answer-entry gate. Validate it server-side, persist the solved state, and keep its expected value configurable independently of story rendering. The current default of 34 remains tentative.
- Story scenes, clues, asset references, digits, and vault-code ordering are configurable independently of rendering and animation logic.
- Entering any main portal plays an authored crossing before the destination scene appears. Yuumi uses blue-and-gold star paths, Morgana uses a violet shadow veil, and Lux uses white-and-gold refracted light. Reduced motion retains a short, readable color-and-title transition.
- NFC tokens are validated server-side, with state writes through a server route or edge function. Service credentials remain server-only.
- Hidden developer tooling supports scan simulation, completion, finale testing, and reset; a query parameter alone cannot authorize production writes.
- Multiplayer, Supabase Realtime/WebSockets, video, an audio engine, inventory UI, and a management CMS are outside the MVP.

### Open Decisions

- Actual values of the three chapter digits in Supabase remain to be set. The authorized opening digit is 7, configured in src/content/vault.ts. Default code order: Opening, Yuumi, Morgana, Lux; retain configurability.
- Final confirmed count of the Yuumis in the physical box. The current configurable default is 34.
- Exact number and placement of Yuumi's miniature book magnets and NFC spot, what Morgana's viewing hole initially reveals, the Lux strip's rune layout and moon placement/size after testing the side-opening light, and the final tool/push-gate construction. The Lux target symbol is a moon; its optical match is not yet verified. STORY.md preserves the original dialogue; src/content/story.ts contains the playable edition. Lux's new physical design is recorded here and in CODEX_BRIEF.md; the shape match should be discovered without an additional explanatory dialogue hint.
- Final approval of the implemented scene-to-background assignments. All four characters now have supplied sprites, including Lux and Zilean.
- Supabase/Vercel project setup, deployment URL, credentials, and NFC token provisioning. Store real secrets in appropriate environment configuration, never in product documentation or browser code.

Do not invent final answers or treat temporary development content as confirmed puzzle content.

## Brand Commitments

The product is named Purrtal Box. Player-facing copy and developer documentation are in English; champion names remain Zilean, Yuumi, Morgana, and Lux.

The confirmed format is a visual-novel-like website, not a comic page or storyboard page. The user requested longer, meaningful and poetic dialogue, with at least four extra clicks per sequence. Keep the introduction's courtyard separate from Yuumi's library portal. Keep the stage free of corner branding, decorative captions, chapter-title overlays, and counters; retain necessary accessible icon controls and dialogue instructions. Omit the "Sample digits · local preview" captions from dialogue and collected digits, and omit "Your next discovery is in the box." from the vault footer. Present fullscreen backgrounds, separately layered character sprites, a dialogue box, and click-through story scenes. Portal crossings should feel like moving through a multiverse into another version of reality, with distinct magic for each champion. This clarification supersedes the original comic/picture-movie/storybook wording. Use supplied fantasy artwork. The brief binds Yuumi to playful curiosity, routes, books, stars, blue and gold; Morgana to hidden information, shadows, chains, violet and black; Lux to revelation, light, patterns, white, gold and blue. These are existing commitments, not a newly selected visual system.

## Evidence on Hand

- `CODEX_BRIEF.md`: current product and implementation brief, updated for the four-digit lock (opening gift plus three chapter digits) and the secret fourth portal.
- `STORY.md`: the full supplied story, including English dialogue, authoring notes, and tentative physical details.
- `supabase_schema.sql`: proposed `game_state` and optional `game_events` tables; not evidence of a provisioned database.
- `assets/backgrounds/`: the original 12 fantasy backgrounds plus nine newly supplied scene backgrounds with semantic names. Current assignments live in `src/content/story.ts`.
- `assets/backgrounds/yuumi-end-card.png`: the supplied full-frame ending, shown alone only after all dialogue is complete.
- `assets/manifest.json`: mapping of the 20 new upload names to organized PNG sources and optimized WebP copies under `public/assets/`.
- `assets/characters/yuumi/yuumi_pose_sheet.png`: supplied Yuumi pose sheet.
- `assets/characters/morgana/morgana_pose_sheet.png`: supplied Morgana pose sheet.
- `reference/box_photos/IMG_1417.jpeg`: the available physical-box photograph.
- `reference/blueprints/`: three earlier construction concepts. These and the box photograph are developer references and must not ship with the public website.
- `README_ASSETS.md` and `MANIFEST.txt`: asset guidance and original inventory. The manifest also lists a second photograph that is absent from the current repository; do not assume it is available.

All four characters now use supplied separate sprites. The original pose sheets remain source/reference material and are not shipped as individual character sprites. No new character artwork was generated during implementation.

## Product Principles

- Let the story guide physical discovery and let the box provide the answers.
- Make NFC discoveries visibly and reliably affect the desktop world.
- Preserve continuity of progress and the surprise of the hidden fourth portal.
- Keep content editable without rewriting the application.
- Protect the physical letter's role as the personal ending.

## Accessibility & Inclusion

Respect `prefers-reduced-motion` while preserving understandable progress and completion feedback. Motion follows the device preference automatically; omit the manual pause/play control at the user's request. Provide keyboard-accessible controls for desktop interaction. Keep phone confirmations lightweight and readable.
