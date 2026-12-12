# Purrtal Box

A fullscreen visual novel for the physical Purrtal Box. Yuumi gives the first lock digit, 7, in the introduction and introduces three paths; each physical NFC discovery restores a portal and reveals one more digit. The vault contains the NFC tag that reveals Zilean's secret final act.

## Run locally

Requires Node.js 20.9 or newer (Node 24 used for verification).

```sh
npm install
npm run dev
```

Open http://localhost:3000. On Windows PowerShell, use `npm.cmd` if the execution policy blocks `npm.ps1`.

Without Supabase credentials, development runs a **local preview** with clearly labeled chapter sample digits **3, 7, 2**, following the configured opening digit **7** (preview code **7372**). Progress is saved in the gitignored `.local/game-state.json`; narrative position is saved in the current browser. The three chapter values are development fixtures; the opening digit is the authorized value.

Open http://localhost:3000/?debug=1 for scan simulation and reset controls. Preview controls work only with the local preview store, never against a configured Supabase database. The phone can reach the development server using the computer's LAN IP when both devices are on the same network and the firewall allows it.

## Connect the physical box

1. Create a Supabase project and run `supabase_schema.sql` for a fresh installation. It enables row-level security and blocks browser roles from direct table access. This file is not a migration for an older installed schema.
   If the table already exists from an earlier version, run `supabase_migration_zilean_answered.sql` once to add the persisted Zilean answer gate.
2. Create the singleton `game_state` row with game_key `purrtal-box-01` and set the actual `yuumi_digit`, `morgana_digit`, and `lux_digit` to single digits 0–9. Set the four-digit physical lock to the opening digit (7 by default) followed by these three chapter digits in Yuumi, Morgana, Lux order. The chapter values are not supplied as production defaults.
3. Copy `.env.example` to `.env.local`. Set `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, and, if needed, `GAME_KEY`. Set `ZILEAN_YUUMI_COUNT` to the final physical count (the current tentative default is 34). Never prefix the service key, puzzle answer, or NFC tokens with `NEXT_PUBLIC_`.
4. Generate four different long random tokens, for example with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Set the four `NFC_TOKEN_*` values. Keep them private.
5. Program each physical NFC tag with `https://YOUR-DOMAIN/tap/yuumi?token=YOUR_TOKEN`, substituting its champion and token. Supported champions: `yuumi`, `morgana`, `lux`, `zilean`. The `t` query alias also works.
6. Keep the Zilean NFC **inside the vault**. A Zilean scan is rejected until all three main portals are complete. There is no initial Zilean scan; his secret act gives no digit.
7. Deploy to Vercel with the same server-only environment variables. Restart/redeploy after changing environment values. Test with the actual box, phones, NFC tags, and final lock digits before gifting.

Tap pages register a POST after loading; merely fetching or prefetching a page does not mutate progress. Tokens are checked server-side, duplicate taps are harmless, and each database write updates only the relevant flag. Desktop polls every two seconds and immediately on tab return. The optional event-log table is supplied but event logging is not implemented yet.

Production requires Supabase and valid digit values. It never automatically uses preview data. `PURRTAL_LOCAL_PREVIEW=1` is an explicit local-only option for checking a production build; it is ignored on Vercel and must not be enabled for a public deployment.

## Edit the experience

- `src/content/story.ts`: dialogue, scene backgrounds, sprites, and per-scene NFC gates, expanded from `STORY.md` at the user's request. The intro, main chapters, vault, final act, and epilogue each include four additional beats.
- `src/content/vault.ts`: opening digit (7) and chapter digit order (default Yuumi, Morgana, Lux). The opening digit always comes first.
- `src/lib/game.ts`: chapter identifiers, four-digit code assembly, state projection, and local preview fixtures.
- `ZILEAN_YUUMI_COUNT`: server-only expected answer for Zilean's final Yuumi-count question; change it without editing the UI or dialogue code.
- `src/components/Novel.module.css`: fullscreen composition, champion-specific portal crossings, portal hotspots, dialogue, sprites, and responsive rules.
- `assets/manifest.json`: original upload names mapped to semantic source and public asset paths.

The story follows Yuumi, Morgana, then Lux. Yuumi stole the box and made a mess; Zilean's role as its true protector and overseer is revealed only after the vault scan. The introduction enters Yuumi's portal directly. Restoring Yuumi unlocks Morgana; restoring Morgana unlocks Lux. Completed portals remain revisitable, while both the hub and server reject attempts to skip ahead. Yuumi asks the player to tidy the upper layer's miniature book magnets, described in dialogue as cleaning the library. Moving the books clears access for the NFC scan that restores her portal. Her clue describes a small glass window that wakes at a touch and asks the player to hold its back near the uncovered spot; her waiting message avoids explicitly naming the phone or NFC tags. The exact book arrangement, physical target markings, and three real chapter digit values still need finalization.

The 20 newly supplied PNG originals have been moved into semantic paths under `assets/backgrounds/` and `assets/characters/`. `npm run assets` regenerates optimized WebP files under `public/assets/`, preserving transparency. Older backgrounds and pose sheets remain as source/reference material. Physical construction photos are never published.

## Verify

```sh
npm run typecheck
npm test
npm run build
```

With the dev server running, `node scripts/browser-check.mjs` checks the complete preview flow and captures desktop/mobile screenshots under `.impeccable/review/`. It uses installed Microsoft Edge through Playwright and resets **local preview progress**; do not run it during a real playthrough. The script refuses live mode because preview controls are absent.

After building, `node scripts/server-check.mjs` starts a temporary production server on port 3109 and verifies production configuration guards, token validation, ordered scans, and the final unlock using ephemeral test tokens. It also resets local preview progress and never contacts a live Supabase project.

Automated checks cover the required Yuumi-to-Morgana-to-Lux order, locked portals, rejected early scans, NFC gates, unrelated/duplicate scans, early-secret rejection, refresh persistence, configured code assembly, invalid tokens, cross-origin writes, the final dialogue, mobile layout, and missing-token feedback. Actual Supabase and physical NFC integration require the deployment credentials and hardware.

The implementation follows the [Next.js App Router documentation](https://nextjs.org/docs/app/getting-started) and [Supabase filtered updates](https://supabase.com/docs/reference/javascript/update).
