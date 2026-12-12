# Working on Purrtal Box

## Read First

Read `PRODUCT.md`, `CODEX_BRIEF.md`, and `STORY.md` before work. PRODUCT.md records durable product context and confirmed decisions; CODEX_BRIEF.md preserves detailed requirements and examples. Later explicit user decisions take precedence; update affected context consistently rather than silently discarding requirements. Read `README_ASSETS.md` when working with artwork.

The implemented stack is Next.js App Router, TypeScript, CSS Modules, Motion (Framer Motion), and server-side Supabase integration, with Vercel as the deployment target. Use English for player copy and new developer documentation. See README.md for local preview, NFC setup, and verification commands.

## Product Boundaries

- Desktop/laptop is the main story interface. Phone NFC routes are lightweight trigger/confirmation pages.
- Preserve the sequence: dormant world, Yuumi introduction without NFC, three main chapters, four-digit code, physical vault, Zilean NFC, secret fourth portal/final dialogue, personal-letter epilogue. Keep Zilean and his portal completely hidden before the vault scan; no portrait, named destination, or locked fourth-slot teaser.
- Preserve physical placement: Yuumi in the upper layer, Morgana behind the right double wall with a viewing hole, Lux on the visible floor. Lux uses the existing half-moon-shaped opening in the opposite side of the closed box, viewed through Morgana's hole; the player moves the light to a matching moon among runes and symbols on the 5 cm-wide white floor strip, then reopens the box and scans there. This replaces the top-hole proposal; preserve the lid. Verify light shape and alignment physically before finalizing target artwork. Zilean's NFC is inside the vault. The underside push-gate/false bottom belongs only to the epilogue.
- The MVP needs one active game and no player accounts. Do not add multiplayer, Realtime/WebSockets, video, an audio engine, inventory, or a CMS without a scope change.

## Content and State

- Keep story scenes, text, clues, asset references, digits, and digit ordering in configuration separate from rendering and animation code. Do not scatter story content through JSX.
- Yuumi's physical task is cleaning the upper layer: move magnets to their intended resting place to clear access for the phone tap. Hint at the newly uncovered portal-unlock spot. Keep the NFC scan as the completion signal; do not invent magnet sensors or replace the physical cleanup with an on-screen confirmation.
- Model click-through scenes and designated NFC gates in scene configuration. Pause advancement at a gate until its corresponding persisted game-state condition is satisfied; clicks must not bypass it. An already satisfied gate must not demand another scan.
- Keep unresolved puzzle content explicitly marked. Do not invent final vault digit values or physical puzzle details; clearly distinguish development fixtures from production configuration.
- Derive durable progress from Supabase. Reconstruct the interface on initial load and refresh from persisted state.
- Poll every 2000 ms and fetch immediately when the tab becomes visible. Compare successful state snapshots; animate newly observed false-to-true transitions once. Initial hydration establishes a baseline and must not replay historical completion animations.
- Give every newly observed main NFC completion its own full-screen magical restoration: blue-and-gold star trails for Yuumi, a violet shadow break for Morgana, and a white-gold prismatic bloom for Lux. Keep the written restored status and an intentional reduced-motion state.
- Support chapter revisits. Completed portals remain marked and their digits remain accessible. Enforce the confirmed chapter order Yuumi, Morgana, Lux in both portal navigation and server-side NFC writes. The introduction enters Yuumi directly; completing Yuumi unlocks Morgana, and completing Morgana unlocks Lux.
- Yuumi gives the configurable opening digit (7) during the introduction without NFC; retain it in collected digits after reveal and on refresh. Assemble the four-digit vault code after the three main portals complete, with Opening first and configured chapter order (default Yuumi, Morgana, Lux), independently of solve order or animation logic. Reveal the secret Zilean portal only after all three completions and a valid Zilean NFC scan. Zilean gives no digit, but his final dialogue includes a server-validated, persisted count question asking how many Yuumis are in the physical box. Keep its expected answer configurable; 34 is tentative.
- STORY.md preserves the original supplied story. The user-authorized expanded dialogue lives in src/content/story.ts: at least four additional beats for the introduction, each main chapter, vault sequence, final act, and epilogue. Keep character voices distinct and physical clues usable. Its Dutch commentary is authoring guidance, not player copy.

## NFC and Developer Tools

- Validate long random NFC tokens and their champion mapping server-side. Write state through server routes or edge functions; never expose Supabase service credentials or token mappings in browser bundles.
- Repeated scans must not undo progress or repeatedly trigger completion effects. Reject invalid tokens without modifying game state.
- Keep reset and simulation controls out of the normal player experience. Support each NFC simulation, completing all portals, and finale testing. A debug query parameter can expose controls but must never be the sole authorization for production writes.
- Keep real credentials and NFC secrets out of committed files and documentation.

## Assets and Interface Work

- Build a visual-novel-like website: one scene at a time with a fullscreen background, separate character sprites, a dialogue box, and click-through progression. Do not present the experience as a comic page, panel grid, or storyboard page.
- Use supplied artwork and preserve the visual-novel commitments in PRODUCT.md and the brief. Inspect source images before treating pose sheets as isolated sprites.
- Use the supplied separate sprites for all four characters. Their source mappings are in `assets/manifest.json`; `npm run assets` regenerates optimized public copies and provenance sidecars. Keep physical photos and blueprints under `reference/` out of public assets.
- Keep scenes image-based and efficient; follow README_ASSETS.md's production image guidance and preload only the next scene rather than the entire asset library.
- Provide keyboard-accessible controls and respect `prefers-reduced-motion`. Progress and revealed digits must remain understandable without decorative motion.
- Do not cut directly from portal selection into a main chapter. Play the champion-specific crossing first: Yuumi's blue-and-gold star paths, Morgana's violet veil, or Lux's refracted light. Keep a short readable transition when motion is reduced or paused.
- The confirmed Impeccable build workflow lives in `.impeccable/config.json`; use that configuration rather than duplicating the setting in product context.

## Verification Expectations

For documentation-only changes, check consistency with the brief and confirmed decisions, referenced paths, and configuration syntax. For application changes, run relevant checks: `npm run typecheck`, `npm test`, and `npm run build`. With the dev server running, `node scripts/browser-check.mjs` checks the preview flow in installed Microsoft Edge; it resets local preview state, so never run during a real playthrough. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`. Do not report unexecuted tests as passing.

Use these acceptance scenarios for the future implementation:

1. A fresh game starts with a dormant world and click-through Yuumi introduction, without requiring NFC. The hub exposes only the three main portals and reveals no Zilean identity or secret fourth slot.
2. The introduction enters Yuumi first. Morgana remains locked until Yuumi is restored, and Lux remains locked until Morgana is restored. Early NFC scans are rejected server-side. Each chapter displays scenes, its own NFC completes it, and its configured digit is revealed. Completion effects play once per newly observed transition despite repeated polling or scans.
3. Revisit completed chapters and refresh at each durable progress stage. Completed status and digits survive; historical completion effects do not replay. Returning to a hidden tab fetches immediately.
4. The introduction gives opening digit 7 without NFC. Three main completions each add one digit; the full code has four digits in Opening, Yuumi, Morgana, Lux order. The opening digit remains accessible after refresh. The secret fourth portal remains hidden until the vault's Zilean NFC is scanned. That scan changes the desktop within approximately 2-3 seconds and reveals the time-freeze/portal transition once. Early or repeated scans cannot bypass prerequisites or replay the reveal. Refresh restores an already unlocked portal. Zilean has no digit; his configurable Yuumi-count answer gate must be solved before the epilogue.
5. Each phone route shows a concise confirmation without the desktop game UI. Invalid tokens cannot alter state, and browser assets contain no service credentials or secret token mappings.
6. Developer controls simulate all scans, complete portals, test the finale, and reset progress. Player UI does not prominently expose reset, and a query parameter alone cannot grant production write access.
7. Desktop controls work with a keyboard. Reduced-motion mode still communicates portal completion, the secret reveal, and digits clearly. The vault/epilogue preserves the physical letter and never turns the false bottom into a main puzzle.
8. Story scenes advance by click or an equivalent keyboard control. At an NFC gate, repeated advancement attempts cannot skip the wait; the matching persisted update permits continuation. An unrelated NFC update does not satisfy that gate, and a gate already satisfied on load or revisit does not require rescanning.
9. Entering Yuumi, Morgana, or Lux shows that portal's distinct full-screen crossing before its first scene. Re-entry plays the crossing again; reduced motion avoids rushing or rotating movement while preserving clear feedback.
10. A newly observed valid NFC scan plays the matching champion's restoration ceremony once. Refreshing an already completed state does not replay it, and reduced motion preserves a readable static magical state.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
