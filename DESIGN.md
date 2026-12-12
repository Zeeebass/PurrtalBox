---
name: Purrtal Box
description: A painted world framed in twilight ink and antique gold.
colors:
  ink: "#0d1625"
  paper: "#f8f0df"
  gold: "#d9bd80"
  line: "#8e794e"
typography:
  display:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "clamp(64px, 7vw, 96px)"
    fontWeight: 400
    lineHeight: 1.07
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Cinzel, Georgia, serif"
    fontSize: "clamp(28px, 3.2vw, 46px)"
    fontWeight: 400
    lineHeight: 1.25
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "clamp(16px, 1.55vw, 21px)"
    lineHeight: 1.65
components:
  button-primary:
    backgroundColor: "#111d2bd9"
    textColor: "#f9efd6"
    padding: "17px 25px"
  button-primary-hover:
    backgroundColor: "{colors.gold}"
    textColor: "#152034"
  button-tool:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    padding: "10px"
  button-tool-hover:
    backgroundColor: "#12223999"
    textColor: "{colors.gold}"
---

# Design System: Purrtal Box

## Overview

**Creative North Star: "A little world between worlds"**

Supplied painted environments establish the world. Transparent character sprites, a fine gold frame, and an opaque-enough twilight dialogue surface make that world playable. The interface is quiet around the artwork and clear wherever the player must read or act.

This record describes the implemented visual novel in `src/components/Novel.tsx`, its CSS module, the phone confirmation component, and the global styles and font imports. The user-pinned visual novel direction governs the work; the degraded seed is not a visual authority. Product sequence and unresolved content remain in `PRODUCT.md`; the first-surface composition belongs in `.impeccable/surfaces/src-app-page-tsx.md`.

**Key Characteristics:**

- Fullscreen paintings with separately layered character sprites.
- Antique gold rules and warm text over twilight ink.
- Cinzel for world identity; Figtree for reading and controls.
- Gentle scene transitions with automatic reduced-motion support.

## Colors

The interface uses a restrained warm metal and paper palette over blue-black surfaces; most color variety comes from the paintings.

### Primary

- **Antique gold:** brand, speaker names, borders, navigation emphasis, and action hover fill.

### Neutral

- **Twilight ink:** root background and the family of dark surfaces beneath readable content.
- **Warm paper:** primary text, softened relative to pure white.
- **Aged metal line:** quiet separators, digit underlines, and scrollbar detailing.

**The Painted Color Rule.** Let supplied environments carry scene color; keep shared reading surfaces dark and their framing warm.

Chapter names and portal halos use their configured blue, violet, or warm light color. Restored names become gold and gain a check plus written status and digit, so color alone never communicates completion.

## Typography

**Display Font:** Cinzel, with Georgia and serif fallbacks.

**Body Font:** Figtree, with a sans-serif fallback.

Both families are self-hosted through the font imports in `src/app/layout.tsx`. The hierarchy uses role-specific fluid sizes rather than a mathematical scale. Cinzel is regular-weight throughout the visible headings, speaker names, and revealed numerals; Figtree carries dialogue, instructions, statuses, and controls.

The frontmatter records the opening display, hub headline, and dialogue body roles. Dialogue has a maximum measure of 72 characters. Supporting controls generally range from 11 to 15 pixels on desktop. Phone confirmation body text is 16 pixels with 1.8 line-height. Numerals are enlarged, centered, and separated from their champion labels; scene counters are omitted to keep attention on the dialogue.

**The Reading Voice Rule.** Keep dialogue in Figtree and reserve Cinzel for names, headings, and discoveries.

## Layout

The story is a single isolated stage, sized to `100svh` with a 760-pixel minimum height. Painted backgrounds fill it with centered cover cropping. A small icon-only toolbar floats above the scene, character sprites occupy the right side, and dialogue anchors near the bottom. Corner branding, decorative captions, footer taglines, and visible chapter headings are omitted. Chapter headings remain available to assistive technology. Normal desktop dialogue spans the center 76% of the stage; at widths of 1500 pixels and above it narrows to 64%. Spacing is tailored to the illustrated composition; there is no shared numeric spacing scale.

The desktop hub places three transparent navigation targets over the supplied three-door painting. Each target has a name, path title, and action, locked, or completion status. The required order is Yuumi, Morgana, Lux; a locked destination names the chapter that must be restored first. The secret destination is absent from navigation until unlocked; it then appears as a separate text action. Do not add an empty fourth slot.

At widths of 760 pixels and below, the stage has a 780-pixel minimum height and may require vertical scrolling on shorter screens. Dialogue widens to 88%, sprites move upward, the fullscreen control disappears, and portal choices become vertically stacked dark rows. The hub artwork remains a cropped backdrop. Dialogue becomes 16 pixels with 1.6 line-height. The digits journal fits within the available width. The vault code uses four equal columns in Opening, Yuumi, Morgana, Lux order; the opening gift remains accessible in the journal after its introduction scene.

At desktop widths of at least 800 pixels and heights of at most 800 pixels, the stage minimum drops to 640 pixels, header spacing tightens, and dialogue becomes 17 pixels with 1.55 line-height. These are implemented adaptations, not a promise that every scene fits without scrolling at every viewport size.

Phone NFC confirmations use a separate centered column with a 410-pixel message limit and a full small-viewport-height background. They do not reproduce the desktop stage.

## Elevation & Depth

Depth comes from the painting, layered transparent sprites, dark vignettes, and thin borders. Dialogue uses a nearly opaque diagonal ink gradient so the artwork does not interfere with reading. Headings have diffuse dark text shadows; sprites have a soft drop shadow. Portal hover and focus introduce an inset colored glow. Clock rings use diffuse gold light during the secret reveal. These are scene effects, not a generic floating-card shadow system.

Background changes crossfade over one second; sprite changes fade and move 14 pixels over 0.4 seconds. Entering a main portal uses a 1.6-second full-screen crossing before the destination appears. A shared expanding arch preserves spatial continuity without repeating the small portal icon. Dense sparkles and magical dust carry the motion, while their material changes by world: Yuumi has orbiting blue-and-gold star paths, Morgana draws a violet veil through pale glints, and Lux refracts white-and-gold rays into prismatic shards. A newly observed secret reveal uses a 3.4-second desaturation and clock-ring sequence. The device's reduced-motion preference replaces spatial movement with a brief static color field, sparkling threshold, and written destination. The manual pause/play control was removed at the user's request. A restored session establishes a baseline without replaying discovery effects. The sidecar carries the exact motion and shadow extensions.

## Shapes

Reading surfaces and actions are predominantly square, with thin metal-colored borders. Inset corner strokes give the outer scene frame and dialogue a restrained ornamental finish. Arches belong to the portal mark, portal halo, and phone confirmation symbol. Circles and rotated squares belong to clock imagery. These shapes are world-specific motifs, not interchangeable container styles.

## Components

### Buttons

The main action is a dark rectangular button with a gold outline, an inline arrow, and a gold-filled hover state. Small secondary actions are transparent with an underline or no border. Header tools are compact icon buttons with descriptive accessible names and a dark hover surface. All interactive controls inherit the global two-pixel warm focus outline with a six-pixel offset. Disabled actions use native disabled behavior; opacity reduction appears on the opening and previous-dialogue controls.

### Dialogue

The bottom dialogue surface has a fine border, inset corner strokes, and a speaker tab interrupting its upper edge. Story text remains separate from the footer controls and is announced through a polite live region. Clicking the text advances where allowed; the explicit Continue button provides keyboard-equivalent operation. NFC wait states replace Continue with a scan icon and written instruction. Previous navigation and revealed digits remain visually distinct; there is no visible scene counter.

### Portal navigation

Desktop targets align with the painting rather than behaving as independent image cards. Hover and keyboard focus illuminate the corresponding arch. Restored portals retain their entrance action and display their digit. On narrow screens, the same destinations become readable stacked rows without the decorative halo.

Activation does not switch worlds immediately. The chosen arch expands into a full-screen threshold, announces the crossing, and yields to the destination painting only after the champion-specific effect completes. The overlay blocks repeated activation during the transition.

### Digits journal

A bordered ink panel opens beneath the header. A short heading and close control precede separated champion rows with emphasized values. This is a compact progress reference, not a separate inventory screen.

### Feedback and phone confirmation

Desktop discovery notifications use a bordered ink surface, warm text, and a polite status role. A newly observed main NFC completion also fills the stage with a 3.2-second champion-specific ceremony: Yuumi spirals blue-and-gold star trails around a playful irregular seal, Morgana breaks a violet shadow seal into wing-like arcs and streaks, and Lux blooms through a rotating prism with white, gold, and blue rays. These effects sit beneath the written status, play once, and do not intercept controls. Reduced motion holds a readable static magical composition. Errors use a separate alert with Retry. The phone page uses one arch symbol, a Cinzel heading, explanatory body copy, and a retry button only on failure. Loading, success, and error each receive explicit text as well as a distinct icon.

## Do's and Don'ts

### Do:

- **Do** preserve separate painting, sprite, and dialogue layers.
- **Do** use supplied optimized artwork and retain its provenance mapping.
- **Do** preserve readable ink surfaces, visible keyboard focus, and written progress states.
- **Do** keep state changes understandable with reduced motion.

### Don't:

- **Don't** turn the experience into a comic grid or a commercial landing page.
- **Don't** reveal a portrait, named destination, or placeholder for the secret portal before unlock.
- **Don't** promote sample digits, debug controls, or sample-digit notices into permanent player-facing visual motifs.
- **Don't** substitute a pose sheet or physical construction photograph for a scene sprite or background.
