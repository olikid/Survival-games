# The Fallen Valley — 3D Experiment

A standalone, original low-poly WebGL experiment inspired by the established Emberbrook region. This is not a replacement or update to the approved 2D game. No changes were made to the main game, its assets, save state or version.

## Play
Open `index.html`. Use WASD/arrow keys to move, Shift to sprint, C to switch camera, E to open a nearby chest. Drag on the 3D scene to rotate the camera. On touch screens use the virtual joystick and the two action buttons. The camera buttons also work with touch. Find the three treasure chests across the village and eastern meadow.

The experiment includes true 3D terrain, procedural houses and foliage, an adventurer, a river & bridge, gardens, market stall, abandoned tent and chest interaction. It deliberately omits combat, matchmaking, detailed animations and the full 2D map. No external runtime dependencies or music.

## Test
`node check.cjs` exercises the shipped game code with a mock WebGL context, tests vertex data, movement, camera switching, real chest interaction, and proves all three chest approaches are reachable from the spawn through collision-safe ground. The prototype was additionally previewed using its actual geometry and camera matrices in a software rasterizer. Real browser/GPU and mobile performance are separate checks.
