# Locked Room Files — pixel detective mysteries

Open `index.html` in a browser (no server, no build step, no external assets).
12 locked-room cases · languages: Հայերեն · English · Русский · Français (switch in the top bar; choice is saved).

## Structure
```
index.html                 page + script load order
css/style.css              all styling
js/core/                   util.js (helpers), save.js (localStorage), audio.js (Web Audio SFX)
js/gfx/                    props.js (pixel props), backgrounds.js (rooms/outdoors), sprites.js (detective, actors, FX)
js/i18n.js                 t() translator + level text lookup
js/lang/<code>/ui.js       interface strings        (en, hy, ru, fr)
js/lang/<code>/lobby.js    lobby / menu strings
js/lang/<code>/levels.js   all story / clue / deduction / cutscene text per case
js/data/levels.js          level registry
js/data/levels/NN_id.js    one file per case: room layout, props, clue positions, cutscene actors
js/game/                   state.js, world.js (movement + rendering), ui.js (panels, actions, language),
                           lobby.js (animated lobby, case cards with previews, help, settings),
                           recon.js (reconstruction cutscene), input.js, main.js (game loop)
```
## Adding a language
Copy `js/lang/en/` to `js/lang/<code>/`, translate all three files (keep keys, `{placeholders}` and HTML tags;
in each `q.who.o` / `q.how.o` list the FIRST answer is the correct one), add the three `<script>` tags in
`index.html`, and add `['<code>','LABEL']` to `LANG_ORDER` in `js/i18n.js`.

## Controls
WASD / arrows move · E / Space inspect · N notebook · D deduction · M mute · Esc case list · click/tap to walk and inspect.

## v3 (part 1) — what changed
- Case intros rewritten with indirect hints about the culprit (hy/en/ru/fr).
- No clue markers/glows; clue counts hidden; harmless decoy objects in every case.
- Full solid walls; multi-room cases (Speckled Band, Orient Express) joined by animated doors (open → walk through → fade → close, with sounds).
- `selfTest()` in the browser console checks every case (reachability of clues/decoys/doors, door pairing).

## Bonus level 13 "Smile" (part 1: stages 1–3)
Unlocks when all 12 cases are solved (lobby card + home button).
- `js/data/levels/13_smile.js` – city: 5 screens (office, HQ street, bar street, bar, back alley), doors, street exits, map nodes.
- `js/game/story.js` – cutscene engine (13 ms/char typewriter, Next-only advance, Skip, letterbox, tweens).
- `js/game/city.js` – stages, locks, lighting, map and fast travel. `js/game/minigames.js` – paper sorting, crime-scene letters, bar talk, interrogation.
- `js/lang/<code>/smile.js` – all texts (hy/en/ru/fr). Progress is saved by stage in `SV.smile`.
- Console: `selfTest13()` plays stages 1–3 and checks reachability and translations; `selfTest()` checks the 12 cases.
