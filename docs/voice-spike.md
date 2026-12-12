# Character voice feasibility spike

Researched 12 December 2026. Scope: estimate and recommended approach only, as confirmed by the user. No audio generated, paid requests made, or player behavior changed. Audio remains outside the implemented MVP; this report explores an extension.

## Recommendation

Use prerecorded, per-scene dialogue, generated during development and served as static MP3 files. Keep the existing written dialogue and manual advancement. Start with a short Yuumi/Zilean audition before producing the whole story.

The user requires the actual League of Legends character voices, rather than newly designed voices with similar personalities. For this estimate, assume the English base-character performances; the exact performance/reference set still needs confirmation before production. New dialogue therefore needs an authorized voice clone, voice conversion using an authorized target voice, or a new recording by the original performer. Existing game lines alone cannot cover the custom script.

Exact voice fidelity is untested. No matching licensed voice models or recording permissions were established during this spike. Treat voice availability as an unresolved dependency, not as something included in a low-cost TTS subscription.

## Measured script size

Counted directly from the exported scene arrays in `src/content/story.ts`, including completed-chapter revisits and the latest Zilean addition. Each nonempty character scene is one proposed audio clip. Narrator text stays written-only.

| Speaker | Clips | Words | Characters |
| --- | ---: | ---: | ---: |
| Yuumi | 44 | 738 | 3,931 |
| Morgana | 9 | 113 | 609 |
| Lux | 8 | 124 | 633 |
| Zilean | 16 | 246 | 1,331 |
| Total character speech | 77 | 1,221 | 6,504 |

Three additional nonempty narrator scenes contain 21 words / 122 characters. Lux's empty digit scene needs no speech. Configured digits and the expected count answer must not be baked into recordings as development fixtures.

At an assumed 120–150 words per minute, this is about 8–10 minutes of speech, before dramatic pauses. At 96–128 kbps MP3, that implies roughly 6–10 MB for the whole character library. These are calculated estimates, not measured audio output; slower performances and pauses increase both.

## Generating the actual voices

ElevenLabs is a candidate for an audition, not a proven match. Its Instant Voice Cloning documentation recommends approximately 1–2 minutes of clear, consistent audio without background noise or reverb and requires confirmation of rights and consent. Access to recordings does not itself establish that authorization. Processed character voices, short combat calls, and highly varied performances may make matching a quiet conversational scene harder. [Instant Voice Cloning](https://elevenlabs.io/docs/eleven-creative/voices/voice-cloning/instant-voice-cloning)

Professional Voice Cloning is not a service where we can simply upload another actor's recordings: ElevenLabs says the speaker must create and verify their own clone, then may share access privately. This makes access to an approved model a separate dependency. [Professional clone sharing requirement](https://elevenlabs.io/docs/help-center/product/voices/voice-cloning/can-i-create-a-professional-voice-clone-of-someone-elses-voice)

The provider prohibits cloning a living person's voice without explicit informed consent or other valid authorization. Riot's published fan-project policy does not expressly grant voice-cloning permission; it also contains restrictions on games/apps and third-party IP. This spike therefore does not establish that the intended clone or its source recordings are authorized. [ElevenLabs use policy](https://elevenlabs.io/use-policy), [Riot's published policy](https://www.riotgames.com/en/legal)

An actor-approved clone still needs direction. Test Yuumi's playful and gentle delivery, Morgana's restraint, Lux's clear warmth, and Zilean's dry humor and emotional pauses. Check pronunciation of Yuumi and Purrtal. If text-to-speech loses the intended performance, a recorded guide performance followed by authorized voice conversion is an alternative, with extra recording and review work.

OpenAI was also investigated. Its official speech documentation currently marks `tts-1`, `tts-1-hd`, and `gpt-4o-mini-tts` for shutdown on 6 January 2027, directing migration to a different Realtime workflow. Those Speech API models are therefore a poor foundation for a new generation tool today. The recommended static website playback would remain independent of whichever provider eventually generates the files. [OpenAI text-to-speech documentation](https://developers.openai.com/api/docs/guides/text-to-speech)

## Website implementation

The existing `Scene.speaker` and `Scene.text` fields already separate dialogue from rendering. `Novel.tsx` selects the current scene and implements advancement, previous dialogue, portal crossings, NFC polling, refresh restoration, and the final silent artwork. There is no existing voice player or generation pipeline.

Proposed changes:

1. Add stable scene identifiers and a separate audio manifest. Record the text fingerprint, voice/model settings, and approved clip path, so edited dialogue cannot silently reuse stale speech. Do not rely on array indexes for audio filenames.
2. Add a local generation script with a dry run, selected-character/scene regeneration, and caching. Keep provider credentials outside browser code. Review and normalize the resulting clips before publishing them.
3. Use one reusable HTML audio element. Provide an explicit voice-enable action, mute, and replay for the current line. Persist the preference locally, retain all text, and keep voice settings separate from motion preferences.
4. Stop the previous clip when advancing, moving backward, leaving a chapter, starting a crossing, or resetting. Play only when the visible scene changes or the player requests replay; the two-second state polling must not restart speech. Guard asynchronous playback against rapid navigation and React effect cleanup.
5. Say an NFC-gate line once, then wait silently. Audio ending never advances scenes or satisfies a gate. Hide/stop playback while the tab is hidden; require intentional resumption rather than replaying automatically on visibility changes or refresh.
6. Load the current clip and at most the eligible next scene's clip. Do not fetch Zilean dialogue before the persisted secret unlock. Keep phone tap routes silent and stop all dialogue at the final artwork, which retains no controls or overlays.
7. Handle missing clips, network failures, and rejected playback without preventing written-story progression. Test replay, mute, keyboard use, skips, refresh, tab switching, restoration overlays, answer entry, and the finale.

Browser autoplay can be blocked even when a scene changes correctly. Start from an explicit player gesture, handle the `play()` promise, and offer manual playback when blocked. A phone NFC scan is not a desktop user gesture. [MDN autoplay guidance](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Autoplay)

This needs no live generation endpoint, new Supabase fields, streaming connection, or audio engine. Static files can ship with the existing site; hosting transfer remains subject to the deployment plan.

## Effort estimate

Estimates are engineering judgment from the current code, assuming usable authorized voices and clean source material are already available. They exclude contacting actors/Riot, negotiating access, and waiting for external approvals or model training.

| Work | Estimated active time |
| --- | ---: |
| Prepare available voices and direct representative samples | 2–4 hours |
| Scene IDs, manifest, repeatable generation and caching | 2–3 hours |
| Website playback, controls, navigation and lifecycle handling | 4–6 hours |
| Generate/review all dialogue, retakes and level matching | 3–5 hours |
| Browser checks and regression verification | 3–4 hours |
| Full implementation total | 14–22 hours |

Allow roughly 2–3 working days once the voice dependency is resolved. A small Yuumi/Zilean browser prototype is about 3–5 hours under the same assumption; it is a subset of the full implementation, not an additional requirement. Poor samples or unsatisfactory likeness can require substantial extra work or make the chosen provider unsuitable. Exact authentic voices do not yet have a defensible end-to-end delivery date.

## Generation budget

ElevenLabs currently lists v4/v3 API speech at $0.08 per 1,000 characters. For 6,504 characters, the listed usage rate implies about $0.52 for one full pass or $1.56–$2.60 for three to five passes, excluding auditions, direction text, source preparation, and any plan/account requirements. This arithmetic is not an all-in checkout quote. [API pricing](https://elevenlabs.io/pricing/api)

For a small account, the regular monthly Starter price is currently $6 with 30,000 credits and instant cloning; Creator is $22 with 121,000 credits and professional cloning features. At the listed one-credit-per-character rate, four full script passes use 26,016 credits before auditions. Budget approximately $6–$22 for a month of generation experiments if the required voice access works on that plan; exact clone access may require a different arrangement. Taxes and actor/Riot licensing or participation are additional and unquoted. A provider's commercial-use plan does not supply permission to clone these particular performances. [Plans and credit rules](https://elevenlabs.io/pricing)

Replaying downloaded clips incurs no further synthesis charge. Later dialogue edits regenerate only the affected clips; normal website hosting and bandwidth costs still apply.

## Proposed first experiment and decision

Once authorized voice access is available, audition two or three existing scenes each for Yuumi and Zilean, including the new hours/minutes line. Listen for recognizable identity, natural quiet speech, pronunciation, emotional restraint, and consistency across takes. If both pass, audition Morgana and Lux before producing all 77 scenes.

Proceed with the full implementation only after voice likeness and access are demonstrated. This spike verified the script inventory and inspected the integration points and current official documentation. It did not synthesize, listen to, or browser-test audio; runtime tests were not run because no application code changed.
