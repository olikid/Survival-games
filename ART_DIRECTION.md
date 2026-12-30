# Xethia Royale – The Fallen Valley / Art Direction
Status: proposal for visual approval; ALPHA 0.7.5 remains the playable baseline.

## Objective
Preserve the authored 3600 × 3600 valley, six regional identities, landmarks, routes, elevations and current gameplay. Evolve the existing painted 2.5D asset pipeline toward a cohesive stylized 3D / high three-quarter orthographic look. No engine migration, literal isometric projection change, or third-person mode in this phase.

## Source audit (2026-12-27)
The game preloads 44 named world image textures, including individual atlas sheets and terrain materials. The world-art.js renderer uses authored frame rectangles, world-size anchors, baked terrain chunks, layer depths, per-region grades and dynamically animated details. The six sheets visually inspected:
- valley-atlas.webp: broad rounded foliage, bright warm wood/gold, simple readable masses; some props show a relatively frontal view.
- valley-whisperwood-trees.webp: much finer bark/foliage detail and a different leaf scale, with a more illustration-like finish.
- valley-buildings.webp: intricate, comparatively frontal house facades; material detail and angles differ from the small base cottages.
- valley-lilyglass-houses.webp: angled cottage/stilt-house views, sharper line/detail treatment and some colored edge pixels.
- valley-cinderfall-buildings.webp: dark, near-realistic material noise, a mixture of frontal and angled props.
- valley-mosswatch.webp: detailed, realistic masonry/ivy; distinct local palette should be kept while simplifying fine texture and aligning light.
This is a representative audit, not a visual inspection of all 44 textures or every in-game placement.

## Art standard for new and revised assets
- Stylized medieval fantasy, readable solid volumes, broad material shapes, soft bevels, painted finish. Neither photoreal nor cartoon outlines/low-poly plastic.
- Camera reference: same steep three-quarter orthographic viewpoint, approximately 55–60 degrees downward. Align front faces, roof visibility and ground planes with current world axes and authored footprints. Never change projection in the gameplay renderer just to match a concept image.
- Lighting: upper-left warm daylight, cool soft shadow to lower right, restrained ambient occlusion. Preserve the region-specific color accents but avoid contradictory baked-in lighting. Do not double-bake oversized sprite ground shadows.
- Consistent scale of masonry courses, timber boards, shingles and leaf clusters. Larger, lower-frequency forms at gameplay scale; save detail for landmarks.
- Keep transparent edges clean, no neon matte spill, no clipped silhouettes. Ground contacts and feet/door anchors must match the existing sprite geometry. Keep loot, character silhouettes and interactable objects readable at phone zoom.
- Terrain transitions and doors/paths remain physically coherent. Preserve shared material families (sandstone, wood, moss, basalt) and region-specific variants.
- No new continuous per-frame filters or costly pixel processing. Preprocess graphics offline; maintain bounded atlas dimensions and current frame pacing. Use existing loading checkpoints.
- No arbitrary asset swap: compare old and new at actual in-game scale, and check atlas frame rectangles, alpha bounds, depth/occlusion, collision/doorway footprints and navigation before release.

## Regional identity
- Monument: royal warm sandstone, restrained gold, flags and braziers; monumental silhouette and clear loot.
- Emberbrook Village: timber, terracotta, pale stone, warm windows, linked paths and believable courtyards.
- Whisperwood Grove: vibrant but natural forest greens, chunky foliage, large roots, forest floor.
- Mosswatch Ruins: cool charcoal stone, damp moss and restrained rune light, weathered broken arches.
- Lilyglass Basin: clear teal water, weathered timber, soft pink blossoms, wet edges, sunlit stone.
- Cinderfall: charcoal basalt, rust and restrained ember orange, scorched wood and mineral rock.
Keep individual identities; common camera, shape scale, material and light unify them rather than forcing identical colors.

## Staged implementation
1. Establish visual reference and approve the benchmark. No live asset changes.
2. Shared environmental kit: oak, golden oak, pine, grass, boulder and bush (valley-atlas frame IDs unchanged); verify green transition areas and compare with Whisperwood trees. Start with one reversible preview, not a blanket global filter.
3. Shared masonry, wood, chests and props; Monument and Emberbrook buildings as visual benchmark. Preserve chest states, silhouette, foundations and interaction.
4. Whisperwood and Mosswatch variants; retain darkness/mystery rather than apply one palette to both.
5. Lilyglass and Cinderfall; retain water/lava/bridge relationships and local identity.
6. Terrain/materials and boundary cleanup, character/equipment/ambience consistency, mobile performance and actual solo/online regression tests.
Each pass requires a review before the next. Asset changes are visual, with physics, spawn layout, loot, camp functionality, rank and save state unchanged.

## Before publishing each pass
- Inspect original and replacement art in actual game at desktop and mobile scale, including character occlusion.
- Verify no visible atlas bleed, solid rectangles, footprints shifted or door/traversal changes.
- Run existing map/navigation, gameplay and online tests, and compare loading and frame pacing.
- Ensure both canonical clients load the same cache-busted assets.


## Pass 1 — shared nature (0.7.6)
Six approved-direction common nature assets replaced, not the region-specific sheets. The existing base atlas frame rectangles and drawing sizes are unchanged, bottom anchors fitted to within three source pixels, all other pixels preserved losslessly. Base meadow saturation softened slightly and existing shadow layers adjusted near roots and grass contacts. The atlas is larger on disk but the same pixel dimensions and GPU texture count. Review live at mobile and desktop scale before progressing to buildings or specialized forest variants.

## Pass 2 — whole-valley material and architecture alignment (0.7.8)
Approved common nature cutouts are preserved pixel-for-pixel within the shared atlas. 48 additional original sprite frame replacements and 8 terrain material quadrants affect 10 existing textures. The asset set covers common cottages/loot/pillars/braziers, Emberbrook's 4 principal buildings, Whisperwood's 4 specialized trees, shared landmarks and life props, Lilyglass's 6 main housing/landmark frames, Cinderfall's 12 mine/industrial frames, Mosswatch's 4 castle frames, and shared terrain/biome materials. Keep authored region layouts, frame rectangles, offsets, door orientation, collision and rendering dimensions unchanged; new art is normalized to old visible bounds. Preserve the existing large Monument/bridge/terrain landmark plates and specialized regional secondary assets for a further reviewed pass rather than indiscriminate replacement. Atlas compression and the removal of the redundant meadow color pass keep runtime texture counts and dimensions unchanged. No per-frame effects added.

## Pass 3 — vegetation grounding and secondary regional nature (0.7.9)
Preserve the approved tree silhouettes. Bake deterministic, irregular root contact, ground shade, moss, fallen leaves and small undergrowth at tree, cover, rock and selected landmark feet during chunk creation. Mask by actual grass color and road coverage, preserving water, lava and paths. Selectively grade older bright-green landscape plates without changing their non-vegetation pixels. Five existing regional atlases replace 62 secondary frames: farm (12), Whisperwood undergrowth (9), Cinderfall nature (16), Mosswatch forest floor (9), Lilyglass nature (16). All frame geometry and bottom anchors are retained. The art pass uses the existing textures and adds no continuously rendered ground effect. Actual terrain compositor preview and automated tests passed; live desktop/mobile appearance and FPS are still for review. Remaining major landmark plates and actors/effects are subsequent passes.

## Pass 4 — landmark stone, cliffs and water transitions (0.7.10)
Monument and the grand bridge keep their exact authored geometry, alpha silhouettes, eight access routes, parapet depth masks, pier placement and bridge projection. A selective sandstone material grade reduces excess orange saturation while leaving blue heraldry, highlights and darker shadow details. Irregular moss and ground contact are baked around the monument foundation, the outside edges of major bridge landings, and land-side river habitats using the existing grass/road mask. The cliff material is a new stylized rock-face texture, with mirrored repeat sampling to avoid hard edge seams. Sixteen original replacement frames cover Lilyglass shore (12) and Whisperwood water (4), keeping existing crop sizes, placement and visible bounds: stepping stones, cliffs, rock groups, reeds, lilies, petals, submerged rocks, groundcover, waterfall and footbridge. No new continuously rendered effects or textures. Live phone frame pacing and full-world appearance remain for playtesting.

## Pass 5 — complete legacy world-art replacement (0.7.11)
Every remaining 26 world-art WebP references with the legacy 0480 cache tag are replaced with new original artwork: Monument and grand bridge, all remaining regional terrain plates and materials, Mosswatch secondary architecture, Lilyglass buildings/props/waterfalls/ridges, Whisperwood landmarks, burrows and bridges, Emberbrook ground and town props, Cinderfall forge/ridge/materials, discoveries, animals and royal decorations/flames. The 18 already-updated textures are retained. Pack new art into the established atlas rectangles and visible bounding boxes; fixed terrain plates were visually compared with their originals for path/stair/shore layout alignment. No authored placement, route, collision, ranking, or save changes.
Monument and its eight stair/approach surfaces are no longer downsampled into the 1x ground chunks in the playable scene. A single bounded 2x static texture holds the full arena and western causeway at the same world coordinates; original bridge depth masks remain. Actual before/after terrain-compositor preview confirms sharper larger stone forms and transparent arch. The rest of the world remains in the existing efficient 1x chunks, so full-map high-DPI sharpness and handset performance still warrant playtesting.

## Match-start compatibility hotfix (0.7.12)
All 0.7.11 world artwork stays in place. The Monument uses the established terrain-chunk bake again instead of allocating an additional 2x overlay; high-quality downsampling uses the new sandstone artwork. Release intermediate Monument and spring canvases promptly. The visual compromise is slightly lower native Monument resolution until the higher-detail path is proven on constrained devices.

## 0.7.13 — pre-rendered terrain and repaired village atlas
The previous village-ground WebP was truncated in the repository (RIFF declared 864502 bytes, actual 786444). Re-encoded from the same original 1254 × 1254 artwork. Terrain is now assembled from four full-resolution 1800 × 1800 WebP chunks (same deterministic map design and material passes), plus the projected bridge. All four are generated from the existing art sources, not new map layouts. To rebuild after future terrain changes, install @napi-rs/canvas locally and run `node scripts/bake-terrain.cjs`. For authoring comparison, `?terrain=live` enables the original runtime renderer.

### 0.7.14 — River crossings and Lilyglass shoreline
Ordinary river crossings use original painted masonry with a separated foreground rail, aligned to the unchanged 64-unit walk lane. The river now has breathing room between grass, water flowers and stone; heavily repeated cyan-edged bank cutouts are removed and rooted plants are seated on dry land. Both eastern terrain chunks are baked offline. The rest of the map and all movement/collision routes remain unchanged.

### 0.7.16 — Character & equipment visual pass
Original cartoon-stylized 3D adventurer art: expressive face, large hair tufts, chunky boots and gloves, bold blue cloak. Rivals retain brick-red identifying cloth even in full armor, using a one-time selective recolor of only blue pixels; future friendly roles share blue. Four independently composited head/chest rows (none, leather, iron, gold) with three directional views and mirrored east/west. Three tiers of actual painted sword, helmet and chestplate icons share the same visual language (brown wooden blade, cool silver iron, warm honey gold). Blade art uses the same inventory icons normalized vertically, anchored at the painted hand. Existing walk cycle phase, attack timing, physics, equipment tiers, match logic and ranking are retained. The art kit uses three small static WebP atlases, replaces the old per-frame procedural painting on the primary path, and retains the old path as a load-failure fallback. Original poses are cut into jointed upper and lower bands; running/attack motion remains stylized rather than a new full skeletal animation. Previewed mixed armor combinations in both team palettes over existing Lilyglass ground.

### 0.7.17 — Alive character pass
The approved cartoon painted character/equipment atlas is untouched. Independent clipped shoulder, arm, hip and head joints now produce 12 displacement-driven walking/running poses, distinct stride lengths, subtle four-pose idle breathing, attack windup/follow-through with the weapon anchored to the moving hand, gentle on-hit flinch and a smooth elimination fall. This is a lightweight articulated 2D rig over the painted assets, not a new 3D skeleton. Existing enemy visibility rules, body collision, attack event timing, weapon ranges, armor and rank stay unchanged. Local and nearby remote actors share one unobtrusive nameplate: high-contrast name, compact team-aware health line and a thin stamina line. Local Solo name is YOU; Online uses the server name.

### 0.7.18 — Weight and readable combat
The approved cartoon atlases remain unchanged. Knees and elbows articulate independently, torso counter-rotation and foot foreshortening communicate weight transfer, head movement lags slightly, and segmented cloth follows the stride. Six idle poses replace four. The local nameplate uses a bold high-contrast name, thinner red health and a distinct bright cyan stamina line. Rival nameplates show the name only, preserving existing proximity/cover visibility; HP and stamina remain part of the underlying combat simulation. This is a reversible presentation choice for mystery and less predictable combat.

### 0.7.28 — final regional consistency audit
Kept the approved stylized top-down artwork as the default. Loaded and decoded all 57 root WebP assets, validated the RIFF lengths and actual atlas frame bounds, and rendered the existing baked terrain and 3,335 placed static art objects through the actual WorldArt placement functions. Inspected full-size region-center previews of Monument, Emberbrook Village, Whisperwood Grove, Mosswatch Ruins, Cinderfall and Lilyglass Basin. Regional lighting/material contrasts remain intentional; the strong painted silhouettes, ground contact, stone and wood materials and common chest appearance are consistent. The opt-in Emberbrook experiment is not selected by default. No map asset, placement, collision, or terrain change was needed in this pass. Static compositor inspection does not replace live mobile gameplay/FPS or animated weather checks.
