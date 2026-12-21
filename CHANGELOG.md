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

Adds a Collect diagnostics button to the Request Assistance panel. It lists the game's spawn-related functions, sample unit fields and weapon, archetype and gun names so real armed troopers can be built. No gameplay change.


## Version 3.25.0 — spawn code collector

Adds a Collect spawn code button to the Request Assistance panel. It reads the running game's spawn and combat functions and the soldier, weapon and walker rows, shows them in the panel and saves them as a text file, so armed troopers, the lightsaber and walker weapons can be written against the real code. No gameplay change.


## Version 3.26.0 — building list in the collector

The Collect spawn code file now also lists every building with its footprint and model, plus the colony prop table, so Imperial-styled structures can be built to fit. No gameplay change.


## Version 3.27.0 — walker weapons and troop-code collector

The AT-ST and AT-AT now fire green laser bolts with new original firing sounds: a sharp twin-pulse chatter for the AT-ST and a deep, ringing boom for the AT-AT, including its coaxial gun. They use their own weapon rows, so other vehicles keep their sounds and tracer colours. Adds a Collect troop code button for the friendly-defender and hit-handling code that armed troopers and the lightsaber deflect need. Request Assistance units are unchanged.


## Version 3.28.0 — armed reinforcements

Request Assistance now deploys armed units through the game's own Ground Forces spawner, so they defend the base like militia. Stormtroopers carry carbines. Death troopers carry the light machine gun, have extra health and armour and use the Drop Leader voice lines. Vader and the Sith advisor carry a new red lightsaber weapon with its own model, and Vader has a 25% chance to deflect a hit with a saber clash sound. Reinforcements still leave after 15 minutes or when all are lost. A failed deployment shows its reason and spends nothing. In-game behaviour has not been verified.

## Version 3.29

Stormtrooper armour restored to the v3.24 segmented design (new helmet, layered chest, ribbed abdomen, back plate, jointed legs). groundAssault armour unchanged.

## Version 3.30

Request Assistance units get new procedural looks: troopers use the v3.24 stormtrooper armour, death troopers a black recolour with green visor strip and chest lights, Darth Vader a rebuilt helmet, chest box and cape, and the Sith advisor a hooded red robe with a masked face. In-game look not yet verified.

## Version 3.31

AT-AT driver look for walker crews. 47 vanilla buildings restyled as Imperial structures (grey durasteel blocks with red or blue trim; prop and name only, costs and function unchanged). New AT-AT and AT-ST heads with chin cannons on the walker turrets. Not verified in game.

## Version 3.31.2

Adds a Collect ground forces diagnostic button to the Request Assistance dialog.

## Version 3.31.4

Request Assistance is now also added to the new CAS Planner Orbital tab, beside Reinforcements.
