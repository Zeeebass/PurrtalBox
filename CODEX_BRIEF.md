# Purrtal Box — technische briefing voor Codex / developer

## 1. Concept

Updated 2026-12-12 for the confirmed four-digit physical lock: Yuumi gives the opening digit (7) during the introduction, followed by one digit from each of the three main chapters. Zilean remains secret and gives no digit. This supersedes the earlier three-digit lock plan while preserving the original supplied story in STORY.md.

Purrtal Box combines a physical gift puzzle box with a desktop visual novel: one fullscreen background at a time, separate character sprites, a dialogue box, and click-through scenes. Designated scenes wait for their corresponding NFC state update. The phone is only an NFC remote and confirmation screen.

There are three main portals (Yuumi, Morgana, Lux), four vault digits (one opening gift and three chapter rewards), and one secret fourth portal (Zilean). There are four NFC tags total. The introduction enters Yuumi directly. The hub subsequently shows the three main destinations in their required order, with later paths visibly locked until their prerequisite is complete. Zilean's card/tag is inside the physical four-digit Riftbound Vault. The false bottom contains the personal letter and belongs only to the epilogue.

The confirmed chapter order is Yuumi, then Morgana, then Lux. A completed chapter unlocks the next portal, and completed portals remain revisitable. Server-side NFC writes enforce the same prerequisites, so scanning a later tag early cannot skip the story.

---

## 2. Opening and live interaction

Start in a dormant world, then introduce Yuumi through ordinary click-through story progression. No NFC scan is required to start. Before entering her portal, Yuumi gives the first lock digit, configured as 7 in src/content/vault.ts. Display it in its own dialogue beat and retain it in collected digits after its reveal and on refresh, without completing a chapter or triggering a restoration effect. Yuumi admits she stole the box, opened its Purrtals, and made a mess; she becomes the travelling companion, not the box's owner. Its true protector and overseer is Zilean, whose identity and role are revealed only after the vault scan. The introduction leads directly into Yuumi's chapter. After Yuumi is restored, the hub presents Morgana as the next path and Lux as a locked future path.

Do not show Zilean, his name as a destination, or a locked fourth-portal placeholder. The secret must survive until the vault's NFC scan.

Desktop polls persisted state every 2000 ms and responds to valid NFC discoveries within approximately 2-3 seconds without refresh. Only newly observed transitions animate; initial hydration restores progress without replaying historical effects.

---

## 3. Main portal loop

Each main chapter presents visual-novel scenes and clues leading to a physical puzzle, then pauses at a matching NFC gate. A valid scan updates Supabase, permits continuation, plays a completion effect once, and reveals that chapter's digit. Clicks cannot bypass a gate. Already satisfied gates do not require rescanning. Chapter and NFC prerequisites follow Yuumi, Morgana, Lux.

Completed portals remain marked and revisitable. A revisit keeps the champion-specific portal crossing, skips the completed chapter dialogue, and shows one short Yuumi reminder that the player has already been there together with the saved digit. Keep scenes, dialogue, clues, asset references, and gate conditions data-driven. Preserve the English dialogue in STORY.md; its Dutch commentary is authoring guidance, not player copy.

---

## 4. Portal identities and physical mechanisms

### Yuumi - The Wayward Path

Chaos, curiosity, routes, books, stars, blue and gold. The chapter opens with Yuumi reacting to the disorder and getting lost, rather than repeating her introduction. The physical magnets are miniature books with covers; player dialogue calls them books and frames the task as tidying the library in the visible upper layer. Moving them to their intended resting place clears access to Yuumi's NFC spot. Hint that putting books away uncovers a doorway, then describe the phone indirectly as a small glass window that wakes at a touch: wake it and hold its back near the uncovered spot. Keep Yuumi's waiting message in the same puzzle language rather than giving away the phone or NFC tag. The exact book count, placement, and NFC location remain to be designed. There is no electronic magnet-position detection: the valid NFC scan sets yuumi_complete and reveals one digit; the chaotic portal stabilizes. This confirmed cleanup mechanic supersedes the original card-and-sleeve route in STORY.md.

### Morgana - The Veiled Path

Darkness, hidden information, shadows, chains, violet and black. The flipping/double right wall reveals a viewing hole. Looking through it is part of the discovery; its exact initial view remains undecided. A hidden Morgana NFC sets morgana_complete, breaks the veil/chains, and reveals one digit.

### Lux - The Luminous Path

Light, revelation, patterns, white, gold and blue. The current physical design replaces the proposed top hole with the existing half-moon-shaped opening in the opposite side of the box; do not require a new hole in the lid. A 5 cm-wide white paper strip across the normal visible floor will carry multiple runes and symbols. Include a moon at the Lux NFC location so the target blends into the other icons. With the box closed, the player shines light through the side opening and looks through Morgana's viewing hole, moving the light toward the matching moon. Reopen the box and tap the Lux NFC there. The intended discovery is the match between the light shape and the moon symbol. Verify the actual light shape, angle, visibility from Morgana's hole, and target size/position physically before fixing the artwork; a crisp moon projection is not yet established. Exact rune artwork remains open. Do not add an explanatory dialogue hint for the shape match; the player should discover it. A scan sets lux_complete and reveals one digit with a prism/light effect. The false bottom is not involved.

---

## 5. Four digits open the vault

When yuumi_complete, morgana_complete, and lux_complete are all true, reveal the complete four-digit vault code and prompt the player to open the physical vault. Default code order: Opening, Yuumi, Morgana, Lux. The opening digit is 7, configured in src/content/vault.ts; the three chapter values still come from Supabase. Keep chapter order configurable, separate from completion order and animation logic. The opening digit always comes first.

This moment does not reveal Zilean. There is no answer-entry form at the vault; Zilean's later secret act contains the final count question and gives no digit.

---

## 6. Secret fourth portal and personal epilogue

The vault contains the gift cards and Zilean card/toploader with its NFC indicator. The story also proposes a small tool for the underside push-gate; exact construction remains open.

After all three main completions, scanning the vault's Zilean NFC sets zilean_scanned. Time freezes on desktop; only now does an antique clock portal appear and Zilean reveal himself as the box's true protector and overseer. His exchange with Yuumi acknowledges that she stole it and scattered its library. Repeated scans must not replay this reveal. Early scans must not bypass the three main completions.

Zilean - The Last Purrtal gives no digit. During his final dialogue he asks how many Yuumis are physically present in the box. The player enters the count in the desktop dialogue UI; the server validates a configurable expected value (tentative default: 34) and persists `zilean_answered` before the story can continue. After the answer, retain exactly one subtle physical clue: "There is still a side of this story you haven't seen." Replace the repeated directions, gate metaphor, and explicit instruction to look beneath the box with a quiet farewell. Do not announce that an envelope has been found; the website cannot detect the physical discovery. Keep the physical underside push-gate, tool, and false floor as construction context; do not explain their operation in player dialogue. Completing it persists `zilean_final_complete`; this records narrative completion, not proof that the physical letter was opened.

The final invitation is to open the real personal letter. After all dialogue is complete, show only the supplied full-frame `yuumi-end-card` artwork: Yuumi alone reading the card beside the envelope. The final view has no dialogue, controls, overlays, or other characters. No digital letter and no extra puzzle. The application cannot detect the physical vault or false floor opening; the vault's NFC is the bridge to the final act.

---

## 7. Website-stijl

Geen klassieke "escape room webform".

De bevestigde vorm is een visual-novel-like website:
- één scène tegelijk met een fullscreen achtergrond;
- losse character sprites boven de achtergrond;
- een dialoogvenster;
- doorklikbare story-scènes en fantasy portals als navigatie;
- expliciete wachtmomenten totdat het bijbehorende NFC-event de game state bijwerkt.

Dit is geen strippagina of storyboardpagina. Klikken mag een NFC-wachtmoment niet overslaan. Als de vereiste game state al bereikt is, hoeft de speler niet opnieuw te scannen.

Elke click:
- kan nieuwe tekst laten verschijnen;
- kan naar een nieuwe illustratie crossfaden;
- kan subtiele parallax geven;
- kan foreground-character PNG's over een achtergrond schuiven;
- kan korte particle/glow effects geven.

Gebruik:
- grote fullscreen backgrounds;
- character cutouts/sprites met transparante achtergrond;
- text cards / dialogue boxes;
- portals als centrale visuele navigatie.

Animaties:
- CSS / Framer Motion is prima;
- respecteer `prefers-reduced-motion`;
- vermijd extreem zware video als het met afbeeldingen/overlays kan.

---

## 8. Desktop versus telefoon

### Desktop
Hoofdinterface.
Hier gebeurt:
- verhaal
- portalkeuze
- puzzelteksten
- animaties
- voortgang
- vault digits

### Telefoon
Alleen NFC-trigger.

Een NFC opent bijvoorbeeld:
- `/tap/zilean?token=...`
- `/tap/yuumi?token=...`
- `/tap/morgana?token=...`
- `/tap/lux?token=...`

Die pagina:
1. valideert token;
2. registreert event;
3. update game state;
4. toont een korte mooie bevestiging;
5. hoeft GEEN volledige game UI te tonen.

Voorbeeldtekst:
"Something moved between worlds. Look at the larger screen."

---

## 9. Supabase — MVP

Voor deze cadeaubox is één actieve game voldoende.
Dus MVP mag een singleton / één `game_state` record gebruiken.

Later kan `session_id` toegevoegd worden als er meerdere dozen/spelers moeten bestaan.

### Tabel: game_state

Voorstel:

```sql
create table game_state (
  id bigint primary key generated always as identity,
  game_key text unique not null,
  zilean_scanned boolean not null default false,
  yuumi_complete boolean not null default false,
  morgana_complete boolean not null default false,
  lux_complete boolean not null default false,
  zilean_answered boolean not null default false,
  zilean_final_complete boolean not null default false,

  yuumi_digit int,
  morgana_digit int,
  lux_digit int,

  updated_at timestamptz not null default now()
);
```

### Optionele event-log

```sql
create table game_events (
  id bigint primary key generated always as identity,
  game_key text not null,
  event_type text not null,
  metadata jsonb,
  created_at timestamptz not null default now()
);
```

Event examples:
- `NFC_ZILEAN`
- `NFC_YUUMI`
- `NFC_MORGANA`
- `NFC_LUX`
- `PORTAL_YUUMI_SOLVED`
- `PORTAL_MORGANA_SOLVED`
- `PORTAL_LUX_SOLVED`
- `ZILEAN_DIALOGUE_COMPLETE`

Event log is handig voor debugging.

---

## 10. Polling

Voor de eerste versie hoeft Supabase Realtime niet.

Desktop:
- na load: poll `/api/state` of Supabase direct;
- interval: 2000 ms;
- vergelijk nieuwe state met vorige state;
- trigger alleen animatie wanneer een waarde van false -> true verandert;
- voorkom dat dezelfde animatie elke poll opnieuw speelt.

Pseudo:

```ts
let previousState = null;

setInterval(async () => {
  const next = await getGameState();

  if (previousState) {
    if (!previousState.zilean_scanned && next.zilean_scanned) {
      playSecretZileanReveal();
    }

    if (!previousState.yuumi_complete && next.yuumi_complete) {
      playPortalCompletion("yuumi");
    }

    if (!previousState.morgana_complete && next.morgana_complete) {
      playPortalCompletion("morgana");
    }

    if (!previousState.lux_complete && next.lux_complete) {
      playPortalCompletion("lux");
    }
  }

  previousState = next;
}, 2000);
```

Gebruik visibility handling:
- wanneer browser tab terug active wordt: direct state ophalen;
- niet wachten op de volgende interval.

---

## 11. NFC-beveiliging

Niet kritisch zoals banking/security, maar voorkom dat willekeurige URLs makkelijk events kunnen triggeren.

Elke NFC-tag krijgt een lange random token.

Voorbeeld:
`https://site.example/tap/morgana?t=RANDOM_LONG_SECRET`

Server-side:
- token -> champion mapping;
- nooit de Supabase service key in frontend;
- write via server route / edge function.

MVP kan eventueel eenvoudiger, maar bovenstaande is de gewenste vorm.

---

## 12. State machine

The interface must be reconstructable from persisted progress. Narrative scene position and durable NFC completion are separate concerns.

- INTRO: dormant world and click-through Yuumi introduction. No Zilean prerequisite.
- HUB_ACTIVE: introduction finished; main portal navigation and scenes.
- PORTAL_COMPLETE: per-champion completion flags; marked portal and revisitable digit.
- VAULT_READY: all three main completion flags are true; show the configured four-digit code. Keep the fourth portal secret.
- SECRET_PORTAL_UNLOCKED: all three main flags and zilean_scanned are true; Zilean's portal/dialogue is available.
- ZILEAN_QUESTION_SOLVED: the server-validated Yuumi count sets zilean_answered and permits the remaining final dialogue.
- EPILOGUE: zilean_final_complete records completion of the final dialogue. Preserve the real letter as the ending.

zilean_scanned is never a start-game flag. No zilean_digit exists. The only Zilean answer gate is the configurable physical Yuumi-count question described above.

---

## 13. Data-driven content

Maak verhaal niet verspreid als losse hardcoded JSX.

Bijvoorbeeld:

```ts
const chapters = {
  yuumi: {
    title: "Yuumi",
    theme: "wonder",
    scenes: [
      {
        background: "/assets/backgrounds/...",
        character: "/assets/characters/yuumi/...",
        text: "..."
      }
    ]
  }
}
```

Dit maakt het later makkelijk om:
- tekst te herschrijven;
- afbeeldingen te vervangen;
- een scene toe te voegen;
- volgorde aan te passen.

---

## 14. Assets

De aangeleverde ZIP bevat:
- meerdere fantasy backgrounds;
- Yuumi pose sheet;
- Morgana pose sheet;
- foto's/blueprints van de fysieke doos als developer-reference.

All four characters have supplied transparent in-story sprites. The original 20-image delivery plus the later full-frame `yuumi-end-card` artwork are mapped in assets/manifest.json and optimized under public/assets/. See README_ASSETS.md.

Bestandsnamen mogen tijdens implementatie worden opgeschoond.

---

## 15. Confirmed stack

Next.js + TypeScript, CSS Modules, Motion (Framer Motion), Supabase Postgres, server routes or an edge function for NFC writes, and Vercel deployment. No accounts/login. Phone tap pages remain lightweight. The application is implemented locally. Live Supabase credentials and deployment remain to be configured; see README.md.

---

## 16. Dev/debug functies

Maak een verborgen dev panel of query parameter, bijvoorbeeld:
`?debug=1`

Daarmee:
- reset game;
- simuleer Zilean NFC;
- simuleer Yuumi NFC;
- simuleer Morgana NFC;
- simuleer Lux NFC;
- zet alle portals complete;
- test finale.

Zonder dit wordt animatie-debugging onnodig vervelend.

Reset moet NIET prominent zichtbaar zijn voor de speler.

---

## 17. MVP acceptance criteria

1. A fresh game starts the Yuumi story without an NFC scan; Zilean and the secret portal remain absent.
2. The three main chapters display fullscreen scenes, separate sprites, and dialogue with click/keyboard advancement.
3. Each corresponding NFC scan updates Supabase and desktop within approximately 2-3 seconds without refresh.
4. Each main completion effect plays once and reveals exactly one configured digit.
5. NFC gates cannot be skipped by clicking; unrelated scans do not satisfy them. Revisit/refresh of satisfied gates does not require rescanning.
6. Main portals can be revisited. Yuumi is first, Morgana unlocks after Yuumi, and Lux unlocks after Morgana. Early portal entry and early NFC scans cannot bypass this order.
7. Three completions reveal the complete four-digit code in configured order, without revealing the secret portal.
8. The vault's valid Zilean scan reveals the fourth portal and final dialogue once; early scans cannot bypass prerequisites.
9. Zilean gives no digit. He asks for the number of Yuumis in the physical box; incorrect answers preserve the input and keep the dialogue gated, while the configurable correct answer persists and permits the final dialogue to lead to the personal-letter epilogue.
10. Refresh restores durable progress and unlocked portals without replaying historical reveal effects. Returning to the tab fetches immediately.
11. Phone routes show concise confirmations; invalid tokens cannot mutate state.
12. Hidden debug tools simulate all four NFC events, complete the three main portals, test the secret dialogue, and reset. A query parameter alone cannot authorize production writes.
13. Keyboard and reduced-motion operation preserve understandable progress, clues, and digits.

---

## 18. Niet in MVP

Nog niet nodig:
- accounts;
- multiplayer;
- WebSockets/Supabase Realtime;
- video;
- audio engine;
- ingewikkelde inventory UI;
- beheer-CMS.

Eerst de volledige fysieke/digitale loop betrouwbaar werkend krijgen.

---

## 19. Belangrijkste ontwerpprincipe

De website en de doos mogen elkaar nodig hebben.

De website vertelt niet:
"Klik hier om verder te gaan."

De website vertelt een verhaal waardoor de speler begrijpt wat zij fysiek moet onderzoeken.

De box geeft fysieke antwoorden, routes en NFC-momenten.

De NFC maakt een fysiek moment digitaal zichtbaar:
de speler raakt iets in de echte doos aan en twee seconden later verandert de wereld op haar laptop.

Dat live-reactiemoment is een van de belangrijkste effecten van de hele ervaring.
