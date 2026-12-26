# Survival Games — Online Lab (ALPHA 0.5.1)

This experimental branch starts from the stable 0.4.94 solo game. Main and the existing GitHub Pages deployment remain unchanged.

## First playable slice
- Private real two-human rooms, six-character room code and invite link; automatic countdown once both map clients are ready.
- Same Fallen Valley map, existing mobile controls and art, starting wooden swords and shared loot. Server owns movement, collision, stamina, attack timing/range/wall occlusion, zone, campfire healing and result.
- Unranked 1v1; 52 synchronized chests, inventory, gear, potions and drops. No bots in this slice. No account, matchmaking, global ranking, or durable room storage yet.
- HTTP intent/snapshot transport at ~15 Hz under low latency, 30 Hz server simulation. Interpolation only, no client-side prediction; Internet latency and mobile performance still need real-device testing. Reconnection is limited: timed-out clients forfeit, rooms expire.

## Run or deploy
Requires Node.js 22+ and a checkout of this branch (including the existing map assets). No package dependencies.
```sh
npm test
npm start
```
Open http://localhost:8080 in two independent browsers. For LAN testing use the host machine's LAN address and allow TCP 8080 on the local network. For Internet play deploy as a **single persistent Node web service**, using this branch, build command `npm install` and start command `npm start`; the server listens on the host's `PORT` environment variable. Use the resulting HTTPS URL for both players. GitHub Pages alone cannot run the server; a provider account / actual deployment is required. Do not deploy multiple replicas until shared room state or routing is implemented.

The server sends only public match state; room credentials stay in memory and requests use a bearer token. This is a private test, not yet a hardened public matchmaking service. Do not charge or collect accounts on it.

## Tests
`tests/check500-online.cjs` uses real HTTP clients to verify shared room state, readiness, movement, damage, healing, duplicate input rejection, result, disconnect, origin and static routing. `tests/check501-online-loot.cjs` verifies shared chest contents and unique claims, replay protection, range, take-all, equipment, potions, armor and drops. Existing solo regression tests must also pass.
