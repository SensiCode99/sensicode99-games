# SensiCode99 Games

**[games.sensicode99.com](https://games.sensicode99.com)** — 33 free browser games. No downloads, no accounts, no ads. All open source, and every game is fully playable on a phone with touch controls.

This repository *is* the site: the hub that serves all 33 games, the shared leaderboards, and **[SensiDose](https://sensidose.sensicode99.com)** — the mood-room music experience that lives under [`music/`](music/).

## The games

Every game has a store page on the hub — pitch, art, and desktop + mobile controls — with the game itself one click away, and its own open-source repo at `github.com/SensiCode99/<slug>`. The whole slate also lives on one page in the **[Library](https://games.sensicode99.com/library.html)**.

**The slate:** [Wooly the Bull](https://games.sensicode99.com/wooly-the-bull/) · [Survivor Valley](https://games.sensicode99.com/survivor-valley/) · [Sea Snake](https://games.sensicode99.com/sea-snake/) · [Sea Serpent](https://games.sensicode99.com/sea-serpent/) · [Dyno Theft Auto](https://games.sensicode99.com/dyno-theft-auto/) · [Surfing Poverty](https://games.sensicode99.com/surfing-poverty/) · [Surfing at 110th Street](https://games.sensicode99.com/surfing-110th-street/) · [Skating in Wildwood](https://games.sensicode99.com/skating-in-wildwood/) · [Boardwalk Shred](https://games.sensicode99.com/boardwalk-shred/) · [Eric Sky Diving](https://games.sensicode99.com/eric-sky-diving/) · [Mount Fund Defense](https://games.sensicode99.com/mount-fund-defense/) · [Corpse Run](https://games.sensicode99.com/corpse-run/) · [Pet Park Panic](https://games.sensicode99.com/pet-park-panic/) · [Wetlands](https://games.sensicode99.com/wetlands/) · [Professional Toilet Racers](https://games.sensicode99.com/professional-toilet-racers/) · [Number Garden](https://games.sensicode99.com/number-garden/) · [Sow & Reap](https://games.sensicode99.com/sow-and-reap/) · [Prince of Pressure](https://games.sensicode99.com/prince-of-pressure/) · [Coconut Climb](https://games.sensicode99.com/coconut-climb/) · [Iguana Patrol](https://games.sensicode99.com/iguana-patrol/) · [Crotch Rocket](https://games.sensicode99.com/crotch-rocket/) · [Zombie Iguana](https://games.sensicode99.com/zombie-iguana/) · [Parking Meter Police](https://games.sensicode99.com/parking-meter-police/) · [Killing Sword Tattoos](https://games.sensicode99.com/killing-sword-tattoos/) · [GenePool](https://games.sensicode99.com/genepool/)

**The Hospitality Series** — eight mini-games built from real service-industry craft: [Last Call](https://games.sensicode99.com/last-call/) · [Flair!](https://games.sensicode99.com/flair/) · [South Jersey Flair](https://games.sensicode99.com/south-jersey-flair/) · [The Well](https://games.sensicode99.com/the-well/) · [Velvet](https://games.sensicode99.com/velvet/) · [On The Floor](https://games.sensicode99.com/on-the-floor/) · [Windrift Deck](https://games.sensicode99.com/fonlytable/) · [The Dunes](https://games.sensicode99.com/the-dunes/)

## Leaderboards

One identity, every board: live Top 10 leaderboards across the slate at **[games.sensicode99.com/leaderboards.html](https://games.sensicode99.com/leaderboards.html)** — a name saved once follows you across every board.

## SensiDose

[SensiDose](https://sensidose.sensicode99.com) is a listening room for every feeling: pick a mood, choose a room, and a session sequencer deals a fresh arc of music — come-up, peak, comedown. The whole library lives in one human-editable config, [`music/library.js`](music/library.js) — every track is one line, and a blocklist at the top wins over everything. Listening parties run on [SensiDose Live](https://github.com/SensiCode99/sensidose-live); the library is filed by hand in the [SensiDose Discord](https://discord.gg/kvCYD4nV53) and synced by [SensiDose Sync](https://github.com/SensiCode99/sensidose-sync).

## How this site is built

- **The catalog is generated from one file**, not hand-written per page: [`games.json`](games.json) holds one entry per game (pitch, card art, controls, signature accent colour), and [`tools/build-game-pages.py`](tools/build-game-pages.py) renders every surface that lists games from [`_template/`](_template/) — each game's store page, the [Library](library.html), and the homepage's game grid — so the slate is the same everywhere. Each game folder holds its store page (`index.html`) and the game itself (`play.html`).
- **SensiDose pages** under `music/` are generated from `music/library.js` and `music/rooms-meta.js`.
- Plain HTML, CSS, and JavaScript throughout — no framework, no bundler.

## Links

- 🎮 Games — [games.sensicode99.com](https://games.sensicode99.com)
- 🎧 SensiDose — [sensidose.sensicode99.com](https://sensidose.sensicode99.com)
- 🌐 Portfolio — [sensicode99.com](https://sensicode99.com)
- 💻 GitHub — [github.com/SensiCode99](https://github.com/SensiCode99)

## License

MIT — see [LICENSE](LICENSE).
