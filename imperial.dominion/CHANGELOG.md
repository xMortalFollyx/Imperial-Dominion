# Changelog

## 3.62.31 — GitHub edition
- Squad units keep the standard voice ids again (the game did not know the d/r ids and used a generic voice); clips are swapped per faction through the audio set call.

## 3.62.29 — GitHub edition
- Faction tables are applied as the campaign loads (before the first aircraft model is built), and table rows are patched with the correct call shape.
- Squad voice clips are now swapped per faction through the game's audio set call (droid, super battle droid and Rebel clips).

## 3.62.27 — GitHub edition
- Diagnostic: the green label now always shows the detected faction, ship class and ship name; the black box also appears in Empire campaigns.

## 3.62.25 — GitHub edition
- Diagnostic box now also reports the aircraft table rows, patch results and the mod API surface.

## 3.62.23 — GitHub edition
- Diagnostic: the on-screen voice counter now shows how many sound calls were seen and the last voice keys played.

## 3.62.21 — GitHub edition
- Aircraft table rows are now applied one at a time, so the Droid Fighter row cannot undo the Federation transport row. Patch errors are reported in the diagnostic box.

## 3.62.19 — GitHub edition
- Federation dropship pilot now speaks in the droid voice (vo_tfkestrel_* clips, tf_*.wav).
- Squad barks are redirected at play time to the droid / Rebel banks in Trade and Rebel campaigns.
- Temporary on-screen counter showing the redirect is active.

## 3.62.17 — GitHub edition
- Droid and Rebel voice banks are now found through the game's sound list (the old lookup no longer exists in the current game version), so Trade and Rebel squads should use their own voices.

## 3.62.7 — GitHub edition
- Temporary voice diagnostic: in Trade and Rebel campaigns a 'VOICE DIAG' line appears in the mod's problems list a few seconds after the squad exists.

## 3.62.5 — GitHub edition
- Fixed a syntax error (leftover lines from the voice change) that stopped main.js loading.

## 3.62.3 — GitHub edition
- Operations panel and CAS planner now show faction craft: Federation transport and a new original Droid Fighter for Trade, Rebel lander and X-wing for Rebels, with matching names.
- New props tfFighter and tfFighterWreck.
- Droid and Rebel voices now use the m1-m4 voice ids with per-faction clip rewrite (the extra d/r ids were being ignored). Voice diagnostics added to the Collect text.

## 3.62.1 — GitHub edition

- Trade Federation and Rebel troops are now dressed directly, no longer through the game's outfit table: Dropnauts and Request Assistance troops hide the stormtrooper armour and wear a B1 droid (super battle droid for the Drop Leader) or Rebel trooper (charcoal armour for the leader) built from the same parts as the portraits and recruitment figures. Arms keep their own shape and take the faction colour.
- Voices: droids and Rebels now use their own voice banks (new manifest entries vo_d1-d4 and vo_r1-r4) selected per unit, instead of rewriting the Imperial lines. They follow the same quiet-until-combat rule. Female Rebel troopers keep the base-game voices.

## 3.61.7 — GitHub edition

- Trade Federation Core Ship: the round central dome is back (it sits inside the hub ring), and the two stray black poles are hidden. The build highlights and placement preview now only show on the Build tab, and tall thin leftover masts anywhere in the ship scene are hidden.

## 3.61.5 — GitHub edition

- Trade Federation and Rebel troops no longer come out as stormtroopers: the faction outfits now cover both your Dropnauts and the troops from Request Assistance, the outfit lists are forced to take effect, and the New Campaign screen switches them as soon as you pick a megaship. A campaign made earlier may keep its old look, so start a new campaign to test.
- The Collect building text file now also lists the faction state and each outfit's squad list.

## 3.61.3 — GitHub edition

- Crew cards on the ship screen: only the Drop Leader shows the super battle droid portrait; everyone else shows the B1. The role is now read from the card's own label.
- Portraits no longer flicker: the game's own portrait art is hidden by a style rule instead of by repeated repainting.

## 3.61.1 — GitHub edition

- Rebel Request Assistance now has three original Jedi: a tall Jedi Master (blue lightsaber), a Jedi Knight (green lightsaber) of the same height, and a small green Jedi Elder (green lightsaber). Tier III brings the Master and Knight with 2 troopers; tier IV brings all three with 4 troopers.
- Trade Federation and Rebel recruitment: the recruitment desk now draws B1 droids (super battle droid for the Drop Leader) or Rebel troopers (charcoal armour for the leader) instead of Imperial armour.
- The ship screen now sets the faction by itself, so the Dropnauts list, recruitment cards and portraits show the right faction before any mission starts. Droids and Imperial troopers also get their serial names there.

## 3.60.5 — GitHub edition

- Jedi Knight and Jedi Master looks adjusted: visible faces with eyes, hair and beard, longer robes.

## 3.60.3 — GitHub edition

- Trade Federation: the native solar-panel arms, side modules and placed pieces are now hidden, so only the full Trade Federation Core Ship shows. Building still works underneath; the build highlights stay visible.

## 3.60.1 — GitHub edition

- Request Assistance now follows the faction. Trade Federation: Droid Forces I to IV (8 B1; 16 B1; 8 B1 + 3 super battle droids; 16 B1 + 8 super battle droids). Rebel Alliance: Rebel Forces I to IV (8 troopers; 16 troopers; an original Jedi Knight with a blue lightsaber and 2 troopers; an original short Jedi Master with a green lightsaber and 4 troopers). The Jedi are original characters, not film characters.
- New blue and green lightsabers. Droids get serial names, Rebels get ordinary names.

## 3.59.3 — GitHub edition

- New Campaign crew names now change with the megaship. The name finder reads the menu's text directly, so it no longer depends on the exact markup: Imperial Star Destroyer uses the Imperial serial pool, Trade Federation uses a letter plus four digits, Rebels and Bulwark keep the game's names.
- The Rebel Drop Leader keeps a pale face and neck; only the armor and gear are charcoal.

## 3.59.1 — GitHub edition

Trade Federation Core Ship: the ring is now large enough to carry the whole Bulwark layout, with a flat deck over the full footprint (including the side modules and the solar columns), a raised outer ring, and flat hub rings and spokes marked on the deck. The raised central sphere is removed so nothing stands over the build grid. Size and position come from measuring your screenshot, so the ring may need a nudge. Not tested in the game.

## 3.58.9 — GitHub edition

New Campaign screen: the megaship choice is now read from the button you click (and from which button looks different before any click), so the Your Dropnauts portraits switch to the chosen faction. The crew names on that screen also change by faction: Imperial serials for the Star Destroyer, droid serials (B-4821) for the Trade Federation, and the game's own names for Bulwark and the Rebels. Rebel crews keep ordinary names in the campaign. Tested only with a mock of the screen, not in the game.

## 3.58.7 — GitHub edition

Trade Federation droids are named by serial number: one letter, a dash and four digits (for example B-4821), instead of names. Imperial-style serials already given to a Trade Federation crew are converted. Not tested in the game.

## 3.58.5 — GitHub edition

Voices: the Super Battle Droid (Drop Leader) now has its own deeper version of the synthesised droid voice, matching the new B1 lines. The earlier deep voice made from your recordings is kept in the folder as sbd-alt-*.wav and is not used unless swapped in. Not tested in the game.

## 3.58.3 — GitHub edition

Voices: the B1 droid lines are now a separate synthesised robot voice, not made from your recordings (the Super Battle Droid is unchanged). The standard trooper "Medic on the way" is now radio-filtered and quieter, with the matching Drop Leader, Super Battle Droid and Rebel versions levelled to it, and its in-game volume is lowered. Rebel women now keep the base-game female voice instead of a pitched-up copy. Not tested in the game.

## 3.58.1 — GitHub edition

Factions, stage 3 (Rebel Alliance) and menu fixes. Choosing the Rebel Interregnum Cruiser gives Rebel troopers (olive bowl helmet, tan vest; male and female portraits), a charcoal Drop Leader, an X-wing in place of the TIE, a troop lander in place of the shuttle, and a full set of olive-and-khaki Rebel buildings. Rebel voices are your trooper recordings made breathy and hurried, with a higher version for women. Women in Trade Federation and Rebel campaigns now use the second voice bank so they sound like the faction. On the New Campaign screen the Your Dropnauts portraits now follow the megaship button you have selected, and switching megaship re-rolls the galaxy seed once so the roster is rebuilt. Not tested in the game.

## 3.57.3 — GitHub edition

Trade Federation: the Super Battle Droid (Drop Leader) voice is now much deeper, with added low-end body, using the same voice lines. Not tested in the game.

## 3.57.1 — GitHub edition

Factions, stage 2 (Trade Federation): choosing the Trade Federation Core Ship now switches the campaign to droids. Squad members become B1 battle droids (medic and gunner keep their role marks), the Drop Leader is a super battle droid, the troop shuttle becomes an H-shaped transport with a rear deployment bay, all 91 buildings use a tan and rust droid-factory style, portraits are droid portraits, and all troop voice lines play through a robotic effect (the Drop Leader is deeper). The switch is made by script when a campaign is loaded and returns to the Empire for the Star Destroyer. Not tested in the game.

## 3.56.1 — GitHub edition

Factions, stage 1: the new-campaign ship picker now offers three factions. Galactic Empire (Imperial Star Destroyer, unchanged), Trade Federation (Trade Federation Core Ship) and Rebel Alliance (Rebel Interregnum Cruiser). Each has its own ship exterior: the Empire keeps the wedge, the Trade Federation gets a ring-and-sphere core ship, and the Rebels get a long dark cruiser with a red dorsal stripe and a rear pylon. Troops, buildings, portraits and voices for the new factions come in the next stages. Not tested in the game.

## 3.19.1 — GitHub edition

Added the four-fin Imperial Cargo Shuttle, matching vehicle-deck previews and English name updates.

## 3.18.1 — GitHub edition

Removed supplied music files, music replacements and title-music forcing. Native game music is used.

# Imperial Dominion 1.1

Adds a procedural stormtrooper-inspired outfit for Imperial roster members and player Dropnauts. The documented squad selector applies to all Dropnauts regardless of gender. It changes in-world models. Custom portrait replacement is unverified.

Copy the imperial.dominion folder into the Mods folder, replacing the older version after backing it up. Enable and restart. In-game testing is still needed.
Version 1.3: Both supplied portraits are cropped to 32x32 and alternated across player squad members by an experimental UI overlay. Enable run code in Mods to use it. This uses current game UI internals and has not been tested in game. It applies to all player squad members, of any gender. Disable run code to restore procedural portraits.

## Version 2.9

Adds an experimental grey, tapered Imperial exterior to the Ship view. The shell is cosmetic. It disappears in the Build tab and when inspecting interiors or zooming close, revealing the original ship and its construction controls. It does not add build slots or change simulation. The shell uses current game rendering internals and needs in-game verification. Enable Run Code and reload mods after updating.

## Version 3.0

Reapplies the Imperial menu artwork and subtitle whenever the title menu is shown. Selects the title music through the game mixer and releases it when leaving the title. Reload mods and approve Run Code again after updating.

## Version 3.1

Peaceful exploration now shuffles between the Cantina track and the Force Theme. Menu and combat music remain unchanged. Reload mods after updating.

## Version 3.2

Reworks the Ship overview exterior to use the Ship view directly. Original geometry is restored when leaving the overview, opening Build, or inspecting an interior. The new shell is cosmetic. In-game rendering still needs verification.

## Version 3.4

All native Kestrel voice slots use the supplied, radio-filtered recordings. Slots without a matching take use a nearby emergency, dispatch, request or lift recording. Other speakers remain unchanged. Native subtitles may differ for substituted slots.

## Version 3.5

Reprocessed the original trooper recordings with a narrower radio tone matched to the four reference clips, clearer midrange and higher normalized loudness. Kestrel audio is unchanged.

## Version 3.6

Reprocessed all 14 Kestrel takes using the same reference-matched radio tone and loudness treatment as the troopers. Increased Kestrel slot volume. Existing slot assignments are preserved.

## Version 3.7

Separates the Drop Leader's original Voicy clips from the other male troopers' recorded lines. Other female squad members retain native voices. See VOICE-GUIDE.md for context restrictions and unmatched events.

## Version 3.8

Player Ground Forces (militia) now wear dark armored helmets with goggles, face coverings, shoulder plates, olive fatigues and backpack equipment. Dropnaut outfits remain unchanged. The militia outfit applies to the player's militia generally.

The blaster effects use three new samples with a low impact, restrained metallic sweep and fading resonance. Existing combat sound replacements remain global, so other units using those sound slots may also sound different.

Reload mods and restart the game to test. In-game appearance and sound balance still need verification.

## Version 3.10

The main menu now uses a unique title-only music entry. Other native title-pool entries are excluded to avoid competing tracks and cached native audio. Reload mods, allow Run Code for this version and restart the game. In-game playback remains unverified.

## Version 3.11

The Destroyer exterior remains visible in the Build tab at the exterior level. Native selection outlines and placement previews render over the shell. Interior level views still reveal the original modular ship. In-game construction and visual verification are pending.

## Version 3.12

Female Drop Leaders retain native female voices. Male Drop Leaders use the original Voicy clips. Earlier saves that already had a voice overwritten may be ambiguous when the game has no female identity hint. Start a new campaign if an affected leader still sounds wrong.

## Version 3.13

Reduced Kestrel dialogue slot volume by approximately 2.5 dB. Other voices and music are unchanged.

## Version 3.14

Drop Leaders are assigned a male identity and the original male Voicy clips. The leader portrait uses the male Imperial variant. Other squad members retain their existing voice routing. Names are preserved. The campaign preview name may remain unchanged until launch.

## Version 3.15

The Kestrel uses a grey Imperial shuttle hull with three upright fins and a matching ramp. The fighter uses a spherical cockpit and dark vertical panels. Both flight and vehicle-deck views use the craft appearance table. Downed crew pilots and squad pilots marked down receive a dark flight suit and helmet while on the ground.

The fighter appearance applies to the player fighter type, including other callsigns of that type. Some scripted crash debris may retain the native model. Reload mods and restart the game to test. In-game rendering has not been verified.

## Version 3.16

The Gunship now has an Imperial patrol craft appearance with a glazed cockpit, swept wings, twin nacelles and canted fins. The same design is supplied for the flight model and vehicle deck. Native model IDs for the Kestrel, fighter and Gunship also have matching GLB replacements for preview paths that bypass the craft table.

These native ID replacements can affect other craft that share the same models, including non-player craft. Reload mods, enable code and restart the game. In-game rendering remains unverified.

The deck card images are replaced when Run Code is enabled. The cards include top, side and angled views for the Kestrel, fighter and Gunship.

## Version 3.17

Player aircraft use green tracer and flash effects in tactical flight. Original synthesized audio includes light, medium and heavy blaster variants, a quieter burst loop and separate rocket launch effects. Aircraft sounds are routed by the active craft and effect position. Native aircraft behaviour and damage remain unchanged. Some separate space-combat effects may still use native visuals and audio. Enable Run Code and restart after reloading mods. In-game playback remains unverified.

## Version 3.19

Added the four-fin Imperial Cargo Shuttle model, vehicle-deck previews and English name updates. Shared native model replacements may also affect other cargo shuttles. In-game appearance remains unverified.

## Recruitment portrait fix

Recruitment Desk and recruit role previews now use the Imperial male and female portraits. Candidate previews follow the game’s recognized first-name voice groups. Reload mods and restart to test.

## Version 3.21

The Recruit dialog’s large loadout preview now displays Imperial helmet and armour styling for all six classes, with class accents and male/female variations. Existing recruited-unit outfits and equipment remain unchanged. Reload mods with Run Code enabled and restart the game.

## Version 3.22 — partial preview

Renames the walker labels to AT-ST and AT-AT. Adds experimental walker crew helmet visuals and a read-only Request Assistance planning preview. Hero outfit concepts are included as unassigned data. Requests do not spawn units or spend credits. No combat behavior or firing changes are included.

## Version 3.23 — noncombat test deployment

Request Assistance now offers single-player noncombat stand-ins at the primary base. Requests cost credits and expire after 15 simulation minutes. Vader has triple the first available Dropnaut’s maximum health and requires a highest-tier ship research project. Stand-ins use civilian behavior and do not defend the base. Deployment is session-only and unverified in game.


## Version 3.24 — diagnostics

Adds a Collect diagnostics button to the Request Assistance panel. It lists the game's spawn-related functions, sample unit fields and weapon, archetype and gun names so real armed troopers can be built. No gameplay change. This edition ships without music files and uses the native game music.


## Version 3.25.1 — spawn code collector

Adds a Collect spawn code button to the Request Assistance panel. It reads the running game's spawn and combat functions and the soldier, weapon and walker rows, shows them in the panel and saves them as a text file, so armed troopers, the lightsaber and walker weapons can be written against the real code. No gameplay change.


## Version 3.26.1 — building list in the collector

The Collect spawn code file now also lists every building with its footprint and model, plus the colony prop table, so Imperial-styled structures can be built to fit. No gameplay change.


## Version 3.27.1 — walker weapons and troop-code collector

The AT-ST and AT-AT now fire green laser bolts with new original firing sounds: a sharp twin-pulse chatter for the AT-ST and a deep, ringing boom for the AT-AT, including its coaxial gun. They use their own weapon rows, so other vehicles keep their sounds and tracer colours. Adds a Collect troop code button for the friendly-defender and hit-handling code that armed troopers and the lightsaber deflect need. Request Assistance units are unchanged.


## Version 3.28.1 — armed reinforcements

Request Assistance now deploys armed units through the game's own Ground Forces spawner, so they defend the base like militia. Stormtroopers carry carbines. Death troopers carry the light machine gun, have extra health and armour and use the Drop Leader voice lines. Vader and the Sith advisor carry a new red lightsaber weapon with its own model, and Vader has a 25% chance to deflect a hit with a saber clash sound. Reinforcements still leave after 15 minutes or when all are lost. A failed deployment shows its reason and spends nothing. In-game behaviour has not been verified.
