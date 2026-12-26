# Xethia Royale — unified game (ALPHA 0.6.0)

One source of truth: the **main** branch. GitHub Pages serves the full client at https://olikid.github.io/Survival-games/ and Render runs `npm start` from the same branch at https://survival-games-online.onrender.com. Set the existing Render service's branch to main, not multiplayer; the latter is a migration snapshot, not an active development branch. Keep the existing service and free plan. 
- Solo runs locally from GitHub Pages, using the existing browser-local ranking and storage keys.
- Online uses that same HTML, artwork, game engine and menu; the branded wake dialog checks the real Render health API before showing the private 1v1 dialog. No navigation or server wake traffic until Online or a room link is opened.
- Invite links use the canonical GitHub Pages URL. Render can still serve the same client for legacy URLs and local testing; legacy-origin local storage stays separate by browser design.
- Cross-origin requests are restricted to https://olikid.github.io and same-origin clients. Bearer tokens remain in memory; no credentials or wildcard CORS. Protocol 2 is unchanged.
- Online remains private, unranked, two human players; shared server-authoritative loot, movement, damage, camps and results. Rooms are memory-only, expire and do not support reconnecting after server restarts.

## Development
Node 22+, no dependencies. Run `npm test` then `npm start`, and use two independent browser sessions at http://localhost:8080. Local clients use the local API; GitHub Pages uses the Render API. Deploy client and server from main; for incompatible world/protocol changes release server first or coordinate the version bump. Never rename existing storage keys.

## Rollout
Change the linked branch in the existing Render service's Settings to main once ALPHA 0.6.0 is ready; deploy latest commit. Verify GET /api/online/health returns protocol 2 with unified:true and allows the GitHub Pages origin. Verify solo without contacting Render, Online health/wake, invite on GitHub Pages, and a private match. No second application or service is required.

ALPHA 0.6.1: rooms share server-selected fixed weather; rain disables all healing camps. UI and scene visuals use the same weather as the match state.
