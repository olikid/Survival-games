# Cinderfall — art and level design draft

Developed for Survival Games after Whisperwood Living Springs (ALPHA 0.4.63).
This is an isolated art branch. It does not change the live game or its current version.

## Art
- `valley-cinderfall-ridge.webp`: original large three-tier rock ridge, lavafall, switchback approach, stair ascent and upper landing.
- `valley-cinderfall-forge.webp`: enormous ancient forge in volcanic stone, open landmark entrance and approach.
- `valley-cinderfall-buildings.webp`: 12 individually named, packed building and mining frames.
- `valley-cinderfall-nature.webp`: 16 individually named, packed nature and ground detail frames.
- `valley-cinderfall-ground.webp`: four equal square material quadrants: ash (0,0), basalt paving (1,0), scorched grass (0,1), mineral gravel (1,1).
- `frames.json`: pixel rectangles [x,y,w,h] for the atlases; individual art is transparent. The full ground atlas is opaque. WebP textures are display-size independent.

## Map design to implement
The existing Cinderfall region is northeast of the river, centered about (3070,540) in the 3600-unit world; retain the main northeastern road and river crossing. Expand inward/outward only where the art and other map zones allow. Plan a connected landscape:
- Scorched outer slopes and transition from green grass into ash; narrower branching paths and dark rock clusters.
- The mining settlement at the foothill, mine entrances cut into rocks, ore cart and rails extending to logical destinations, ruins and anvils, small loot pockets.
- The giant ridge and its walkable lower/middle/upper surfaces. Draw actual height field, passages and collisions from the ridge sprite, not generic rectangles. Use the existing terrain engine and keep broad paths walkable.
- The monumental forge as a landmark, with an unobstructed approach and physical rock walls. Its interior is a future decision, not a feature in this art branch.
- Visually link the lavafall to a lava basin or runoff channel below; build a narrow crossing with coherent bridge abutments and two approach tracks.
- Place small nature sprites in distinct groups; avoid repeated patterns and over-dense foreground clutter. Terrain decals are non-solid; rock and built obstacles receive only matching foot-level collision.
- Animate lava and flowing highlights with geometric masks, smoke/steam wisps, embers, flame flicker and cloth motion using existing nearby-view culling. Existing assets contain static painted glow/smoke; real motion is a later engine task.
- Preserve other regions, road connectivity, chest count/reachability, controls and approved HUD. Validate both routes through each level and crossing, map render and mobile performance.

Total: 30 original visual landmark/prop sprites (two large landmarks + 28 modules), and four ground materials.
