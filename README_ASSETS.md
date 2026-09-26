# Assets

The 20 PNG files supplied on 2026-09-20 and the later Yuumi ending card have been moved into semantic paths. assets/manifest.json preserves their original upload names and maps each source to its public WebP copy.

## Current scene artwork

Ten backgrounds under assets/backgrounds/: dormant courtyard, portal hub, Yuumi library, Morgana veiled/restored, Lux temple/restored, Zilean observatory, epilogue terrace, and the final `yuumi-end-card` image.

Eleven transparent sprites under assets/characters/: four active Yuumi poses, four Morgana poses, two Lux poses, and one Zilean pose. The final screen uses the complete `yuumi-end-card` background only, after all dialogue has finished. The manifest is the definitive public inventory. All four characters have separate in-story sprites. The original pose sheets and superseded source artwork remain under `assets/` as references.

## Public files

Run npm run assets to regenerate optimized WebP copies in public/assets/. Transparency is retained. Provenance sidecars record original filenames and source paths. No generation prompt was supplied for these existing images.

Edit src/content/story.ts to change scene assignments. The website preloads only the next differing scene background.

## Private references

reference/box_photos/ and reference/blueprints/ are development-only physical construction references. They are not included in public/ and must not ship with the website.
