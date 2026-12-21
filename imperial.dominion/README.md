# Imperial Dominion

An unofficial Star Wars-inspired visual and audio mod for DROPNAUTS. It gives the player’s forces, aircraft and modular megaship an Imperial appearance, with custom dialogue and interface details.

## Features

- Imperial Star Destroyer exterior for the modular megaship, including the Ship overview and exterior Build view.
- Stormtrooper-inspired Dropnaut portraits and outfits, plus armored Ground Forces.
- **TIE Fighter** for the former Kite and **Imperial Shuttle** for the former Kestrel. English interface text and aircraft callsigns are updated where supported.
- Imperial aircraft models for the TIE Fighter, Imperial Shuttle and Gunship, including vehicle-deck images.
- Green aircraft blaster effects, differentiated aircraft audio and rocket launch sounds.
- Recorded, radio-filtered trooper and shuttle dialogue. Drop Leaders and other troopers have separate voice routing.
- Imperial main-menu artwork. This GitHub edition uses the game’s native music.

The **Imperial Cargo Shuttle** replaces the Cargo Shuttle appearance with a broad grey cargo platform and four tall fins. Its vehicle-deck previews and English labels are updated. The original cargo functionality is retained.

The **Imperial Cargo Shuttle** replaces the Cargo Shuttle appearance with a broad grey cargo platform and four tall fins. Its vehicle-deck previews and English labels are updated. The original cargo functionality is retained.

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

The latest name changes have been checked for valid files and script syntax. In-game rendering and playback still need testing.

## License

Original mod code is licensed under **GPL-3.0-only**. See `LICENSE` and `NOTICE.md` for details. Third-party music, voice recordings, game assets, trademarks and other media are subject to their respective rights. Review those rights before publishing or redistributing the complete bundle.

This is an unofficial fan project. Star Wars belongs to its respective rights holders.

## Request Assistance test

See [ASSISTANCE-TEST.md](ASSISTANCE-TEST.md) for the single-player noncombat deployment preview and its limitations.
