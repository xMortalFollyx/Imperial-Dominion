# Imperial Dominion

An unofficial Star Wars-inspired visual and audio mod for DROPNAUTS. It gives the player’s forces, aircraft and modular megaship an Imperial appearance, with custom dialogue and interface details.

## Features

- Imperial Star Destroyer exterior for the modular megaship, including the Ship overview and exterior Build view.
- Stormtrooper-inspired Dropnaut portraits and outfits, plus armored Ground Forces.
- **Request Assistance** in the CAS Planner Orbital tab (single-player, at your base or outpost): an Imperial shuttle lands and unloads armed reinforcements that defend the base for 15 minutes, then returns to collect the survivors (the shuttle is visual only and cannot be targeted). Four tiers from 8 stormtroopers to Darth Vader with four death troopers. See `ASSISTANCE-TEST.md`.
- **Red lightsaber** for the Sith advisor and Darth Vader, with a saber model and clash sound. Vader has a 25% chance to deflect a hit.
- **AT-AT and AT-ST** walkers: renamed, with new heads, green laser bolts and original firing sounds. Walker crews wear AT-AT driver gear.
- **Imperial structures:** 70 vanilla buildings restyled as grey durasteel Imperial blocks with red or blue trim. Medical buildings carry a red cross on the roof and walls. Only the model and name change.
- New segmented stormtrooper armor for player Dropnauts, and new looks for Request Assistance troopers, death troopers, Vader and the Sith advisor.
- **TIE Fighter** for the former Kite and **Imperial Shuttle** for the former Kestrel. English interface text and aircraft callsigns are updated where supported.
- Imperial aircraft models for the TIE Fighter, Imperial Shuttle and Gunship, including vehicle-deck images.
- Green aircraft blaster effects, differentiated aircraft audio and rocket launch sounds.
- Recorded, radio-filtered trooper and shuttle dialogue. Drop Leaders and other troopers have separate voice routing.
- Imperial main-menu artwork. This GitHub edition uses the game’s native music.

The **Imperial Cargo Shuttle** replaces the Cargo Shuttle appearance with a broad grey cargo platform and four tall fins. Its vehicle-deck previews and English labels are updated. The original cargo functionality is retained.

The **Imperial Cargo Shuttle** replaces the Cargo Shuttle appearance with a broad grey cargo platform and four tall fins. Its vehicle-deck previews and English labels are updated. The original cargo functionality is retained.

## Factions (v3.62)

Choosing the **Trade Federation core ship** or the **Rebel Interregnum cruiser** as your megaship in New Campaign gives that campaign its own look: battle droids (B1, with a super battle droid Drop Leader) or Rebel troopers, matching aircraft, buildings, portraits, names and Request Assistance tiers. The Imperial Star Destroyer remains the default.

## Known issues (v3.62.31, no-music edition)

This release was built without being able to test in the real game, and parts of the faction work are still unverified. Please report anything wrong.

- **Droid and Rebel voices may not play correctly.** The mod swaps squad voice clips per faction through the game's audio set call. Trade Federation squads may still speak with the Imperial trooper clips, and the Drop Leader may sound wrong.
- **The first dropship in a Trade or Rebel campaign may still appear as the Imperial shuttle.** The faction tables are now applied as the campaign loads, but this has not been confirmed in game.
- **Temporary diagnostic overlays are still in this build:** a black text box in the bottom-left corner a few seconds into a campaign (click it to close) and a small green status label in the bottom-right. They are harmless and will be removed once the voice and model issues are fixed.
- The mod's console may list "patch: not an object" table-update warnings. A fallback applies the changes, so they have no visible effect.
- Droid blood is still red, and the Rebel and Trade galaxy markers still use the Imperial one.

## Installation

1. Extract the ZIP. Keep the entire `imperial.dominion` folder together.
2. In DROPNAUTS, open **Mods → Open mods folder**.
3. Copy `imperial.dominion` into that folder. Back up and replace any older copy of the same mod.
4. Enable **Imperial Dominion** in Mods and allow **Run Code** if you trust the mod.
5. Select **Reload mods**, then restart the game.

The resulting path should end in `mods/imperial.dominion/mod.json`. Do not install the outer GitHub repository folder as the mod.

## Repository layout

- `imperial.dominion/` contains the complete installable mod.
- `data/`, `i18n/` and `main.js` inside the mod contain the data patches, English text and optional runtime code.
- `props/`, `models/`, `portraits/`, `sfx/` contain the visual and audio assets.
- `VOICE-GUIDE.md` documents dialogue assignments and limitations.
- `CHANGELOG.md` records earlier updates.
- `LICENSE` contains GNU GPL version 3. `NOTICE.md` explains the scope of the license.

## Compatibility and testing

The GitHub edition excludes all supplied music tracks and the music replacement manifest. We do not own the rights to those tracks and have removed them from this distribution.

This mod uses game internals for some rendering and audio changes. After updating, reload mods and restart. Some shared model replacements may affect other craft using those models. English text overrides do not cover other languages. The separate Kestrel Light aircraft keeps its original name. Existing recorded dialogue is unchanged and may still say the old aircraft names.

Recent additions (Request Assistance, the saber, walker heads, Imperial structures and the new looks) have been checked for valid files and script syntax only. They have not been verified in the game. Request Assistance and the walker heads rely on game internals and may need adjusting after a game update. Back up your save before testing.

## License

Original mod code is licensed under **GPL-3.0-only**. See `LICENSE` and `NOTICE.md` for details. Third-party music, voice recordings, game assets, trademarks and other media are subject to their respective rights. Review those rights before publishing or redistributing the complete bundle.

This is an unofficial fan project. Star Wars belongs to its respective rights holders.
